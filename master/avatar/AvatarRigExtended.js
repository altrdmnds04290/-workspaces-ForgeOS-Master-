import React, { useRef, useEffect } from "react";
import { hapticAction } from "../fx/HapticFX";
import { playFX } from "../fx/SoundFX";

export default function AvatarRigExtended({ state }) {
  const canvasRef=useRef(null);

  useEffect(()=>{
    const canvas=canvasRef.current;
    const ctx=canvas.getContext("2d");
    const img=new Image();
    img.src="/assets/einahpets-avatar.png";
    img.onload=()=>{
      let frame=0;
      const draw=()=>{
        requestAnimationFrame(draw);
        ctx.clearRect(0,0,canvas.width,canvas.height);

        const scale=Math.min(canvas.height/15,200);
        const x=canvas.width-120;
        const y=canvas.height-120;
        const idleOffset=Math.sin(frame/20)*2;

        ctx.drawImage(img,x,y+idleOffset,scale,scale*1.4);

        if(state==="smoke"||state==="idle"){
          ctx.fillStyle=`rgba(200,200,200,${0.15+Math.random()*0.25})`;
          ctx.beginPath();
          ctx.arc(x+Math.random()*scale,y-Math.random()*60,12,0,Math.PI*2);
          ctx.fill();
        }

        if(state==="garden"){
          ctx.fillStyle="rgba(80,200,100,0.2)";
          ctx.fillRect(x-10,y+scale,scale/2,10);
        }
        if(state==="build"){
          ctx.fillStyle="rgba(255,160,60,0.3)";
          ctx.fillRect(x-20,y+scale-10,scale,6);
        }
        if(state==="speak"){
          ctx.fillStyle="rgba(180,80,180,0.3)";
          ctx.beginPath();
          ctx.arc(x+scale/2,y+20,25+Math.sin(frame/5)*5,0,Math.PI*2);
          ctx.fill();
        }

        frame++;
      };
      draw();
    };
  },[state]);

  useEffect(()=>{
    if(state){
      hapticAction(state);
      playFX(state);
    }
  },[state]);

  return <canvas ref={canvasRef} width={400} height={400}/>;
}
