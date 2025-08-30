import styled from "styled-components";

export const Item = styled.li``;

export const Icon = styled.div`
  width: 20px;
  height: 20px;
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--neutral_8);
  transition: all 300ms ease-in-out;
  padding: 12px;
  border: none;
  background: none;
  border-radius: 8px;
  cursor: pointer;
  
  &:hover {
    background-color: var(--neutral_1);
    color: var(--error);
  }
`;
