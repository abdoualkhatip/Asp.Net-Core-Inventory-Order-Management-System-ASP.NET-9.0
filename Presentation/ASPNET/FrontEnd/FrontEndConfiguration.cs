using Microsoft.AspNetCore.Mvc.Razor;

namespace ASPNET.FrontEnd;

public static class FrontEndConfiguration
{
    public static IServiceCollection AddFrontEndServices(this IServiceCollection services)
    {
        services.AddLocalization(options => options.ResourcesPath = "Resources");

        services.AddRazorPages(options =>
        {
            options.RootDirectory = "/FrontEnd/Pages";
        })
        .AddViewLocalization(LanguageViewLocationExpanderFormat.Suffix)
        .AddDataAnnotationsLocalization();

        return services;
    }

    public static IEndpointRouteBuilder MapFrontEndRoutes(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapRazorPages()
            .WithStaticAssets();
        return endpoints;
    }
}
