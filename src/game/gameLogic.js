const SIZE = 20;
const DIRS = {up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const same = (a,b) => a[0]===b[0] && a[1]===b[1];
function spawnFood(snake){
  const taken = new Set(snake.map(c=>c.join()));
  const free = [];
  for(let x=0;x<SIZE;x++) for(let y=0;y<SIZE;y++) if(!taken.has(x+','+y)) free.push([x,y]);
  return free.length ? free[Math.floor(Math.random()*free.length)] : null;
}
const newGame = id => {
  const snake = [[8,10],[7,10],[6,10]];
  return {id,snake,food:spawnFood(snake),dir:'right',score:0,status:'running'};
};
const delayFor = score => Math.max(65, 150 - (score/10)*4);
function step(g,dir){
  const head = [g.snake[0][0]+DIRS[dir][0], g.snake[0][1]+DIRS[dir][1]];
  const eats = g.food && same(head,g.food);
  const body = eats ? g.snake : g.snake.slice(0,-1); // the tail moves away unless eating
  if(head.some(v=>v<0||v>=SIZE) || body.some(c=>same(c,head))) return {...g,status:'over'};
  const snake = [head,...body];
  const food = eats ? spawnFood(snake) : g.food;
  return {...g,dir,snake,food,score:g.score+(eats?10:0),status:food?'running':'over'};
}

export { SIZE, DIRS, spawnFood, newGame, delayFor, step };
