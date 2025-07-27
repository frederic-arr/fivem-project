using System;
using System.IO;
using CitizenFX.Core;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Logging.Console;

namespace RPCore.FiveM.Shared;

public class FiveMConsoleFormatter : ConsoleFormatter
{
    public static string NAME = "RPCore.FiveM";

    const string Reset = "\x1b[0m";
    const string FgRed = "\x1b[31m";
    const string FgGreen = "\x1b[32m";
    const string FgYellow = "\x1b[33m";
    const string FgMagenta = "\x1b[35m";
    const string FgCyan = "\x1b[36m";
    const string FgGray = "\x1b[90m";
    const string FgWhite = "\x1b[97m";

    const string BgRed = "\x1b[41m";

    public FiveMConsoleFormatter() : base(NAME)
    {
    }

    public override void Write<TState>(
        in LogEntry<TState> logEntry,
        IExternalScopeProvider? scopeProvider,
        TextWriter textWriter)
    {
        string logLevelString = GetLogLevelString(logEntry.LogLevel).ToUpper();
        string logLevelColor = GetLogLevelConsoleColors(logEntry.LogLevel);
        string timestamp = GetCurrentDateTime().ToString("yyyy-MM-ddTHH:mm:ss.fff");

        var message = logEntry.Formatter?.Invoke(logEntry.State, logEntry.Exception);
        string line = $"{FgGray}{timestamp}{Reset} {logLevelColor}{logLevelString}{Reset} {FgGreen}{logEntry.Category}{Reset}";
        if (logEntry.EventId.Id != 0) line += $" {FgGray}[{logEntry.EventId}]{Reset}";

        Debug.WriteLine($"{line}: {message}");

        if (logEntry.Exception != null)
        {
            Console.WriteLine(logEntry.Exception.ToString());
        }
    }

    private DateTimeOffset GetCurrentDateTime()
    {
        return DateTimeOffset.UtcNow;
    }

    private static string GetLogLevelString(LogLevel logLevel)
    {
        return logLevel switch
        {
            LogLevel.Trace => "trace",
            LogLevel.Debug => "debug",
            LogLevel.Information => "info",
            LogLevel.Warning => "warn",
            LogLevel.Error => "fail",
            LogLevel.Critical => "critical",
            _ => throw new ArgumentOutOfRangeException(nameof(logLevel))
        };
    }

    private string GetLogLevelConsoleColors(LogLevel logLevel)
    {
        return logLevel switch
        {
            LogLevel.Trace => FgGray,
            LogLevel.Debug => FgMagenta,
            LogLevel.Information => FgCyan,
            LogLevel.Warning => FgYellow,
            LogLevel.Error => FgRed,
            LogLevel.Critical => $"{BgRed}{FgWhite}",
            _ => throw new ArgumentOutOfRangeException(nameof(logLevel))
        };
    }
}
