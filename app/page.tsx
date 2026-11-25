'use client';
import Image from "next/image";
import { Pill } from "./components/Pill";
import { Game, Tag } from "./util";
import { useState } from "react";
import { GameCard } from "./components/GameCard";

const testGame: Game = {
  id: "outerwilds",
  title: "Outer Wilds",
  coverImage: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg"
}

const testTags: Tag[] = [
  {
    id: "inprogress",
    name: "In Progress",
    color: "#ff4040"
  },
  {
    id: "puzzle",
    name: "Puzzle",
    color: "#406eff"
  }
]

export default function Home() {
  return (
    <div className="p-4">
      <GameCard game={testGame} tags={testTags} />
    </div>
  );
}
