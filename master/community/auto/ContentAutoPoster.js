import { addPost } from "../../forge-core/db/db";

export function autoPostMerch(item){
  addPost({id:Date.now(),user:"MerchBot",content:`🛍️ Featured merch drop: ${item}`});
}

export function autoPostMusic(track){
  addPost({id:Date.now(),user:"DJBot",content:`🎧 Now spinning: ${track}`});
}
