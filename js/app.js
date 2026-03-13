
import {runCPM} from "./core/scheduler.js"
import {renderActivities} from "./ui/activityList.js"
import {drawGantt, enableDrag, enableLinking} from "./ui/gantt.js"
import {epcTemplate300} from "./project/templates.js"
import {loadProject, saveProject} from "./project/store.js"
import {exportProject, importProject} from "./io/files.js"

let project = loadProject()

function refresh(){

runCPM(project)

renderActivities(project)

drawGantt(project)

enableDrag(project, refresh)
enableLinking(project, refresh)

saveProject(project)

}

document.getElementById("templateBtn").onclick=()=>{
project=epcTemplate300()
refresh()
}

document.getElementById("exportBtn").onclick=()=>{
exportProject(project)
}

document.getElementById("importBtn").onclick=()=>{
document.getElementById("importFile").click()
}

document.getElementById("importFile").onchange=async e=>{
project=await importProject(e.target.files[0])
refresh()
}

refresh()

if("serviceWorker" in navigator){
navigator.serviceWorker.register("sw.js")
}
