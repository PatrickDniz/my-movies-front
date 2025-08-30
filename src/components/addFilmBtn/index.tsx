"use client";

import * as S from "./styles";

type Props = {
  onAddFilm?: () => void;
};

export function AddFilmBtn({ onAddFilm }: Props) {
  return <S.Button onClick={onAddFilm}> + </S.Button>;
}
