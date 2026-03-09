import { addPost } from "../../forge-core/db/db";

export function sealTheForge(){
  const year=new Date().getFullYear();
  const seal=`© ${year} ALT3R3D-PHO3NIX 🦅🔥 | Altered-Minds 🌿💨 | Pyramid Seal ▽`;
  addPost({id:Date.now(),user:"System",content:"🔒 ForgeOS is now SEALED."});
  addPost({id:Date.now(),user:"Seal",content:seal});
  return seal;
}
