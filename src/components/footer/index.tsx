"use client";
import dynamic from "next/dynamic";
import * as S from "./styles";

const D = {
  Copy: dynamic(() =>
     import("@/components/copy").then(({ Copy }) => Copy)
   ),
  Socials: dynamic(() =>
     import("@/components/socials").then(({ Socials }) => Socials)
   ),
};

export function Footer() {
  return (
    <S.Footer>
      <D.Socials />
      <D.Copy />
    </S.Footer>
  );
}
