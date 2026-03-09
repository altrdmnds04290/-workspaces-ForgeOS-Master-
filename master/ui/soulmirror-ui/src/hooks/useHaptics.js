export default function useHaptics(){
  const vibrate = (pattern=[50])=>{
    if("vibrate" in navigator) navigator.vibrate(pattern);
  };
  return { vibrate };
}
