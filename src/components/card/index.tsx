"use client";

import * as S from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { toggleFavorite } from "@/store/slices/favoritesSlice";
import { FilmDetailsModal } from "../filmDetailsModal";
import { useState } from "react";

type Film = {
  id: number;
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

type Props = {
  film: Film;
  onDelete: (id: number) => void;
  onEdit: (film: Film) => void;
};

export function Card({ film, onDelete, onEdit }: Props) {
  const [showDetails, setShowDetails] = useState(false);
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);

  function isFavorite(filmId: number) {
    return favorites.some((f) => f.id === filmId);
  }

  function handleFavorite(film: Film) {
    dispatch(toggleFavorite(film));
  }

  const editIcon = `<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"></path><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"></path><path d="M16 5l3 3"></path></svg>`;
  const trashIcon = `<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>`;
  const favoriteBtn = `<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"></path></svg>`;

  return (
    <S.FilmCard key={film.id}>
      <S.Poster src={film.poster_url} alt={film.titulo} />
      <S.FilmInfo>
        <S.FilmTitle>{film.titulo}</S.FilmTitle>
        <S.FilmYear>{film.ano_lancamento}</S.FilmYear>

        <S.FavoriteButton
          onClick={() => handleFavorite(film)}
          $favorited={isFavorite(film.id)}
        >
          <S.Icon dangerouslySetInnerHTML={{ __html: favoriteBtn }} />{" "}
        </S.FavoriteButton>
        <S.DetailsButton onClick={() => setShowDetails(true)}>
          VER DETALHES
        </S.DetailsButton>
        <S.Line>
          {onEdit && (
            <S.EditButton onClick={() => onEdit(film)}>
              <S.Icon dangerouslySetInnerHTML={{ __html: editIcon }} /> Editar
            </S.EditButton>
          )}

          {onDelete && (
            <S.DeleteButton onClick={() => onDelete(film.id)}>
              <S.Icon dangerouslySetInnerHTML={{ __html: trashIcon }} />
              Excluir
            </S.DeleteButton>
          )}

          {showDetails && (
            <FilmDetailsModal
              film={film}
              onClose={() => setShowDetails(false)}
            />
          )}
        </S.Line>
      </S.FilmInfo>
    </S.FilmCard>
  );
}
