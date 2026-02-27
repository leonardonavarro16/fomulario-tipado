export type NintendoConsole =
  | "Nintendo Switch"
  | "Nintendo Switch 2"
  | "Nintendo 3DS"
  | "Wii U"
  | "Wii"
  | "Game Boy Advance";

export type GameGenre =
  | "Acción"
  | "Aventura"
  | "RPG"
  | "Plataformas"
  | "Lucha"
  | "Deportes"
  | "Puzzle"
  | "Estrategia"
  | "Carreras";

export type NintendoGame = {
  id: string;
  title: string;
  console: NintendoConsole;
  genre: GameGenre;
  releaseYear: number;
  completed: boolean;
  rating: number;
};

export type GameFormData = Omit<NintendoGame, "id">;
