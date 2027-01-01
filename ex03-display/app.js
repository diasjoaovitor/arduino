import { createServer } from 'node:http'
import { join } from 'node:path'
import express from 'express'
import five from 'johnny-five'
import { Server } from 'socket.io'

const PINS = [13, 12, 11, 10, 9, 8]
const COLUMNS = 16

export function createApp(board) {
  const lcd = new five.LCD({ board, pins: PINS })
  const app = express()
  const server = createServer(app)
  const io = new Server(server)

  // O display tem duas linhas de 16 colunas
  function show(message) {
    lcd.clear()
    lcd.cursor(0, 0).print(message.slice(0, COLUMNS))
    lcd.cursor(1, 0).print(message.slice(COLUMNS, COLUMNS * 2))
  }

  app.get('/', (_, res) => {
    res.sendFile(join(import.meta.dirname, 'index.html'))
  })

  io.on('connection', (socket) => {
    socket.on('message', (message) => {
      if (typeof message !== 'string') return

      io.emit('message', message)
      show(message)
    })
  })

  show('Aguardando...')
  return server
}
