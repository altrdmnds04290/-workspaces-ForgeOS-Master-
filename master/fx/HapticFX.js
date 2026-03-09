export function vibrate(pattern){
  if("vibrate" in navigator){
    navigator.vibrate(pattern);
  }
}

export function hapticAction(state){
  switch(state){
    case "smoke":
      vibrate([30, 40, 30]);
      break;
    case "build":
      vibrate([100, 60, 100]);
      break;
    case "garden":
      vibrate([50, 50, 50, 50]);
      break;
    case "speak":
      vibrate([20, 20, 20, 20, 20]);
      break;
    default:
      vibrate(10);
  }
}
