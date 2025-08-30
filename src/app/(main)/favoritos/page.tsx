"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { Title } from "@/components/Title";
import { ListFilms } from "@/components/ListFilms";

export type Film = {
  id: number;
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

export default function Favoritos() {
  const favorites = useSelector((state: RootState) => state.favorites.items);

  return (
    <>
      <Title title="Meus Favoritos" />

      <ListFilms films={favorites} />
    </>
  );
}
