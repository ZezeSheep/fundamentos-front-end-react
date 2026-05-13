"use client";

import { useState } from "react";
import { Button } from "./Button";

export const Contador = () => {
    const [contador, setContador] = useState(0);
    return <div>
        <h2>Contador</h2>;
        <p>Número atual: {contador}</p>
        <Button  
        onClick={() => {setContador((c)=> c+1)}}>+1</Button>
        <Button  
        onClick={() => {setContador((c)=> c-1)}}>-1</Button>
    </div> 
};