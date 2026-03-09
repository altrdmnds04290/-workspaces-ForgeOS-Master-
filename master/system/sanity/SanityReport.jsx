import React, { useEffect, useState } from "react";
import { runSanityCheck } from "./ForgeSanityCheck";
import { rollbackLastPatch } from "../daemon/SelfUpgradeDaemon";

export default function SanityReport() {
  const [report,setReport]=useState(null);
  const [status,setStatus]=useState("");

  useEffect(()=>{
    runSanityCheck().then(r=>setReport(r));
  },[]);

  const rollback=async()=>{
    const ok=await rollbackLastPatch();
    setStatus(ok?"Rollback complete":"No patch to rollback");
  };

  if(!report) return <p>Running sanity check...</p>;
  return (
    <div className="bg-gray-900 text-white p-4 rounded">
      <h2 className="text-xl font-bold">🧪 Forge Sanity Report</h2>
      <p>Score: {report.score.toFixed(2)}</p>
      <ul>
        {Object.entries(report.results).map(([k,v])=>
          <li key={k}>{k}: {v?"✅":"❌"}</li>
        )}
      </ul>
      <p>{report.pass?"System stable":"System requires healing"}</p>
      <button onClick={rollback} className="bg-red-700 px-3 py-1 mt-2">Rollback Last Patch</button>
      {status && <p className="mt-2">{status}</p>}
    </div>
  );
}
