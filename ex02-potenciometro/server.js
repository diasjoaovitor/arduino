import { connectBoard } from '../shared/board.js'
import { watchPotentiometer } from './app.js'

const board = await connectBoard()

watchPotentiometer(board, (value) => {
  console.log(`Valor: ${value.toFixed(4)}`)
})
