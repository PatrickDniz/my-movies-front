"use client";

import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
`;
export const Button = styled.button`
  margin: 20px auto;
  padding: 0.75rem 1.5rem;
  background-color: #1e88e5;
  color: #fff;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;

  &:hover {
    background-color: #1565c0;
  }

  &:active {
    transform: scale(0.98);
  }
`;
