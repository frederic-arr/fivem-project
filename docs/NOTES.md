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
