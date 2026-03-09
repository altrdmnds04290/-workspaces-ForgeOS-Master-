import React, { useRef, useEffect, useState } from "react";
import { saveWorld, loadWorld } from "./WorldPersistence";

export default function WorldCanvas({ avatarState, auraLevel }) {
  const canvasRef=useRef(null);
  const [world,setWorld]=useState({house:1,garden:[],trees:[],flowers:[]});

  useEffect(()=>{
    loadWorld().then(setWorld);
  },[]);

  useEffect(()=>{
    if(avatarState==="garden"){
      const newGarden=[...world.garden,{x:100+Math.random()*200,y:280}];
      const newFlowers=[...world.flowers,{x:120+Math.random()*200,y:270}];
      const newWorld={...world,garden:newGarden,flowers:newFlowers};
      setWorld(newWorld);
      saveWorld(newWorld);
    }
    if(avatarState==="build"){
      const newWorld={...world,house:world.house+1,trees:[...world.trees,{x:300+Math.random()*50,y:260}]};
      setWorld(newWorld);
      saveWorld(newWorld);
    }
  },[avatarState]);

  useEffect(()=>{
    const c=canvasRef.current.getContext("2d");
    function draw(){
      requestAnimationFrame(draw);
      c.fillStyle="#222"; c.fillRect(0,0,600,400);

      // ground
      c.fillStyle="#333"; c.fillRect(0,300,600,100);

      // house
      c.fillStyle="#555";
      c.fillRect(400,200-world.house*2,100,100+world.house*2);
      c.fillStyle="#777";
      c.fillRect(440,230-world.house*2,20,30);

      // garden
      for(const g of world.garden){
        c.fillStyle="green"; c.fillRect(g.x,g.y,20,20);
      }
      // flowers
      for(const f of world.flowers){
        c.fillStyle="pink"; c.beginPath(); c.arc(f.x,f.y,5,0,Math.PI*2); c.fill();
      }
      // trees
      for(const t of world.trees){
        c.fillStyle="brown"; c.fillRect(t.x,t.y,10,30);
        c.fillStyle="darkgreen"; c.beginPath(); c.arc(t.x+5,t.y,15,0,Math.PI*2); c.fill();
      }

      // avatar
      c.fillStyle="peachpuff";
      c.beginPath(); c.arc(200,250,20,0,Math.PI*2); c.fill();

      // aura
      c.strokeStyle=`rgba(255,100,200,${Math.min(1,auraLevel/100)})`;
      c.beginPath(); c.arc(200,250,40+auraLevel/2,0,Math.PI*2); c.stroke();

      // idle smoke ritual
      if(avatarState==="smoke"){
        c.fillStyle="rgba(200,200,200,0.5)";
        for(let i=0;i<5;i++){
          c.beginPath(); c.arc(200+Math.random()*20,200-Math.random()*50,10,0,Math.PI*2); c.fill();
        }
      }
    }
    draw();
  },[world,auraLevel,avatarState]);

  return <canvas ref={canvasRef} width={600} height={400}/>;
}
