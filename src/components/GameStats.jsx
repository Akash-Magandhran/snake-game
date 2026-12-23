import React, { memo, useRef } from 'react';
import { delayFor } from '../game/gameLogic';

const GameStats = memo(({score,best}) => (
  <div className="panel stats">
    <div><span>Score</span><b key={score} className="pop">{score}</b></div>
    <div><span>Best</span><b>{best}</b></div>
    <div><span>Speed</span><b>{(150/delayFor(score)).toFixed(1)}×</b></div>
  </div>
));

export default GameStats;
