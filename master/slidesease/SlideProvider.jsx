import React, { createContext, useContext, useState } from "react";
import { useSlideEase } from "./SlideEase";

const SlideContext=createContext();

export function SlideProvider({children}){
  const setTransition=useSlideEase();
  return (
    <SlideContext.Provider value={{setTransition}}>
      {children}
    </SlideContext.Provider>
  );
}

export function useSlide(){
  return useContext(SlideContext);
}
