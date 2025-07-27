using System;
using CitizenFX.Core.Native;
using Microsoft.Extensions.Logging;

namespace RPCore.FiveM.Shared.Services;

public abstract class InstanceControllerService
{
    private readonly ILogger<InstanceReadinessService> _logger;

    public InstanceControllerService(ILogger<InstanceReadinessService> logger)
    {
        _logger = logger;
    }

    public void Fatal(ILogger logger, string reason, Exception? ex = null)
    {
        _logger.LogCritical($"Recieved fatal error");
        logger.LogCritical(ex, $"Fatal error: {reason}");
        API.ExecuteCommand($"quit \"Fatal error: {reason.Replace("\"", "\\\"")}\"");
    }
}
