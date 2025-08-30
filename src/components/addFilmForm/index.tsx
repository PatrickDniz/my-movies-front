"use client";

import { useEffect, useState } from "react";
import * as S from "./styles";

export type FilmProps = {
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (film: FilmProps) => void;
  initialData?: FilmProps;
};

export function AddFilmForm({ isOpen, onClose, onSubmit, initialData }: Props) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [synopsis, setSynopsis] = useState("");
  const [poster, setPoster] = useState("");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.titulo);
      setYear(initialData.ano_lancamento);
      setGenre(initialData.genero);
      setSynopsis(initialData.sinopse);
      setPoster(initialData.poster_url);
    } else {
      setTitle("");
      setYear("");
      setGenre("");
      setSynopsis("");
      setPoster("");
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const film: FilmProps = {
      titulo: title,
      ano_lancamento: year,
      genero: genre,
      sinopse: synopsis,
      poster_url: poster,
    };

    onSubmit(film);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <S.Overlay>
      <S.FormContainer>
        <S.CloseButton onClick={onClose}>×</S.CloseButton>
        <S.Title>{initialData ? "Editar Filme" : "Adicionar Filme"}</S.Title>
        <form onSubmit={handleSubmit}>
          <S.Input
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <S.Input
            placeholder="Ano"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          />
          <S.Input
            placeholder="Gênero"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />
          <S.TextArea
            placeholder="Sinopse"
            value={synopsis}
            onChange={(e) => setSynopsis(e.target.value)}
            required
          />
          <S.Input
            placeholder="URL do Pôster"
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
            required
          />
          <S.Button type="submit">
            {initialData ? "Atualizar Filme" : "Salvar Filme"}
          </S.Button>
        </form>
      </S.FormContainer>
    </S.Overlay>
  );
}
