export function notify(msg){

  if(Notification.permission === "granted"){
    new Notification("ChatX 🔥",{body:msg});
  } else {
    Notification.requestPermission();
  }
}