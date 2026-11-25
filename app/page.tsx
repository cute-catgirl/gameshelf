'use client';
import Image from "next/image";
import { Pill } from "./components/Pill";
import { color } from "./util";
import { useState } from "react";

export default function Home() {
  const [pillColor, setPillColor] = useState("#000000");
  return (
    <div>
      <input type="color" value={pillColor} onChange={(event) => {
            setPillColor(event.target.value);
          }}></input>
      <Pill color={color(pillColor)} fontSize={14}>In Progress</Pill>
    </div>
  );
}
