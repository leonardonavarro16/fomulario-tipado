"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  type NintendoGame,
  type GameFormData,
  type NintendoConsole,
  type GameGenre,
} from "@/types/game";

type GameFormProps = {
  editingGame: NintendoGame | null;
  onSubmit: (data: GameFormData) => void;
  onCancelEdit: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

const EMPTY_FORM: GameFormData = {
  title: "",
  console: "Nintendo Switch",
  genre: "Acción",
  releaseYear: new Date().getFullYear(),
  completed: false,
  rating: 5,
};

const CONSOLES: NintendoConsole[] = [
  "Nintendo Switch",
  "Nintendo Switch 2",
  "Nintendo 3DS",
  "Wii U",
  "Wii",
  "Game Boy Advance",
];

const GENRES: GameGenre[] = [
  "Acción",
  "Aventura",
  "RPG",
  "Plataformas",
  "Lucha",
  "Deportes",
  "Puzzle",
  "Estrategia",
  "Carreras",
];

export default function GameForm({
  editingGame,
  onSubmit,
  onCancelEdit,
}: GameFormProps) {
  const [formData, setFormData] = useState<GameFormData>(EMPTY_FORM);

  useEffect(() => {
    if (editingGame) {
      const { id, ...rest } = editingGame;
      void id;
      setFormData(rest);
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [editingGame]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const handleConsoleChange = (value: string) => {
    setFormData((prev) => ({ ...prev, console: value as NintendoConsole }));
  };

  const handleGenreChange = (value: string) => {
    setFormData((prev) => ({ ...prev, genre: value as GameGenre }));
  };

  const handleCompletedChange = (checked: boolean | "indeterminate") => {
    if (checked === "indeterminate") return;
    setFormData((prev) => ({ ...prev, completed: checked }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
    if (!editingGame) setFormData(EMPTY_FORM);
  };

  const isEditing = editingGame !== null;

  return (
    <div className="relative rounded-2xl border border-purple-500/30 bg-zinc-900/80 p-6 shadow-[0_0_30px_rgba(168,85,247,0.15)] backdrop-blur-sm">
      {/* Header glow line */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <h2 className="mb-6 text-xl font-bold tracking-tight text-white">
        {isEditing ? (
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_theme(colors.amber.400)]" />
            Editando juego
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_theme(colors.purple.400)]" />
            Añadir juego
          </span>
        )}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div className="space-y-2">
          <Label
            htmlFor="title"
            className="text-sm font-medium text-zinc-300"
          >
            Título
          </Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleTextChange}
            placeholder="Ej: The Legend of Zelda: Breath of the Wild"
            required
            className="border-zinc-700 bg-zinc-800/70 text-white placeholder:text-zinc-500 focus-visible:border-purple-500 focus-visible:ring-purple-500/30"
          />
        </div>

        {/* Console + Genre */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-300">Consola</Label>
            <Select
              value={formData.console}
              onValueChange={handleConsoleChange}
            >
              <SelectTrigger className="border-zinc-700 bg-zinc-800/70 text-white focus:border-purple-500 focus:ring-purple-500/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-zinc-700 bg-zinc-900 text-white">
                {CONSOLES.map((c) => (
                  <SelectItem
                    key={c}
                    value={c}
                    className="focus:bg-purple-500/20 focus:text-white"
                  >
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-300">Género</Label>
            <Select value={formData.genre} onValueChange={handleGenreChange}>
              <SelectTrigger className="border-zinc-700 bg-zinc-800/70 text-white focus:border-purple-500 focus:ring-purple-500/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-zinc-700 bg-zinc-900 text-white">
                {GENRES.map((g) => (
                  <SelectItem
                    key={g}
                    value={g}
                    className="focus:bg-purple-500/20 focus:text-white"
                  >
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Year + Rating */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label
              htmlFor="releaseYear"
              className="text-sm font-medium text-zinc-300"
            >
              Año de lanzamiento
            </Label>
            <Input
              id="releaseYear"
              name="releaseYear"
              type="number"
              min={1985}
              max={2030}
              value={formData.releaseYear}
              onChange={handleNumberChange}
              required
              className="border-zinc-700 bg-zinc-800/70 text-white focus-visible:border-purple-500 focus-visible:ring-purple-500/30"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="rating"
              className="text-sm font-medium text-zinc-300"
            >
              Puntuación{" "}
              <span className="text-purple-400">({formData.rating}/10)</span>
            </Label>
            <Input
              id="rating"
              name="rating"
              type="range"
              min={1}
              max={10}
              value={formData.rating}
              onChange={handleNumberChange}
              className="h-9 cursor-pointer accent-purple-500"
            />
          </div>
        </div>

        {/* Completed */}
        <div className="flex items-center gap-3 rounded-xl border border-zinc-700/50 bg-zinc-800/40 px-4 py-3">
          <Checkbox
            id="completed"
            checked={formData.completed}
            onCheckedChange={handleCompletedChange}
            className="border-zinc-600 data-[state=checked]:border-purple-500 data-[state=checked]:bg-purple-500"
          />
          <Label
            htmlFor="completed"
            className="cursor-pointer select-none text-sm text-zinc-300"
          >
            He completado este juego al 100%
          </Label>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-1">
          <Button
            type="submit"
            className="flex-1 bg-purple-600 font-semibold text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all hover:bg-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]"
          >
            {isEditing ? "Guardar cambios" : "Añadir juego"}
          </Button>
          {isEditing && (
            <Button
              type="button"
              onClick={onCancelEdit}
              variant="outline"
              className="border-zinc-600 bg-transparent text-zinc-300 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
            >
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
