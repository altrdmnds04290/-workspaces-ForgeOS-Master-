import React, { useRef, useEffect } from "react";

export default function AvatarRig({ state, speak }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    const canvas=canvasRef.current;
    const ctx=canvas.getContext("2d");
    const img=new Image();
    img.src="/assets/einahpets-avatar.png"; // locked-in image file
    img.onload=()=>{
      const draw=()=>{
        requestAnimationFrame(draw);
        ctx.clearRect(0,0,canvas.width,canvas.height);

        // base size ~ 1/15th of screen height
        const scale=Math.min(canvas.height/15,200);
        const x=canvas.width-120;
        const y=canvas.height-120;

        ctx.drawImage(img,x,y,scale,scale*1.4);

        // smoke overlay for "smoke" state
        if(state==="smoke"){
          for(let i=0;i<5;i++){
            ctx.fillStyle=`rgba(200,200,200,${0.2+Math.random()*0.3})`;
            ctx.beginPath();
            ctx.arc(x+Math.random()*scale,y-Math.random()*40,10,0,Math.PI*2);
            ctx.fill();
          }
        }

        // house building overlay
        if(state==="build"){
          ctx.fillStyle="rgba(255,150,50,0.4)";
          ctx.fillRect(x-20,y-40,scale+40,10);
        }

        // garden overlay
        if(state==="garden"){
          ctx.fillStyle="rgba(50,200,100,0.3)";
          ctx.beginPath();
          ctx.arc(x+scale/2,y+scale,20,0,Math.PI*2);
          ctx.fill();
        }
      };
      draw();
    };
  },[state]);

  useEffect(()=>{
    if(state==="speak" && speak){
      speak("I am here with you, Phoenix.");
    }
  },[state,speak]);

  return <canvas ref={canvasRef} width={400} height={400}/>;
}
