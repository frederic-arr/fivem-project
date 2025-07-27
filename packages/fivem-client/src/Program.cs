using System;
using System.Text;
using System.Threading.Tasks;
using CitizenFX.Core;
using static CitizenFX.Core.Native.API;

namespace App
{
    public class Program : BaseScript
    {
        public Program()
        {
            Benchmark();
        }

        async Task Benchmark()
        {
            int interationCount = GetConvarInt("benchmark_iterationCount", 1_000_000);
            bool useRuntimeOptimizations = GetConvarInt("benchmark_useRuntimeOptimizations", 0) == 1;

            ProfilerEnterScope("Void Return type Natives");

            var playerPed = PlayerPedId();
            Vector3 coords = GetEntityCoords(playerPed, false);
            const int MARKER_TYPE = 28;

            for (int i = 0; i < interationCount; i++)
            {
                DrawMarker(MARKER_TYPE, coords.X, coords.Y, coords.Z, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f, 0.3f, 0.2f, 0.15f, 30, 150, 30, 222, false, false, 0, true, null, null, false);
            }

            ProfilerExitScope();

            ProfilerEnterScope("Number Return type Natives");

            for (int i = 0; i < interationCount; i++)
            {
                GetEntityForwardX(playerPed);
            }

            ProfilerExitScope();

            ProfilerEnterScope("Vec return type natives");

            for (int i = 0; i < interationCount; i++)
            {
                GetEntityCoords(playerPed, true);
            }

            ProfilerExitScope();

            ProfilerEnterScope("Void Cfx Return Type");

            for (int i = 0; i < interationCount; i++)
            {
                CancelEvent();
            }

            ProfilerExitScope();


            ProfilerEnterScope("Number Cfx Return Type");

            for (int i = 0; i < interationCount; i++)
            {
                GetTimecycleVarCount();
            }

            ProfilerExitScope();



            ProfilerEnterScope("Concat");

            //Disabled due to GC murdering the test
            if (!useRuntimeOptimizations)
            {
                // string str = "";
                // if (interationCount <= 10000)
                // {
                //     for (int i = 0; i < interationCount; i++)
                //     {
                //         str += "a";
                //     }
                // }
            }
            else
            {
                StringBuilder strBuilder = new();
                for (int i = 0; i < interationCount; i++)
                {
                    // we could do str.Append("a", iterationCount); but this
                    // would kind of be cheating
                    strBuilder.Append("a");
                }
                String str = strBuilder.ToString();
            }

            ProfilerExitScope();

            var random = new Random();

            float x = (float)random.NextDouble() * 12000 - 6000;
            float y = (float)random.NextDouble() * 12000 - 6000;
            float z = (float)random.NextDouble() * 12000 - 6000;

            float x2 = (float)random.NextDouble() * 12000 - 6000;
            float y2 = (float)random.NextDouble() * 12000 - 6000;
            float z2 = (float)random.NextDouble() * 12000 - 6000;



            {
                ProfilerEnterScope("Vector2 Math");
                var pos1 = new Vector2(x, y);
                var pos2 = new Vector2(x2, y2);

                for (int i = 0; i < interationCount; i++)
                {
                    Vector2.Distance(ref pos1, ref pos2, out float dist);
                }

                ProfilerExitScope();
            }


            {
                ProfilerEnterScope("Vector3 Math");
                var pos1 = new Vector3(x, y, z);
                var pos2 = new Vector3(x2, y2, z2);

                for (int i = 0; i < interationCount; i++)
                {
                    Vector3.Distance(ref pos1, ref pos2, out float dist);
                }
                ProfilerExitScope();
            }
        }
    }
}
