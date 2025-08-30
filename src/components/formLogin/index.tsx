"use client";

import * as S from "./styles";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setToken } from "@/store/slices/authSlice";

export default function FormLogin() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/login`,
        { email, password }
      );

      const token = response.data.token;

      dispatch(setToken(token));

      document.cookie = `token=${token}; path=/; max-age=${60 * 60 * 24 * 7};`;

      router.push("/filmes");
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Erro ao fazer login. Verifique as credenciais."
      );
    }
  }

  return (
    <S.Form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
      <S.Title>Login</S.Title>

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
      <S.Button type="submit">Entrar</S.Button>
      <S.StyledLink href={"/cadastro"} title="Clique para se cadastrar">novo no site? clique aqui e cadastre-se</S.StyledLink>

      {error && <S.Error>{error}</S.Error>}
    </S.Form>
  );
}
