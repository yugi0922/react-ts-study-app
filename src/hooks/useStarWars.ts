import { useState, useEffect } from 'react';

type Character = {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
};

type UseStarWars = (id: number) => {
  character: Character | null;
  onClickNext?: () => void;
};

export const useStarWars: UseStarWars = () => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [nextId, setNextId] = useState(1);

  const onClickNext = () => {
    setNextId((prevId) => prevId + 1);
  };

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const response = await fetch(`https://swapi.dev/api/people/${nextId}/`);
        const data: Character = (await response.json()) as Character;
        setCharacter(data);
      } catch (error) {
        console.error('Error fetching character:', error);
      }
    };

    void fetchCharacter();
  }, [nextId]);

  return { character, onClickNext };
};
