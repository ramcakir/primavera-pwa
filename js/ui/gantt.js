
let dragging=null
let linkMode=null

export function drawGantt(project){

const scale=20
const row=24

const acts=project.activities

let svg=`<svg width="100%" height="${acts.length*row}">`

acts.forEach((a,i)=>{

const x=a.ES*scale
const w=a.duration*scale
const y=i*row

const cls = a.TF===0 ? "critical" : "normal"

svg+=`
<rect class="bar ${cls}" 
data-id="${a.id}"
x="${x}" y="${y}" 
width="${w}" height="16"/>
`

svg+=`
<text x="2" y="${y+12}" font-size="10">${a.name}</text>
`

})

svg+="</svg>"

document.getElementById("gantt").innerHTML=svg

}

export function enableDrag(project,refresh){

document.querySelectorAll(".bar").forEach(bar=>{

bar.onpointerdown=e=>{
dragging=bar
}

})

document.onpointermove=e=>{

if(!dragging) return

const x=e.offsetX

dragging.setAttribute("x",x)

}

document.onpointerup=e=>{

if(!dragging) return

const id=dragging.dataset.id
const act=project.activities.find(a=>a.id===id)

act.ES=Math.round(parseInt(dragging.getAttribute("x"))/20)
act.EF=act.ES+act.duration

dragging=null

refresh()

}

}

export function enableLinking(project,refresh){

document.querySelectorAll(".bar").forEach(bar=>{

bar.ondblclick=e=>{

if(!linkMode){
linkMode=bar.dataset.id
bar.style.stroke="black"
bar.style.strokeWidth=2
}
else{

const target=bar.dataset.id

const a=project.activities.find(x=>x.id===target)

a.predecessors=a.predecessors||[]
a.predecessors.push({id:linkMode,type:"FS"})

linkMode=null

refresh()

}

}

})

}
