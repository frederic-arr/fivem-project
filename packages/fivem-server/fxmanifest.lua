author 'The RPCore Team'
version '0.0.0'
description 'The RPcore Framework'

fx_version 'cerulean'
game 'gta5'

-- ui_page 'http://127.0.0.1:5173/'
-- files 'bin/client/*.dll'
-- files {
--     'bin/client/Newtonsoft.Json.dll',
--     'bin/client/CitizenFX.Core.Client.dll',
--     'bin/client/RPCore.FiveM.Client.net.dll',
-- }
files {
    'Newtonsoft.Json.dll'
}
client_script 'bin/client/RPCore.FiveM.Client.net.dll'
server_script 'bin/server/RPCore.FiveM.Server.net.dll'
