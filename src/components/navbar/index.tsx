"use client";
import { navigation } from "@/constants/navigation";
import * as S from "./styles";
import dynamic from "next/dynamic";

const D = {
  Logout: dynamic(() =>
    import("@/components/logoutButton").then(({ LogoutButton }) => LogoutButton)
  ),
};

export function Navbar() {
  return (
    <S.List>
      {navigation.map(({ icon, title, path }, i) => (
        <S.Item key={i}>
          <S.Anchor href={path} title={title}>
            <S.Icon dangerouslySetInnerHTML={{ __html: icon }} />
            <S.Title>{title}</S.Title>
          </S.Anchor>
        </S.Item>
      ))}
      <D.Logout />
    </S.List>
  );
}
