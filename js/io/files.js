
export function exportProject(project){

const blob=new Blob([JSON.stringify(project,null,2)],{type:"application/json"})

const a=document.createElement("a")

a.href=URL.createObjectURL(blob)

a.download="project.json"

a.click()

}

export async function importProject(file){

const text=await file.text()

return JSON.parse(text)

}
