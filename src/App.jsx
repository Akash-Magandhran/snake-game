import React, { useState, useEffect } from 'react';
import useSound from './hooks/useSound';
import useSnakeGame from './hooks/useSnakeGame';
import StartScreen from './components/StartScreen';
import GameStats from './components/GameStats';
import GameBoard from './components/GameBoard';
import GameOver from './components/GameOver';
import GameControls from './components/GameControls';

export default function App(){
  const [screen,setScreen] = useState('menu');
  const [sound,setSound,play] = useSound();
  const {game,best,restart,togglePause,turn} = useSnakeGame(play,screen==='game');
  const begin = () => { restart(); setScreen('game') };
  const menu = () => { restart(); setScreen('menu') };

  useEffect(()=>{
    if(screen!=='game') return;
    const map = {arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
    const key = e => {
      if(e.ctrlKey||e.metaKey||e.altKey) return;
      const k = e.key.toLowerCase();
      if(map[k]){ e.preventDefault(); turn(map[k]) }
      else if(k==='p' || (k===' ' && e.target.tagName!=='BUTTON')){ e.preventDefault(); if(!e.repeat) togglePause() }
      else if(k==='r' && !e.repeat) restart();
    };
    const hide = () => { if(document.hidden && game.status==='running') togglePause() };
    addEventListener('keydown',key); document.addEventListener('visibilitychange',hide);
    return ()=>{ removeEventListener('keydown',key); document.removeEventListener('visibilitychange',hide) };
  },[screen,game.status,turn,togglePause,restart]);

  return (
    <main className="app">
      <header><h1>SNAKE</h1><p className="sub">Classic Arcade Reimagined</p></header>
      {screen==='menu' ? <StartScreen onPlay={begin} best={best}/> : (
        <React.Fragment>
          <GameStats score={game.score} best={best}/>
          <GameBoard game={game} turn={turn}>
            {game.status==='paused' && <div className="overlay"><h2>Paused</h2><button className="primary" onClick={togglePause}>Resume</button></div>}
            {game.status==='over' && <GameOver score={game.score} best={best} onAgain={restart} onMenu={menu}/>}
          </GameBoard>
          <GameControls status={game.status} togglePause={togglePause} restart={restart} turn={turn}/>
        </React.Fragment>
      )}
      <div className="row"><button aria-pressed={sound} onClick={()=>setSound(!sound)}>Sound: {sound?'on':'off'}</button></div>
    </main>
  );
}
