"use client";

import React from "react";
import GameCard from "@/components/GameCard";
import { type NintendoGame } from "@/types/game";

type GameListProps = {
  games: NintendoGame[];
  onEdit: (e: React.MouseEvent<HTMLButtonElement>, game: NintendoGame) => void;
  onDelete: (e: React.MouseEvent<HTMLButtonElement>, id: string) => void;
};

export default function GameList({ games, onEdit, onDelete }: GameListProps) {
  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 py-16 text-center">
        <div className="text-5xl">🎮</div>
        <p className="mt-4 text-lg font-semibold text-zinc-400">
          Tu biblioteca está vacía
        </p>
        <p className="mt-1 text-sm text-zinc-600">
          Añade tu primer juego de Nintendo
        </p>
      </div>
    );
  }

  const completedCount = games.filter((g) => g.completed).length;
  const avgRating =
    games.reduce((acc, g) => acc + g.rating, 0) / games.length;

  return (
    <div className="space-y-4">
      {/* Stats bar */}
      <div className="flex flex-wrap gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Juegos
          </span>
          <span className="text-lg font-bold text-white">{games.length}</span>
        </div>
        <div className="w-px self-stretch bg-zinc-800" />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Completados
          </span>
          <span className="text-lg font-bold text-emerald-400">
            {completedCount}
          </span>
        </div>
        <div className="w-px self-stretch bg-zinc-800" />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Media
          </span>
          <span className="text-lg font-bold text-yellow-400">
            ⭐ {avgRating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}
