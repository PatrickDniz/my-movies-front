import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const Modal = styled.div`
  background: var(--neutral_1);
  padding: 24px;
  border-radius: 8px;
  max-width: 600px;
  width: 90%;
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 8px;
  right: 12px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--neutral_7);
  transition: 333ms all ease-in-out;

  &:hover {
    color: var(--primary);
  }
`;

export const Poster = styled.img`
  width: 200px;
  height: 300px;
  border-radius: 6px;
  object-fit: cover;
`;

export const Info = styled.div`
  flex: 1;
  min-width: 200px;
  display: flex;
  flex-direction: column;
  color: var(--neutral_7);
  gap: 8px;
`;
