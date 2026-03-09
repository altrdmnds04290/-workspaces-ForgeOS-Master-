import React from "react";
import { useSlideEase } from "./SlideEase";

export default function withSlide(Component) {
  return function Wrapped(props) {
    const setTransition=useSlideEase();
    return (
      <div onClick={()=>setTransition("slide-left")}>
        <Component {...props}/>
      </div>
    );
  };
}
