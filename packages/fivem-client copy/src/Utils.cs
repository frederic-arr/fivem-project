using System.Threading.Tasks;
using CitizenFX.Core;

namespace RPCore.FiveM.Shared;

public static class Utils
{
    public static string CapitalizeLetter(string input)
    {
        if (string.IsNullOrEmpty(input)) return input;
        return char.ToUpper(input[0]) + input.Substring(1).ToLower();
    }

    public static Task<Task> WithTimeout(Task task, int timeoutMs)
    {
        return Task.WhenAny(task, BaseScript.Delay(timeoutMs));
    }
}
