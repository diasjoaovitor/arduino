import express from 'express'
import five from 'johnny-five'
import nunjucks from 'nunjucks'

const PIN = 8

export function createApp(board) {
  const led = new five.Led({ board, pin: PIN })
  const app = express()

  nunjucks.configure(import.meta.dirname, { express: app })

  app.get('/', (_, res) => {
    res.render('index.html', { aceso: led.isOn })
  })

  app.post('/acender', (_, res) => {
    led.on()
    res.redirect('/')
  })

  app.post('/apagar', (_, res) => {
    led.off()
    res.redirect('/')
  })

  return app
}
