import React, { memo, useRef } from 'react';

const GameControls = memo(({status,togglePause,restart,turn}) => (
  <React.Fragment>
    <div className="row">
      <button onClick={togglePause} disabled={status==='over'}>{status==='paused'?'Resume':'Pause'}</button>
      <button onClick={restart}>Restart</button>
    </div>
    <div className="dpad">
      {[['up','▲',2,1],['left','◀',1,2],['down','▼',2,2],['right','▶',3,2]].map(([d,icon,c,r])=>(
        <button key={d} aria-label={d} disabled={status!=='running'} style={{gridColumn:c,gridRow:r}}
          onPointerDown={()=>turn(d)} onClick={e=>e.detail===0&&turn(d)}>{icon}</button>
      ))}
    </div>
  </React.Fragment>
));

export default GameControls;
