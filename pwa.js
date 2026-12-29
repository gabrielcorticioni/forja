/* Keep the online calculator available offline. The download link is a normal file link. */
(function(){
  'use strict';
  if('serviceWorker' in navigator&&window.isSecureContext){
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
  }
})();
