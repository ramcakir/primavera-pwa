
export function renderActivities(project){

const el=document.getElementById("activityList")
el.innerHTML=""

project.activities.forEach(a=>{

const div=document.createElement("div")
div.className="border-b py-1"

div.innerHTML=`
<b>${a.id}</b> ${a.name}
<div class="text-xs">ES:${a.ES} EF:${a.EF} TF:${a.TF}</div>
`

el.appendChild(div)

})

}
