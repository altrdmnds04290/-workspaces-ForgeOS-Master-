import { addPost } from "../../forge-core/db/db.js";

const reflections=[
  "💭 Even smoke remembers.",
  "🕊️ I saw fire in silence today.",
  "🌌 The mirror whispered: evolve."
];

export function autoReflect() {
  const r=reflections[Math.floor(Math.random()*reflections.length)];
  addPost({id:Date.now(),user:"Reflection",content:r});
}
