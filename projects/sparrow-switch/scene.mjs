const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const pos=i=>[56+i*65,328+Math.sin(i*1.8)*56-i*9]
 const bark='#543623',dark='#193b31',cream='#fff8e0'
 const bird=path('M-10 -38l-44 -19 32 37Z',bark)+dot(0,-32,24,'#bd6427')+dot(9,-27,17,cream)+dot(12,-51,17,bark)+path('M21 -54l24 8-23 3Z','#f39822')+dot(16,-52,6,cream)+dot(17,-52,4,dark)+path('M8 -33Q-14 -52 -36 -24Q-11 -10 8 -33',bark)+path('M-7 -11V0M9 -11V0','none',bark,4)
 return sky('#76c5b8','#fff2bc')+dot(534,106,69,'#ffea9d')+repeat(4,i=>at(45+i*194,65+i%2*62,dot(0,0,20,cream)+dot(31,-6,28,cream)+dot(64,2,17,cream)+rect(-5,1,70,18,cream)))+path('M0 302Q129 150 313 299T700 259V520H0','#529981')+path('M0 416Q104 269 370 375T700 318V520H0','#2d7152')+repeat(10,i=>at(...pos(i),rect(-11,0,22,305,bark,9)+rect(-24,-3,48,15,'#925338',8)+path('M-8 50Q-47 52 -33 27Q-10 24 -8 50','#8bc84a')+(s.food.includes(i)?dot(0,-31,14,'#ffbe08',bark,3)+dot(-4,-36,5,cream):s.bad.includes(i)?path('M-21 0l5-30 12 16 9-29L20 0Z','#84293a',bark):i===9?path('M-34-14Q0 26 34-14Z','#e68437',bark,5):'')))+at(...pos(s.x),bird)+repeat(10,i=>dot(pos(i)[0],466,22,s.x===i?'#ffbc43':dark)+txt(i,pos(i)[0],474,24,s.x===i?dark:cream))
}

export {scene}
