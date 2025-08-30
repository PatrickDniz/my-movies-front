"use client";

import * as S from "./styles";
import { Card } from "../card";

type Film = {
  id: number;
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

type Props = {
  films: Film[];
  onDelete?: (id: number) => void;
  onEdit?: (film: Film) => void;
};

export function ListFilms({ films, onDelete, onEdit }: Props) {

  if (!films || films.length == 0)
    return <S.Empty>Nenhum filme encontrado.</S.Empty>;

  return (
    <S.List>
      {films.map((film) => (
       <Card key={film.id} film={film} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </S.List>
  );
}
