import styled from "styled-components";

export const List = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  font-weight: 700;
  max-width: 100%;
  margin: 0 auto;
  padding: 20px;
  background-color: var(--neutral_0);
`;

export const Item = styled.li``;

export const Anchor = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral_8);
  transition: all 300ms ease-in-out;
  padding: 12px;
  border-radius: 8px;
  
  &:hover {
    background-color: var(--neutral_1);
    color: var(--primary);
  }
`;

export const Icon = styled.div`
  width: 20px;
  height: 20px;
`;

export const Title = styled.p`
  font-size: 16px;
`;
