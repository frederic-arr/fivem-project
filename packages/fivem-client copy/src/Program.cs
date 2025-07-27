using System;
using App.Extensions;
using CitizenFX.Core;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

public class Program : BaseScript
{
    private readonly IHost _host;

    public Program()
    {
        try
        {
            var builder = Host.CreateApplicationBuilder();
            builder.Configuration
                .AddJsonFile("client.json", optional: true, reloadOnChange: true)
                .AddJsonFile($"client.{builder.Environment.EnvironmentName}.json", optional: true, reloadOnChange: true)
                .AddEnvironmentVariables();

            builder.Services
                .AddGameLogging()
                .AddGameClient(builder.Configuration);

            _host = builder.Build();
            var client = _host.Services.GetRequiredService<FiveMClient>();
            RegisterScript(client);

            _ = _host.StartGameClientAsync();
        }
        catch (Exception ex)
        {
            Debug.WriteLine($"Fatal error during startup: {ex}");
            throw;
        }
    }

    ~Program()
    {
        try
        {
            _host?.StopGameClientAsync().GetAwaiter().GetResult();
            _host?.Dispose();
        }
        catch (Exception ex)
        {
            Debug.WriteLine($"Fatal error during shutdown: {ex}");
        }
    }
}
