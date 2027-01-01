import five from 'johnny-five'

const PIN = 'A0'

export function watchPotentiometer(board, onChange) {
  const potentiometer = new five.Sensor({ board, pin: PIN })

  potentiometer.scale([0, 100]).on('change', () => {
    onChange(potentiometer.value)
  })
}
