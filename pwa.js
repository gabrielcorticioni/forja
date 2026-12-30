/* Update the offline calculation shell automatically once the new service worker takes over. */
(function(){
  'use strict';
  if('serviceWorker' in navigator&&window.isSecureContext){
    const wasControlled=!!navigator.serviceWorker.controller;
    let reloading=false;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(wasControlled&&!reloading){reloading=true;window.location.reload()}
    });
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});
  }
})();
