import { z } from "zod";

const CharacterSchema = z.object({
  id: z.string(),
  name: z.string(),
  species: z.string(),
  status: z.string(),
  image: z.string().url(),
});

export const EpisodeSchema = z.object({
  id: z.string(),
  episode: z.string(), // S01E01
  name: z.string(),
  air_date: z.string(),
  characters: z.array(CharacterSchema),
});

export const EpisodeArraySchema = z.array(EpisodeSchema);
export type Episode = z.infer<typeof EpisodeSchema>;
