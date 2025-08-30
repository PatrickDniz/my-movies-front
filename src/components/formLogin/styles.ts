import Link from "next/link";
import styled from "styled-components";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  min-height: calc(100vh - 95px);
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px;
  color: var(--primary);
`;

export const Input = styled.input`
  width: 200px;
  height: 40px;
  margin-bottom: 20px;
  padding: 8px;
  color: var(--neutral_9);
  outline: none;
  border-radius: 5px;
  border: 1px solid transparent;

  &:focus {
    border: 1px solid var(--neutral_6);
  }
`;

export const Button = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 200px;
  height: 40px;
  background-color: var(--primary);
  color: var(--white);
  border: none;
  cursor: pointer;
  border-radius: 8px;
  margin-bottom: 20px;
  transition: 333ms all ease-in-out;

  &:hover {
    filter: brightness(1.3);
  }
`;
export const StyledLink = styled(Link)`
  color: var(--white);
  font-size: 12px;
  transition: 333ms all ease-in-out;

  &:hover {
    color: var(--primary);
  }
`;

export const Error = styled.p`
  color: var(--error);
`;
