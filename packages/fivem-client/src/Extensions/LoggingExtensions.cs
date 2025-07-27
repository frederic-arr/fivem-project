using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Console;
using RPCore.FiveM.Shared;

namespace App.Extensions;

public static class LoggingExtensions
{
    public static IServiceCollection AddGameLogging(this IServiceCollection services)
    {
        services.AddLogging(builder =>
        {
            builder.ClearProviders();

            builder.AddConsole(options => { options.FormatterName = FiveMConsoleFormatter.NAME; });
            builder.AddConsoleFormatter<FiveMConsoleFormatter, ConsoleFormatterOptions>();

            builder.AddDebug();
        });

        return services;
    }
}

