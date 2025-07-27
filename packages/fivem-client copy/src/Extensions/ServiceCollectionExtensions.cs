using App.Configuration;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace App.Extensions;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddGameClient(this IServiceCollection services, IConfiguration configuration)
    {
        // TODO: Validate configuration
        services.AddOptionsWithValidateOnStart<GameClientOptions>()
            .Bind(configuration.GetSection("GameClient"))
            .ValidateDataAnnotations();

        services.AddSingleton<FiveMClient>();
        return services;
    }

    // public static IServiceCollection AddGameInfrastructure(this IServiceCollection services, IConfiguration configuration)
    // {
    //     services.AddSingleton<ServerControllerService>();
    //     services.AddSingleton<ServerReadinessService>();
    //     services.AddDbContextPool<AppDbContext>(opt =>
    //     {
    //         opt.UseNpgsql(configuration.GetConnectionString("AppDbContext"));
    //     });

    //     return services;
    // }

    // TODO: Add observability
}
