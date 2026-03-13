
const CACHE="scheduler-v1"

self.addEventListener("install",e=>{
self.skipWaiting()
})

self.addEventListener("fetch",e=>{
e.respondWith(
caches.open(CACHE).then(cache=>{
return fetch(e.request).then(res=>{
cache.put(e.request,res.clone())
return res
}).catch(()=>cache.match(e.request))
})
)
})
