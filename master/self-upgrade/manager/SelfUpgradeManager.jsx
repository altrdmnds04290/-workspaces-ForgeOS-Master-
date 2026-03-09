import React, { useEffect, useState } from "react";
import { checkForLocalPatch } from "../patcher/forgeUpdater";

export default function SelfUpgradeManager({ children }) {
  const [patched, setPatched] = useState(false);

  useEffect(() => {
    async function apply() {
      await checkForLocalPatch();
      setPatched(true);
    }
    apply();
  }, []);

  if (!patched) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-purple-400">
        <h1 className="text-2xl animate-pulse">🌀 ForgeOS is evolving...</h1>
      </div>
    );
  }

  return children;
}
