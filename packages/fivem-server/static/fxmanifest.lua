author 'The RPCore Team'
version '0.0.0'
description 'The RPcore Framework'

fx_version 'cerulean'
game 'gta5'

-- ui_page 'http://127.0.0.1:5173/'

files {
    'client.html',
    'client/**/*',
    'runtime/**/*',
}
ui_page 'client.html'
client_script 'runtime/fivem-runtime.js'
server_script 'server/fivem-server.js'
