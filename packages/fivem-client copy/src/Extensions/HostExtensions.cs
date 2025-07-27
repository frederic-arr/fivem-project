using System;
using System.Threading.Tasks;
using CitizenFX.Core;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using RPCore.FiveM.Shared.Services;

namespace App.Extensions;

public static class HostExtensions
{
    public static async Task StartGameClientAsync(this IHost host)
    {
        var logger = host.Services.GetRequiredService<ILogger<Program>>();
        logger.LogInformation("Starting client...");

        var instanceController = host.Services.GetRequiredService<InstanceControllerService>();

        try
        {
            var readiness = host.Services.GetRequiredService<InstanceReadinessService>();

            logger.LogInformation("Client is ready");
            readiness.MarkAsReady();
        }
        catch (Exception ex)
        {
            instanceController.Fatal(logger, "startup failed", ex);
        }
    }

    public static async Task StopGameClientAsync(this IHost host)
    {
        var logger = host.Services.GetRequiredService<ILogger<Program>>();
        logger.LogInformation("Shuting down client...");

        try
        {
            var readiness = host.Services.GetRequiredService<InstanceReadinessService>();
            readiness.Shutdown();
            logger.LogInformation("Shutdown complete");
        }
        catch (Exception ex)
        {
            logger.LogCritical(ex, "Fatal error during shutdown");
        }
    }
}
