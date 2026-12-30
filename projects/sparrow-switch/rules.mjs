const start=l=>({l,x:0,food:[[1,4,6],[2,3,6],[3,5,6]][l],bad:[[2,5,7],[1,4,8],[2,4,7]][l],n:4})
const step=(s,i)=>({...s,x:s.x+i+1,n:s.n-1,food:s.food.filter(f=>f!==s.x+i+1)})
const labels=s=>['Hop 1','Skip 2','Soar 3'].map((x,i)=>s.x+i>=9?'':x)
const won=s=>s.x===9&&!s.food.length
const lost=s=>!won(s)&&(s.bad.includes(s.x)||s.n===0||s.x===9||s.food.some(f=>f<s.x))
const status=s=>won(s)?'The nest is full.':lost(s)?s.bad.includes(s.x)?'Ouch! A thorn.':s.food.length?'A seed was left behind.':'Wings tired before the nest.':s.n+' jumps left · Seeds at '+(s.food.join(', ')||'none')+' · Thorns at '+s.bad.join(', ')+'.'

export {start,step,won,lost,status,labels}
