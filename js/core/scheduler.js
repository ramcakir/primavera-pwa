
export function runCPM(project){

const acts = project.activities
const map = Object.fromEntries(acts.map(a=>[a.id,a]))

acts.forEach(a=>{

let es=0

for(const p of a.predecessors||[]){

const pred = map[p.id]

if(pred){

if(p.type==="FS") es=Math.max(es,pred.EF)
if(p.type==="SS") es=Math.max(es,pred.ES)

}

}

a.ES=es
a.EF=es+a.duration

})

const finish=Math.max(...acts.map(a=>a.EF))

for(let i=acts.length-1;i>=0;i--){

const a=acts[i]

let lf=finish

const succ=acts.filter(x=>
(x.predecessors||[]).some(p=>p.id===a.id)
)

if(succ.length){

lf=Math.min(...succ.map(s=>s.LS))

}

a.LF=lf
a.LS=lf-a.duration
a.TF=a.LS-a.ES

}

}
