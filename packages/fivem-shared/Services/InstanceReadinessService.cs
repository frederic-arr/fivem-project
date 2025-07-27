using System.Threading.Tasks;
using CitizenFX.Core;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using RPCore.FiveM.Shared.Configuration;

namespace RPCore.FiveM.Shared.Services;

public class InstanceReadinessService
{
    private readonly ILogger<InstanceReadinessService> _logger;
    private readonly InstanceOptions _options;
    private readonly InstanceControllerService _instanceController;

    private volatile bool _isReady = false;
    private volatile bool _isShuttingDown = false;
    private TaskCompletionSource<bool> _tcs;

    public InstanceReadinessService(ILogger<InstanceReadinessService> logger, IOptions<InstanceOptions> options, InstanceControllerService instanceController)
    {
        _logger = logger;
        _options = options.Value;
        _instanceController = instanceController;
        _tcs = new TaskCompletionSource<bool>();
        MarkAsNotReady();
    }

    public bool IsReady => _isReady;
    public bool IsShuttingDown => _isShuttingDown;

    public void MarkAsNotReady()
    {
        lock (_tcs)
        {
            if (!_isReady || _isShuttingDown) return;

            _isReady = false;
            _tcs = new TaskCompletionSource<bool>();
        }

        Task.Run(async () =>
        {
            var originalTask = _tcs.Task;
            var finalTask = await Utils.WithTimeout(_tcs.Task, _options.ReadinessTimeout);
            if (originalTask == finalTask) return;

            _instanceController.Fatal(_logger, "instance readiness check timed-out");
        });
    }

    public void MarkAsReady()
    {
        lock (_tcs)
        {
            if (_isReady || _isShuttingDown) return;

            _isReady = true;
            _tcs.TrySetResult(!_isShuttingDown);
        }
    }

    public void Shutdown()
    {
        lock (_tcs)
        {
            if (_isShuttingDown) return;

            _isShuttingDown = true;
            if (_tcs.Task.IsCompleted)
            {
                _tcs = new TaskCompletionSource<bool>();
            }

            _tcs.TrySetResult(false);
        }
    }

    public Task<bool> WaitForReadinessAsync()
    {
        return _tcs.Task;
    }
}
