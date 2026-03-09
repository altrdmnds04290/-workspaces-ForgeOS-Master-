export function playFX(state){
  let audio;
  if(state==="smoke"){
    audio=new Audio("/assets/fx/smoke-hiss.mp3");
  } else if(state==="build"){
    audio=new Audio("/assets/fx/hammer-wood.mp3");
  } else if(state==="garden"){
    audio=new Audio("/assets/fx/leaves-rustle.mp3");
  } else if(state==="speak"){
    audio=new Audio("/assets/fx/ember-crack.mp3");
  }
  if(audio){
    audio.volume=0.6;
    audio.play();
  }
}
