"use client";

import styled from "styled-components";

export const Button = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 56px;
  width: 56px;
  background-color: var(--primary);
  color: var(--white);
  border: none;
  font-size: 24px;
  font-weight: bold;
  border-radius: 4px;
  cursor: pointer;
  transition: 333ms all ease-in-out;

  &:hover {
    filter: brightness(1.2);
  font-size: 32px;
  }
`;
