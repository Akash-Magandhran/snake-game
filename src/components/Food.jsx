import React, { memo, useRef } from 'react';

const Food = memo(({food}) => food && (
  <g transform={`translate(${food[0]} ${food[1]})`}>
    <g className="apple">
      <circle cx=".5" cy=".56" r=".37" fill="#ff3b4e"/>
      <path d="M.5 .24Q.52 .02 .78 .04Q.74 .24 .5 .24" fill="#39ff88"/>
      <circle cx=".37" cy=".45" r=".09" fill="#ffffffaa"/>
    </g>
  </g>
));

export default Food;
