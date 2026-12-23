import React, { memo, useRef } from 'react';

const GameOver = ({score,best,onAgain,onMenu}) => (
  <div className="overlay over" role="dialog" aria-label="Game over">
    <h2>GAME OVER</h2>
    <p>Final score</p><h2 style={{color:'#eef5f0'}}>{score}</h2>
    <p>{score>0 && score>=best ? 'New best score!' : `Best score: ${best}`}</p>
    <div className="row">
      <button className="primary" onClick={onAgain}>Play Again</button>
      <button onClick={onMenu}>Return to Main Menu</button>
    </div>
  </div>
);

export default GameOver;
