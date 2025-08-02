## Configuration options

### `fxmanifest.lua` options

Parameters marked with a `*` are not mentioned in the official documentation.

| Parameter       | Type     | Default | Used by  | Description                                                                           |
| --------------- | -------- | ------- | -------- | ------------------------------------------------------------------------------------- |
| `node_version`* | `string` | `"16"`  | `SERVER` | Changes the server-side node scripting runtime. Allowed values are `"16"` and `"22"`. |

### `server.cfg` options

Parameters marked with a `*` are not mentioned in the official documentation.

| Area       | Parameter                                      | Type      | Default      | Replicated? | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------- | ---------------------------------------------- | --------- | ------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `security` | `sv_playersToken`*                             | `string`  | `""`         | *no*        | If set, allows to retrieve the player identifiers from the `/players.json` endpoint. It must be passed via the `X-Players-Token` header or within the `token` query parameter. ([Source](https://github.com/citizenfx/fivem/commit/4afe007594b2e00fb84ce2be35200a81afbb0721))                                                                                                                                                                                                                                                                  |
| `security` | `sv_profileDataToken`*                         | `string`  | `""`         | *no*        | If set, requires the token to access the `/profileData.json` endpoint. It must be passed via the `token` query parameter.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `security` | `sv_entityLockdown`*                           | `string`  | `"inactive"` | *no*        | Allowed values: `"inactive"`, `"no_dummy"`, `"strict"`, `"relaxed"`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `security` | `sv_enableNetworkedSounds`                     | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `security` | `sv_enableNetworkedPhoneExplosions`            | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `security` | `sv_enableNetworkedScriptEntityStates`         | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `security` | `sv_filterRequestControl`                      | `number`  | `0`          | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `security` | `sv_filterRequestControlSettleTimer`           | `number`  | `3000`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `security` | `sv_protectServerEntities`*                    | `boolean` | `false`      | **YES**     | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `security` | `sv_stateBagStrictMode`*                       | `boolean` | `false`      | **YES**     | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `tweaks`   | `sv_enableNetEventReassembly`*                 | `boolean` | `true`       | **YES**     | *TODO* *note: has to do with latent events (i.e. events with a metric ton of data sent over the network)*                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `tweaks`   | `sv_netEventReassemblyMaxPendingEvents`*       | `number`  | `100`        | *no*        | Allowed values: numbers between `0` and `254` (inclusive). *TODO* *note: see `sv_enableNetEventReassembly`                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `tweaks`   | `sv_netEventReassemblyUnlimitedPendingEvents`* | `boolean` | `false`      | *no*        | *TODO* *note: see `sv_enableNetEventReassembly`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `perf`     | `sv_experimentalOnesyncPopulation`             | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `sv_experimentalStateBagsHandler`              | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `sv_experimentalNetGameEventHandler`           | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync`                                      | `string`  | `"off"`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_population`*                          | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_automaticResend`*                     | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_enableInfinity`*                      | `boolean` | `false`      | *no*        | **LEGACY**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `perf`     | `onesync_enableBeyond`*                        | `boolean` | `false`      | *no*        | **LEGACY**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `perf`     | `onesync_distanceCulling`*                     | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_distanceCullVehicles`*                | `boolean` | `false`      | *no*        | **LEGACY**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `perf`     | `onesync_forceMigration`*                      | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_radiusFrequency`*                     | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_logFile`*                             | `string`  | `""`         | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `perf`     | `onesync_workaround763185`*                    | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `vanity`   | `sv_showBusySpinnerOnLoadingScreen`*           | `boolean` | `true`       | **YES**     | **BROKEN**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `vanity`   | `web_baseUrl`*                                 | `string`  | *dynamic*    | *no*        | Allowed values: any valid FQDN. Is used to generate the redirect URL for the profiler recorded data (`<ChromeDevToolsURL>?loadTimelineFromURL=https://<web_baseUrl>/profileData.json`). It will also be used to generate the redirection in case a requests hits the root HTTP endpoint (`/`) to point to a CFX invite URL (`https://cfx.re/join/<inviteCode>`). `<inviteCode>` will be extracted from the `web_baseUrl` by taking everything that preceedes `.users.cfx.re` and stops at the first `-` it encounters starting from the right. |
| `misc`     | `sv_kvsName`*                                  | `string`  | `"default"`  | *no*        | Sets the database name for FiveM's persistent KV store.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `misc`     | `con_disableNonTTYReads`*                      | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `misc`     | `sv_endpointPrivacy`*                          | `boolean` | `true`       | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `debug`    | `monitorMode`*                                 |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `internal` | `sv_licenseKeyToken`*                          | `string`  | `""`         | *no*        | *unknown*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `network`  | `sv_netHttp2`*                                 | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `network`  | `net_tcpConnLimit`*                            |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_registerMulticastDns`*                     |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_tcpConnectionTimeoutSeconds`*              |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `netPort`*                                     |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_forceIndirectListing`*                     |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_listingHostOverride`*                      |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_listingIpOverride`*                        |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_proxyIPRanges`*                            |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_endpoints`*                                |           |              |             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `network`  | `sv_httpFileServerProxyOnly`*                  | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `voice`    | `voice_use3dAudio`*                            | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `voice`    | `voice_useSendingRangeOnly`*                   | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `voice`    | `voice_use2dAudio`*                            | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `voice`    | `voice_useNativeAudio`*                        | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `voice`    | `voice_useAudioContext`*                       | `boolean` | `false`      | *no*        | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `gameplay` | `game_enableFlyThroughWindscreen`              | `boolean` | `false`      | **YES**     | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `gameplay` | `game_enablePlayerJumpRagdollControl`          | `boolean` | `false`      | **YES**     | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `gameplay` | `game_enablePlayerRagdollOnCollision`          | `boolean` | `false`      | **YES**     | *TODO*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Commands

Commands:
- block_net_game_event
- unblock_net_game_event
- onesync_showObjectIds
- onesync_clearArea

### Special console variables

- load_server_icon
- banner_detail
- banner_connecting
- activitypubFeed
- <any string> <value>

## Security

```sh
# server.cfg

set sv_entityLockdown "strict"
set sv_enableNetworkedSounds false
set sv_enableNetworkedPhoneExplosions false
set sv_enableNetworkedScriptEntityStates false
set sv_filterRequestControl 4
setr sv_protectServerEntities true
setr sv_stateBagStrictMode true
```

## Performance tuning


```sh
# server.cfg

set onesync "on"
```

## Events

### Client-side

### Server-side

The following events are not documented in the [server-side event list](https://docs.fivem.net/docs/scripting-reference/events/server-events/):
- `fireEvent`
    ```cpp
    struct fire
	{
		int v1;
		bool isEntity;
		bool v2;
		uint16_t entityGlobalId;
		uint16_t v3;
		bool v4;
		float v5X;
		float v5Y;
		float v5Z;
		float posX;
		float posY;
		float posZ;
		uint16_t v7;
		bool v8;
		uint8_t maxChildren;
		float v10;
		float v11;
		bool v12;
		int weaponHash;
		int v13;
		uint16_t fireId;

		MSGPACK_DEFINE_MAP(v1,isEntity,v2,entityGlobalId,v3,v4,v5X,v5Y,v5Z,posX,posY,posZ,v7,v8,maxChildren,v10,v11,v12,weaponHash, v13,fireId);
	};

    std::vector<fire> fires;
    ```
- `explosionEvent`
    ```cpp
    struct CExplosionEvent
    {
        uint16_t f186;
        uint16_t f208;
        int ownerNetId;
        uint16_t f214;
        int explosionType;
        float damageScale;

        float posX;
        float posY;
        float posZ;

        bool f242;
        uint16_t f104;
        float cameraShake;

        bool isAudible;
        bool f189;
        bool isInvisible;
        bool f126;
        bool f241;
        bool f243;

        uint16_t f210;

        float unkX;
        float unkY;
        float unkZ;

        bool f190;
        bool f191;

        uint32_t f164;
        
        float posX224;
        float posY224;
        float posZ224;

        bool f240;
        uint16_t f218;
        bool f216;
    };
    ```
- `clearPedTasksEvent`
- `giveWeaponEvent`
- `removeWeaponEvent`
- `onPlayerBucketChange`
- `onEntityBucketChange`
