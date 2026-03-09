import React, { useEffect, useRef } from "react";

export default function BeatVisualizer({ audioElement }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!audioElement) return;
    const ctx = new AudioContext();
    const src = ctx.createMediaElementSource(audioElement);
    const analyser = ctx.createAnalyser();
    src.connect(analyser);
    analyser.connect(ctx.destination);
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const canvas = canvasRef.current;
    const c = canvas.getContext("2d");

    function draw() {
      requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);
      let bass = dataArray.slice(0, 10).reduce((a,b)=>a+b,0)/10;
      c.fillStyle = `rgb(${bass},0,${255-bass})`;
      c.fillRect(0,0,canvas.width,canvas.height);
    }
    draw();
  }, [audioElement]);

  return <canvas ref={canvasRef} width={500} height={300}/>;
}
