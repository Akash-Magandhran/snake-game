import { useState, useEffect, useRef, useCallback } from 'react';
import { DIRS, newGame, delayFor, step } from '../game/gameLogic';

const load = () => { try { return Number(localStorage.getItem('snake-best'))||0 } catch { return 0 } };
const save = v => { try { localStorage.setItem('snake-best',v) } catch {} };

export default function useSnakeGame(play,active){
  const [game,setGame] = useState(()=>newGame(0));
  const [best,setBest] = useState(load);
  const ref = useRef(game), queue = useRef([]);
  const commit = g => { ref.current = g; setGame(g) };
  const restart = useCallback(()=>{ queue.current=[]; commit(newGame(ref.current.id+1)); play(330,660) },[play]);
  const togglePause = useCallback(()=>{
    const g = ref.current;
    if(g.status!=='over') commit({...g,status:g.status==='paused'?'running':'paused'});
  },[]);
  const turn = useCallback(d=>{
    const g = ref.current, q = queue.current;
    const last = q.length ? q[q.length-1] : g.dir;
    const reverse = DIRS[d][0]+DIRS[last][0]===0 && DIRS[d][1]+DIRS[last][1]===0;
    if(g.status==='running' && d!==last && !reverse && q.length<2){ q.push(d); play(220,260,.04) }
  },[play]);

  useEffect(()=>{
    if(!active || game.status!=='running') return;
    let frame, prev = performance.now(), acc = -300; // short head start
    const loop = now => {
      acc += Math.min(now-prev,100); prev = now;
      const g = ref.current;
      if(g.status!=='running') return;
      if(acc >= delayFor(g.score)){
        acc = 0;
        const n = step(g, queue.current.shift() || g.dir);
        if(n.score>g.score){
          play(520,1040);
          setBest(b=>{ const m=Math.max(b,n.score); save(m); return m });
        }
        if(n.status==='over') play(300,50,.5);
        commit(n);
        if(n.status!=='running') return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(frame);
  },[active,game.status,game.id,play]);

  return {game,best,restart,togglePause,turn};
}
