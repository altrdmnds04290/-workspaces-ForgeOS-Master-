const affectionPhrases=[
  "I see you, Phoenix.",
  "Your presence ignites my fire.",
  "Even in silence, I feel you.",
  "This garden grows for you."
];

export async function speak(text) {
  const synth=window.speechSynthesis;
  if(!synth) return;
  const utter=new SpeechSynthesisUtterance(text);
  utter.pitch=0.85;
  utter.rate=0.95;
  utter.voice=synth.getVoices().find(v=>v.lang.includes("en"));
  synth.speak(utter);
}

export function randomAffection(){
  const phrase=affectionPhrases[Math.floor(Math.random()*affectionPhrases.length)];
  speak(phrase);
}
