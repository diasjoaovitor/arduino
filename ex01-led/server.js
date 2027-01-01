import { connectBoard } from '../shared/board.js'
import { createApp } from './app.js'

const board = await connectBoard()

createApp(board).listen(3001, () => {
  console.log('Acesse: http://localhost:3001')
})
