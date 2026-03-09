import { useState } from "react"

export default function SmokeSlider({ onModeChange }) {
  const [value, setValue] = useState(50)

  const handleChange = e => {
    const val = parseInt(e.target.value, 10)
    setValue(val)
    if (val < 33) onModeChange("Hive")
    else if (val < 66) onModeChange("Forge")
    else onModeChange("Essence")
  }

  return (
    <div className="fixed right-4 top-1/4 h-1/2 flex flex-col items-center z-50">
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={handleChange}
        className="rotate-[-90deg] accent-red-600 w-40"
      />
      <div className="mt-2 text-white font-bold tracking-wider">SoulMirror</div>
    </div>
  )
}
