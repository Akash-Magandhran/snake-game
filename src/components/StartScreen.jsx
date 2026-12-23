import React, { memo, useRef } from 'react';

const StartScreen = ({onPlay,best}) => (
  <React.Fragment>
    <svg className="hero" viewBox="0 0 320 120" aria-hidden="true">
      <path className="slither" d="M20 60Q55 10 90 60T160 60T230 60T290 60"/>
      <circle cx="290" cy="60" r="12" fill="#c4ffdc"/><circle cx="294" cy="56" r="2.5" fill="#03140a"/>
      <circle cx="312" cy="60" r="6" fill="#ff3b4e"/>
    </svg>
    <p>Eat apples, grow longer, and don’t hit the walls or yourself. Every bite makes you faster.</p>
    <div className="row"><button className="primary" onClick={onPlay}>Play Game</button></div>
    {best>0 && <p>Your best score: {best}</p>}
    <section className="panel how">
      <h3>How to Play</h3>
      <p>Steer with <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> or <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></p>
      <p><kbd>Space</kbd> or <kbd>P</kbd> pauses, <kbd>R</kbd> restarts</p>
      <p>On a phone, swipe the board or tap the arrows. Each apple is worth 10 points.</p>
    </section>
  </React.Fragment>
);

export default StartScreen;
