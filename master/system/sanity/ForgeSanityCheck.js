import { listFiles } from "../../forge-drive/ForgeDrive";
import { getPosts } from "../../forge-core/db/db";

export async function runSanityCheck() {
  let score=1.0;
  const results={};

  // check drive
  try {
    const keys=await listFiles();
    results.drive=keys.length>=0;
  } catch(e){ results.drive=false; score-=0.1; }

  // check posts
  try {
    const posts=getPosts();
    results.posts=Array.isArray(posts);
  } catch(e){ results.posts=false; score-=0.1; }

  // check mood
  try {
    const mood=localStorage.getItem("mood");
    results.mood=!!mood;
  } catch(e){ results.mood=false; score-=0.05; }

  return { score, results, pass: score>=0.99 };
}
