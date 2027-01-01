import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'
import { setTimeout as wait } from 'node:timers/promises'
import five from 'johnny-five'
import mockFirmata from 'mock-firmata'
import { createApp as createLed } from '../ex01-led/app.js'
import { watchPotentiometer } from '../ex02-potenciometro/app.js'
import { createApp as createDisplay } from '../ex03-display/app.js'

// Placa simulada: aceita os mesmos comandos, sem precisar de um Arduino
async function createBoard() {
  const io = new mockFirmata.Firmata()
  const board = new five.Board({ io, repl: false, debug: false })
  const ready = once(board, 'ready')

  io.emit('connect')
  io.emit('ready')
  await ready
  return { board, io }
}

function record(io, method) {
  const calls = []
  io[method] = (...args) => calls.push(args)
  return calls
}

async function listen(t, server) {
  await once(server, 'listening')
  t.after(() => server.close())
  return `http://localhost:${server.address().port}`
}

test('LED: acende, apaga e mantém o estado ao recarregar', async (t) => {
  const { board, io } = await createBoard()
  const writes = record(io, 'digitalWrite')
  const url = await listen(t, createLed(board).listen(0))
  const post = async (path) =>
    (await fetch(url + path, { method: 'POST' })).text()

  assert.match(await (await fetch(url)).text(), /action="\/acender"/)

  assert.match(await post('/acender'), /action="\/apagar"/)
  assert.deepEqual(writes.at(-1), [8, 1])
  assert.match(await (await fetch(url)).text(), /action="\/apagar"/)

  assert.match(await post('/apagar'), /action="\/acender"/)
  assert.deepEqual(writes.at(-1), [8, 0])
})

test('Potenciômetro: converte a leitura para a escala de 0 a 100', async () => {
  const { board, io } = await createBoard()
  const values = []
  let read
  io.analogRead = (_, callback) => (read = callback)

  watchPotentiometer(board, (value) => values.push(value))
  const timer = setInterval(() => read(1023), 1)
  await wait(200)
  clearInterval(timer)

  assert.ok(Math.abs(values.at(-1) - 100) < 0.2)
})

test('Display: mostra a mensagem em duas linhas', async (t) => {
  const { board } = await createBoard()
  const printed = []
  const { print } = five.LCD.prototype
  five.LCD.prototype.print = function (text) {
    printed.push(text)
    return print.call(this, text)
  }
  t.after(() => (five.LCD.prototype.print = print))

  const server = createDisplay(board)
  const url = await listen(t, server.listen(0))
  assert.deepEqual(printed, ['Aguardando...', ''])
  assert.match(await (await fetch(url)).text(), /socket\.io\.js/)

  const socket = new WebSocket(
    `${url.replace('http', 'ws')}/socket.io/?EIO=4&transport=websocket`
  )
  t.after(() => socket.close())
  const echo = new Promise((resolve) => {
    socket.onmessage = ({ data }) => {
      if (data.startsWith('0')) socket.send('40')
      if (data.startsWith('40'))
        socket.send('42["message","Mensagem com mais de 16"]')
      if (data.startsWith('42')) resolve(data)
    }
  })

  assert.equal(await echo, '42["message","Mensagem com mais de 16"]')
  assert.deepEqual(printed.slice(-2), ['Mensagem com mai', 's de 16'])
})
