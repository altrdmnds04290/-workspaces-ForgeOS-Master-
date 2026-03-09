export default function ForgeVoice({ onPhrase }) {
  // Fake trigger until mic wiring is added
  setInterval(() => onPhrase("forge test"), 5000)
  return null
}
