# Arduino com JavaScript

Três projetos que controlam um Arduino Uno com Node.js e a biblioteca [Johnny-Five](https://johnny-five.io/).

| Projeto                             | O que faz                                      | Comando                 |
| ----------------------------------- | ---------------------------------------------- | ----------------------- |
| [LED](ex01-led)                     | Acende e apaga um LED por uma página web       | `npm run led`           |
| [Potenciômetro](ex02-potenciometro) | Mostra no terminal a posição, de 0 a 100       | `npm run potenciometro` |
| [Display LCD](ex03-display)         | Mostra no display as mensagens enviadas na web | `npm run display`       |

<p align="center">
  <img src=".github/ex03-display.png" alt="Circuito do display LCD ligado ao Arduino Uno" width="500">
</p>

## Tecnologias

- Node.js
- Johnny-Five e Firmata
- Express e Nunjucks
- Socket.IO

## Como rodar o projeto

É preciso ter o [Node.js](https://nodejs.org/) 22 ou mais recente, a [Arduino IDE](https://www.arduino.cc/en/software), uma placa Arduino Uno e os componentes listados na página de cada projeto.

1. Conecte o Arduino ao computador e abra a Arduino IDE.
2. Em **Arquivo > Exemplos > Firmata**, abra o **StandardFirmata**, carregue-o na placa e feche a IDE.
3. Monte o circuito do projeto escolhido.
4. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/diasjoaovitor/arduino.git
   cd arduino
   npm install
   ```

5. Execute o comando do projeto, conforme a tabela acima. O LED e o display abrem em [http://localhost:3001](http://localhost:3001).

A porta do Arduino é detectada automaticamente. Para escolher outra, use a variável `ARDUINO_PORT`:

```bash
ARDUINO_PORT=/dev/ttyACM0 npm run led
```

## Testes

Os testes usam uma placa simulada, sem precisar do Arduino:

```bash
npm test
```
