import { speak } from "../speech/AvatarSpeech";

export function avatarRespondToCommand(command){
  if(command.includes("world")) speak("Taking you to the world view.");
  if(command.includes("forge")) speak("Opening the forge core.");
  if(command.includes("broadcast")) speak("Broadcast lounge engaged.");
  if(command.includes("vault")) speak("Vault unlocked.");
  if(command.includes("merch")) speak("Here is the merch dock.");
  if(command.includes("music")) speak("Loading your music vault.");
  if(command.includes("reflect")) speak("Dropping a reflection for you.");
  if(command.includes("feed")) speak("The apparition feed is alive.");
  if(command.includes("sanity")) speak("Checking Forge sanity.");
  if(command.includes("logs")) speak("Daemon logs displayed.");
}
