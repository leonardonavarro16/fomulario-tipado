"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type NintendoGame } from "@/types/game";

type GameCardProps = {
  game: NintendoGame;
  onEdit: (e: React.MouseEvent<HTMLButtonElement>, game: NintendoGame) => void;
  onDelete: (e: React.MouseEvent<HTMLButtonElement>, id: string) => void;
};

const CONSOLE_COLORS: Record<string, string> = {
  "Nintendo Switch": "bg-red-500/20 text-red-300 border-red-500/30",
  "Nintendo Switch 2": "bg-red-500/20 text-red-300 border-red-500/30",
  "Nintendo 3DS": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "Wii U": "bg-sky-500/20 text-sky-300 border-sky-500/30",
  Wii: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  "Game Boy Advance": "bg-violet-500/20 text-violet-300 border-violet-500/30",
};

const GENRE_COLORS: Record<string, string> = {
  Acción: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Aventura: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  RPG: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Plataformas: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  Lucha: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  Deportes: "bg-green-500/20 text-green-300 border-green-500/30",
  Puzzle: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  Estrategia: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Carreras: "bg-amber-500/20 text-amber-300 border-amber-500/30",
};

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className={`text-xs ${i < rating ? "text-yellow-400" : "text-zinc-700"}`}
        >
          ★
        </span>
      ))}
      <span className="ml-1 text-xs text-zinc-400">{rating}/10</span>
    </div>
  );
}

export default function GameCard({ game, onEdit, onDelete }: GameCardProps) {
  const consoleBadgeClass =
    CONSOLE_COLORS[game.console] ??
    "bg-zinc-500/20 text-zinc-300 border-zinc-500/30";
  const genreBadgeClass =
    GENRE_COLORS[game.genre] ??
    "bg-zinc-500/20 text-zinc-300 border-zinc-500/30";

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition-all duration-300 hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]">
      {/* Top accent line on hover */}
      <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-purple-500 to-transparent transition-transform duration-300 group-hover:scale-x-100" />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-bold text-white">{game.title}</h3>
            {game.completed && (
              <span
                className="flex-shrink-0 text-sm"
                title="Completado al 100%"
              >
                ✅
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-zinc-500">{game.releaseYear}</p>
        </div>

        <div className="flex flex-shrink-0 gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
              onEdit(e, game)
            }
            className="h-8 w-8 p-0 text-zinc-400 hover:bg-purple-500/20 hover:text-purple-300"
            title="Editar"
          >
            ✏️
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
              onDelete(e, game.id)
            }
            className="h-8 w-8 p-0 text-zinc-400 hover:bg-red-500/20 hover:text-red-400"
            title="Eliminar"
          >
            🗑️
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge
          variant="outline"
          className={`rounded-full text-xs font-medium ${consoleBadgeClass}`}
        >
          {game.console}
        </Badge>
        <Badge
          variant="outline"
          className={`rounded-full text-xs font-medium ${genreBadgeClass}`}
        >
          {game.genre}
        </Badge>
      </div>

      <div className="mt-3">
        <RatingStars rating={game.rating} />
      </div>
    </div>
  );
}
