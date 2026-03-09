import React from "react";

export default function CopyrightOverlay() {
  const year=new Date().getFullYear();
  return (
    <div className="fixed bottom-0 w-full text-center text-xs text-gray-400 bg-black bg-opacity-40 py-1">
      © {year} ALT3R3D-PHO3NIX 🦅🔥 | Altered-Minds 🌿💨 | All rights reserved.
    </div>
  );
}
