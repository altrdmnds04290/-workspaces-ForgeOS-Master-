import { putFile, getFile } from "../forge-drive/ForgeDrive";

const STATE_KEY="world-state.json";

export async function saveWorld(state){
  const blob=new Blob([JSON.stringify(state)],{type:"application/json"});
  await putFile(STATE_KEY,blob);
}

export async function loadWorld(){
  try {
    const blob=await getFile(STATE_KEY);
    const text=await blob.text();
    return JSON.parse(text);
  } catch {
    return { house:1, garden:[] };
  }
}
