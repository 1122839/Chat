// 🎤 Voice Message
export function recordVoice(callback){

  navigator.mediaDevices.getUserMedia({audio:true})
  .then(stream=>{
    const rec = new MediaRecorder(stream);
    let chunks = [];

    rec.start();

    rec.ondataavailable = e => chunks.push(e.data);

    rec.onstop = ()=>{
      const blob = new Blob(chunks);
      const url = URL.createObjectURL(blob);
      callback(url);
    };

    setTimeout(()=>rec.stop(),3000);
  });
}


// 📸 Photo
export function takePhoto(callback){

  navigator.mediaDevices.getUserMedia({video:true})
  .then(stream=>{
    const video = document.createElement("video");
    video.srcObject = stream;
    video.play();

    setTimeout(()=>{
      const canvas = document.createElement("canvas");
      canvas.width = 300;
      canvas.height = 200;

      canvas.getContext("2d").drawImage(video,0,0);

      callback(canvas.toDataURL("image/png"));
    },2000);
  });
}