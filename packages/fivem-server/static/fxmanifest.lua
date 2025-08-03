author 'The RPCore Team'
version '0.0.0'
description 'The RPcore Framework'

game 'gta5'
fx_version 'cerulean'
node_version '22'

loadscreen 'http://127.0.0.1:5173/loading'
loadscreen_manual_shutdown 'yes'
loadscreen_cursor 'yes'

ui_page 'http://127.0.0.1:5173/game'

files {
  'runtime/**/*',
}
client_script 'runtime/fivem-runtime.js'
server_script 'server/fivem-server.js'
