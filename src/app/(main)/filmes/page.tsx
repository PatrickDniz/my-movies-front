"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import axios from "axios";

import { ListFilms } from "@/components/ListFilms";
import { Title } from "@/components/Title";
import { AddFilmForm } from "@/components/addFilmForm";
import { AddFilmBtn } from "@/components/addFilmBtn";
import {  AddSampleFilmsButton } from "@/components/addSampleFilmsButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export type Film = {
  id: number;
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

export default function FilmsPage() {
  const [films, setFilms] = useState<Film[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingFilm, setEditingFilm] = useState<Film | null>(null);

  const token = useSelector((state: RootState) => state.auth.token);

  useEffect(() => {
    async function fetchFilms() {
      try {
        const response = await axios.get<Film[]>(`${API_URL}/filmes`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setFilms(response.data);
      } catch (err) {
        console.error("Erro ao buscar filmes:", err);
        setFilms([]);
      }
    }

    if (token) {
      fetchFilms();
    }
  }, [token]);

  const handleAddFilm = async (film: Film) => {
    try {
      if (editingFilm) {
        const response = await axios.put<Film>(
          `${API_URL}/filmes/${editingFilm.id}`,
          film,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFilms((prev) =>
          prev.map((f) => (f.id === editingFilm.id ? response.data : f))
        );
      } else {
        const response = await axios.post<Film>(`${API_URL}/filmes`, film, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setFilms((prev) => [...prev, response.data]);
      }

      setFormOpen(false);
      setEditingFilm(null);
    } catch (err) {
      console.error("Erro ao salvar filme:", err);
    }
  };

  const handleDeleteFilm = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/filmes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFilms((prev) => prev.filter((film) => film.id !== id));
    } catch (err) {
      console.error("Erro ao excluir filme:", err);
    }
  };

  const handleEditFilm = (film: Film) => {
    setEditingFilm(film);
    setFormOpen(true);
  };

  return (
    <>

      <Title title="Meus Filmes" />

      <ListFilms
        films={films}
        onDelete={handleDeleteFilm}
        onEdit={handleEditFilm}
      />

      <AddFilmForm
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingFilm(null);
        }}
        onSubmit={handleAddFilm}
        initialData={editingFilm || undefined}
      />
      <AddFilmBtn
        onAddFilm={() => {
          setEditingFilm(null);
          setFormOpen(true);
        }}
      />
      <AddSampleFilmsButton handleAddFilm={handleAddFilm}/>
    </>
  );
}
