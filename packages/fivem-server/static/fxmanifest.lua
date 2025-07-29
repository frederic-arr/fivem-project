author 'The RPCore Team'
version '0.0.0'
description 'The RPcore Framework'

fx_version 'cerulean'
game 'gta5'

loadscreen 'http://127.0.0.1:5173/loading'
-- loadscreen_manual_shutdown 'yes'
-- loadscreen_cursor 'yes'
-- IN the server.cfg: setr sv_showBusySpinnerOnLoadingScreen false

ui_page 'http://127.0.0.1:5173/'

files {
    'client.html',
    'client/**/*',
    'runtime/**/*',
}
client_script 'runtime/fivem-runtime.js'
server_script 'server/fivem-server.js'
