"use client";

import * as S from "./styles";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setToken } from "@/store/slices/authSlice";

export default function FormRegister() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      // 1. Cadastra o usuário
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
        name,
        email,
        password,
      });

      // 2. Faz login automático
      const loginResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/login`,
        { email, password }
      );

      const token = loginResponse.data.token;

      dispatch(setToken(token));
      document.cookie = `token=${token}; path=/; max-age=${60 * 60 * 24 * 7};`;

      // 3. Redireciona
      router.push("/filmes");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Erro ao cadastrar. Tente novamente com outros dados."
      );
    }
  }

  return (
    <S.Form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
      <S.Title>Cadastro</S.Title>

      <S.Input
        type="text"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <S.Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <S.Input
        type="password"
        placeholder="Senha"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <S.Button type="submit">Cadastrar</S.Button>
      <S.StyledLink href={"/login"} title="Clique para logar">
        já tem um usuário? clique aqui
      </S.StyledLink>

      {error && <S.Error>{error}</S.Error>}
    </S.Form>
  );
}
