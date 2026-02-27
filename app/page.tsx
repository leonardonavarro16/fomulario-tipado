"use client";

import React, { useState } from "react";
import GameForm from "@/components/GameForm";
import GameList from "@/components/GameList";
import { type NintendoGame, type GameFormData } from "@/types/game";

const INITIAL_GAMES: NintendoGame[] = [
  {
    id: "1",
    title: "The Legend of Zelda: Breath of the Wild",
    console: "Nintendo Switch",
    genre: "Aventura",
    releaseYear: 2017,
    completed: true,
    rating: 10,
  },
  {
    id: "2",
    title: "Super Mario Odyssey",
    console: "Nintendo Switch",
    genre: "Plataformas",
    releaseYear: 2017,
    completed: false,
    rating: 9,
  },
  {
    id: "3",
    title: "Metroid Dread",
    console: "Nintendo Switch",
    genre: "Acción",
    releaseYear: 2021,
    completed: false,
    rating: 8,
  },
];

export default function Home() {
  const [games, setGames] = useState<NintendoGame[]>(INITIAL_GAMES);
  const [editingGame, setEditingGame] = useState<NintendoGame | null>(null);

  const handleSubmit = (data: GameFormData) => {
    if (editingGame) {
      setGames((prev) =>
        prev.map((g) => (g.id === editingGame.id ? { ...data, id: g.id } : g)),
      );
      setEditingGame(null);
    } else {
      const newGame: NintendoGame = {
        ...data,
        id: crypto.randomUUID(),
      };
      setGames((prev) => [newGame, ...prev]);
    }
  };

  const handleEdit = (
    _e: React.MouseEvent<HTMLButtonElement>,
    game: NintendoGame,
  ) => {
    setEditingGame(game);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (
    _e: React.MouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    setGames((prev) => prev.filter((g) => g.id !== id));
    if (editingGame?.id === id) setEditingGame(null);
  };

  const handleCancelEdit = (_e: React.MouseEvent<HTMLButtonElement>) => {
    setEditingGame(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10">
      {/* Background grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(168,85,247,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.8) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-purple-500/30 bg-purple-500/10 px-5 py-2 text-sm font-medium text-purple-300">
            <span>🎮</span>
            <span>Nintendo Game Library</span>
          </div>
          <h1 className="mt-4 bg-linear-to-b from-white to-zinc-400 bg-clip-text text-5xl font-black tracking-tight text-transparent">
            Mi Colección
          </h1>
          <p className="mt-2 text-zinc-500">
            Gestiona tus juegos de Nintendo favoritos
          </p>
        </header>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
          {/* Form (left / top) */}
          <aside>
            <GameForm
              editingGame={editingGame}
              onSubmit={handleSubmit}
              onCancelEdit={handleCancelEdit}
            />
          </aside>

          {/* List (right / bottom) */}
          <main>
            <GameList
              games={games}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
