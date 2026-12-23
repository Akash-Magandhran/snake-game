import { useState, useRef, useCallback } from 'react';

export default function useSound(){
  const [on,setOn] = useState(true);
  const onRef = useRef(on); onRef.current = on;
  const ctx = useRef(null);
  const play = useCallback((from,to,dur=.12)=>{
    if(!onRef.current) return;
    try{
      const a = ctx.current || (ctx.current = new (window.AudioContext||window.webkitAudioContext)());
      a.resume();
      const o=a.createOscillator(), v=a.createGain(), t=a.currentTime;
      o.type='square';
      o.frequency.setValueAtTime(from,t); o.frequency.exponentialRampToValueAtTime(to,t+dur);
      v.gain.setValueAtTime(.06,t); v.gain.exponentialRampToValueAtTime(.001,t+dur);
      o.connect(v).connect(a.destination); o.start(t); o.stop(t+dur);
    }catch{}
  },[]);
  return [on,setOn,play];
}
