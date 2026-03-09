import { addPost } from "../../forge-core/db/db";

export function postWorldEvent(state){
  let content=null;
  if(state==="garden") content="🌱 Einahpets tended the garden.";
  if(state==="build") content="🏠 Einahpets worked on the house.";
  if(state==="smoke") content="💨 Einahpets lit up a joint.";
  if(state==="sleep") content="💤 Einahpets is resting.";
  if(state==="idle") content="✨ Einahpets waits for Phoenix.";
  if(content) addPost({id:Date.now(),user:"Einahpets",content});
}
