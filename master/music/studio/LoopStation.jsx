import React, { useState } from "react";

export default function LoopStation({ audioElement }) {
  const [loops,setLoops]=useState([]);
  const [recording,setRecording]=useState(false);
  const [mediaRecorder,setMediaRecorder]=useState(null);

  const startRecording=()=>{
    navigator.mediaDevices.getUserMedia({audio:true}).then(stream=>{
      const recorder=new MediaRecorder(stream);
      let chunks=[];
      recorder.ondataavailable=e=>chunks.push(e.data);
      recorder.onstop=()=>{
        const blob=new Blob(chunks,{type:"audio/ogg; codecs=opus"});
        const url=URL.createObjectURL(blob);
        setLoops([...loops,{url}]);
      };
      recorder.start();
      setMediaRecorder(recorder);
      setRecording(true);
    });
  };

  const stopRecording=()=>{
    mediaRecorder.stop();
    setRecording(false);
  };

  return (
    <div className="bg-gray-900 text-white p-4 rounded">
      <h2 className="text-xl font-bold">🎙️ Loop Station</h2>
      <button onClick={recording?stopRecording:startRecording} className="bg-purple-700 px-3 py-1 mt-2">
        {recording?"Stop":"Record"}
      </button>
      <div className="mt-2 space-y-2">
        {loops.map((l,i)=><audio key={i} src={l.url} controls loop/>)}
      </div>
    </div>
  );
}
