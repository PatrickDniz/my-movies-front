import styled from "styled-components";

interface WrapperProps {
  $open: boolean;
}

export const Wrapper = styled.div<WrapperProps>`
  display: flex;
  flex-direction: ${({ $open }) => ($open ? "row" : "column")};
  align-items: center;
  justify-content: center;
  gap: 12px;
`;

export const Item = styled.div`
  display: grid;
  place-items: center;
  color: var(--neutral_8);
  transition: all 300ms ease-in-out;
  width: 24px;
  height: 24px;

  &:hover {
    color: var(--primary);
  }
`;
