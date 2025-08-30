import { icons } from "@/constants/icons";
import * as S from "./styles";

interface IconComponentProps {
  name: string;
  width?: string;
  height?: string;
  color?: string;
  hoverColor?: string;
}

const Icon: React.FC<IconComponentProps> = ({
  name,
  width = "24px",
  height = "24px",
}) => {
  return (
    <S.SvgIcon
      width={width}
      height={height}
      viewBox="0 0 24 24"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
};

export default Icon;
