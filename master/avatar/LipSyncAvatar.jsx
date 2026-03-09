import React, { useEffect, useRef } from "react";

export default function LipSyncAvatar({ audioElement, mood }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!audioElement) return;
    const ctx = new AudioContext();
    const src = ctx.createMediaElementSource(audioElement);
    const analyser = ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize = 512;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const canvas = canvasRef.current;
    const c = canvas.getContext("2d");

    function draw() {
      requestAnimationFrame(draw);
      analyser.getByteTimeDomainData(dataArray);
      let avg = dataArray.reduce((a,b)=>a+b,0)/dataArray.length;
      let mouth = (avg-128)/2;

      c.clearRect(0,0,300,300);
      c.fillStyle = mood==="happy"?"lime":mood==="angry"?"red":"white";
      c.beginPath();
      c.arc(150,150,100,0,Math.PI*2);
      c.fill();

      c.fillStyle="black";
      c.fillRect(110,120,20,20);
      c.fillRect(170,120,20,20);

      c.fillStyle="black";
      c.fillRect(120,200,60,Math.abs(mouth));
    }
    draw();
  }, [audioElement,mood]);

  return <canvas ref={canvasRef} width={300} height={300}/>;
}
