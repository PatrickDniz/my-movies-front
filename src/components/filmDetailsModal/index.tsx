"use client";

import * as S from "./styles";

type Props = {
  film: {
    id: number;
    titulo: string;
    ano_lancamento: string;
    genero: string;
    sinopse: string;
    poster_url: string;
  } | null;
  onClose: () => void;
};

export function FilmDetailsModal({ film, onClose }: Props) {
  if (!film) return null;

  return (
    <S.Overlay>
      <S.Modal>
        <S.CloseButton onClick={onClose}>×</S.CloseButton>
        <S.Poster src={film.poster_url} alt={film.titulo} />
        <S.Info>
          <h2>{film.titulo}</h2>
          <p>
            <strong>Ano:</strong> {film.ano_lancamento}
          </p>
          <p>
            <strong>Gênero:</strong> {film.genero}
          </p>
          <p>
            <strong>Sinopse:</strong> {film.sinopse}
          </p>
        </S.Info>
      </S.Modal>
    </S.Overlay>
  );
}
