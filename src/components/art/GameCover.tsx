import GameWindow from './GameWindow.tsx'
import Sticker from './Sticker.tsx'

export default function GameCover() {
  return (
    <svg className="project__art" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      <g transform="translate(58 14) scale(1.05)">
        <GameWindow />
      </g>
      <Sticker x={318} y={30} angle={6} width={140} label="Python · Pygame" tone="art-paper" />
    </svg>
  )
}
