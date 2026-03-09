import React from "react";
import PersonaLock from "../core/system/PersonaLock";
import ImmersiveBroadcastLounge from "./ImmersiveBroadcastLounge";
import ImmersiveVaultHall from "./ImmersiveVaultHall";

export default function ImmersivePersonaGate() {
  return (
    <PersonaLock>
      <div className="space-y-6">
        <ImmersiveBroadcastLounge/>
        <ImmersiveVaultHall/>
      </div>
    </PersonaLock>
  );
}
