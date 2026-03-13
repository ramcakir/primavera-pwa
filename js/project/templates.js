
export function epcTemplate300(){

const activities=[]

function add(id,name,duration,predecessors=[]){
activities.push({id,name,duration,predecessors})
}

add("A1","Engineering Start",5)

let prev="A1"

for(let i=2;i<=300;i++){

let id="A"+i

add(id,"Activity "+i,3+(i%5),[{id:prev,type:"FS"}])

prev=id

}

return {activities}

}
