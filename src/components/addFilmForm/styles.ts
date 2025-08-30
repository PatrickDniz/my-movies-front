"use client";

import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: calc(100% - 40px);
  margin: 0 20px;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const FormContainer = styled.div`
  background-color: #1e1e1e;
  padding: 24px;
  border-radius: 8px;
  width: 400px;
  position: relative;
  color: #fff;
`;

export const Title = styled.h2`
  margin-bottom: 16px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
  border: none;
  border-radius: 4px;
  background-color: #2e2e2e;
  color: #fff;
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  height: 80px;
  margin-bottom: 12px;
  border: none;
  border-radius: 4px;
  background-color: #2e2e2e;
  color: #fff;
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: #e50914;
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #b20710;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  right: 12px;
  top: 12px;
  background: none;
  color: #fff;
  font-size: 20px;
  border: none;
  cursor: pointer;
`;
