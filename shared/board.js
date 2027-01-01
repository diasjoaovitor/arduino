import firmata from 'firmata-io'
import five from 'johnny-five'
import { SerialPort } from 'serialport'

const BAUD_RATE = 57600

// O johnny-five abriria a porta sozinho, mas com uma versão antiga do
// serialport, que precisa ser compilada. Por isso a conexão é feita aqui.
export async function connectBoard() {
  const path = process.env.ARDUINO_PORT ?? (await findPort())

  if (!path) {
    exit('Nenhum Arduino encontrado. Confira o cabo USB.')
  }

  const port = new SerialPort({ path, baudRate: BAUD_RATE }, (error) => {
    if (error) exit(`Não foi possível abrir a porta ${path}: ${error.message}`)
  })
  const Firmata = firmata.Firmata
  const board = new five.Board({ io: new Firmata(port), repl: false })

  await new Promise((resolve) => board.on('ready', resolve))
  return board
}

async function findPort() {
  const ports = await SerialPort.list()
  return ports.find(({ path }) => /usb|acm|^com/i.test(path))?.path
}

function exit(message) {
  console.error(message)
  process.exit(1)
}
