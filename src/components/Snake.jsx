import React, { memo, useRef } from 'react';

const Snake = ({snake,dir,ms}) => {
  const angle = {right:0,down:90,left:180,up:270}[dir];
  return snake.map(([x,y],i)=>(
    <g key={i} className="seg" style={{transform:`translate(${x}px,${y}px)`,transitionDuration:ms+'ms'}}>
      {i===0 ? (
        <g transform={`rotate(${angle} .5 .5)`}>
          <rect x=".01" y=".01" width=".98" height=".98" rx=".4" fill="#c4ffdc"/>
          <circle cx=".68" cy=".28" r=".13" fill="#03140a"/>
          <circle cx=".68" cy=".72" r=".13" fill="#03140a"/>
        </g>
      ) : <rect x=".06" y=".06" width=".88" height=".88" rx=".28" fill={`hsl(145 100% ${Math.max(32,61-i)}%)`}/>}
    </g>
  )).reverse();
};

export default Snake;
