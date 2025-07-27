// using System.Net.Http;
using System;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using CitizenFX.Core;
// using Grpc.Core;
// using Grpc.Net.Client;
// using Grpc.Net.Client.Web;
// using Rpcore.Sam.V1;

public class Program : BaseScript
{

    public Program()
    {
        // var c = ChannelCredentials.Create(new )
        // var handler = new GrpcWebHandler(new HttpClientHandler());
        // var channel = GrpcChannel.ForAddress("http://127.0.0.1:50051", new GrpcChannelOptions() { HttpHandler = handler });
        // var client = new ServerAccessManagement.ServerAccessManagementClient(channel);
        // var res = client.RequestServerAccess(new()
        // {
        //     Identifiers = { new Identifier(){ Type = "ip", Value = "127.0.0.1" } }
        // });

        // Debug.WriteLine($"Got: {res.Approved.Token}");
        Debug.WriteLine("Hello from server.");
        Debug.WriteLine($".NET Runtime: {RuntimeInformation.FrameworkDescription}");
        Debug.WriteLine($"OS: {RuntimeInformation.OSDescription}");
        Debug.WriteLine($"Architecture: {RuntimeInformation.ProcessArchitecture}");
        Debug.WriteLine($"Version: {Environment.Version}");
    }

    [EventHandler("playerConnecting")]
    private async void OnPlayerConnecting([FromSource] Player _player, string playerName, dynamic setKickReason, dynamic _deferrals)
    {
        // _deferrals.defer();
        foreach (var identifier in _player.Identifiers)
        {
            Debug.WriteLine($"{identifier}");
        }

        // await Delay(1000);
        // _deferrals.update("test");
        // await Delay(1000);
        // _deferrals.done();
    }
}
