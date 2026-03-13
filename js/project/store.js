
export function loadProject(){

const d=localStorage.getItem("project")

if(d) return JSON.parse(d)

return {activities:[]}

}

export function saveProject(p){

localStorage.setItem("project",JSON.stringify(p))

}
