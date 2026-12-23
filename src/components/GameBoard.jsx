import React, { memo, useRef } from 'react';
import { SIZE, delayFor } from '../game/gameLogic';
import Snake from './Snake';
import Food from './Food';

function GameBoard({game,turn,children}){
  const start = useRef(null);
  const move = e => {
    if(!start.current) return;
    const dx=e.clientX-start.current[0], dy=e.clientY-start.current[1];
    if(Math.max(Math.abs(dx),Math.abs(dy))<24) return;
    turn(Math.abs(dx)>Math.abs(dy) ? (dx>0?'right':'left') : (dy>0?'down':'up'));
    start.current=[e.clientX,e.clientY];
  };
  return (
    <div className={'boardwrap'+(game.status==='over'?' shake':'')}
      onPointerDown={e=>start.current=[e.clientX,e.clientY]} onPointerMove={move}
      onPointerUp={()=>start.current=null} onPointerCancel={()=>start.current=null}>
      <svg className="board" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Snake game board">
        <defs><pattern id="grid" width="1" height="1" patternUnits="userSpaceOnUse">
          <path d="M1 0H0V1" fill="none" stroke="#ffffff0d" strokeWidth=".05"/>
        </pattern></defs>
        <rect width={SIZE} height={SIZE} fill="url(#grid)"/>
        <Food food={game.food}/>
        <Snake key={game.id} snake={game.snake} dir={game.dir} ms={delayFor(game.score)}/>
      </svg>
      {children}
    </div>
  );
}

export default GameBoard;
