import { socials } from "@/constants/socials";
import * as S from "./styles";
import Link from "next/link";
import { icons } from "@/constants/icons";

interface SocialProps {
  link: string;
  name: string;
}

const SocialLink = ({ link, name }: SocialProps) => {
  return (
    <Link href={link}>
      <S.Item dangerouslySetInnerHTML={{ __html: icons[name] }} />
    </Link>
  );
};

export function Socials() {
  const { linkedin, github, whatsapp } = socials;

  return (
    <S.Wrapper $open={true}>
      {linkedin && <SocialLink link={linkedin} name="linkedin" />}
      {github && <SocialLink link={github} name="github" />}
      {whatsapp && <SocialLink link={whatsapp} name="whatsapp" />}
    </S.Wrapper>
  );
}
