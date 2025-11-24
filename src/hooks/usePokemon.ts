import { useState } from 'react';

type UsePokemon = {
  pokemon: Pokemon | null;
  error: string;
  fetchPokemon: () => Promise<void>;
  handleChangeSetQuery: (e: React.ChangeEvent<HTMLInputElement>) => void;
  query: string;
};

type PokemonType = {
  type: {
    name: string;
  };
};

type PokemonSprites = {
  front_default: string;
};

type Pokemon = {
  name: string;
  types: PokemonType[];
  height: number;
  weight: number;
  sprites: PokemonSprites;
};

export const usePokemon = (): UsePokemon => {
  const [query, setQuery] = useState('');
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [error, setError] = useState('');

  const handleChangeSetQuery = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const fetchPokemon = async () => {
    if (!query) return;

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
      const data = (await response.json()) as Pokemon;
      setPokemon(data);
      setError('');
    } catch (error) {
      setError('ポケモンが見つかりません');
    }
  };

  return {
    pokemon,
    error,
    fetchPokemon,
    handleChangeSetQuery,
    query,
  };
};
