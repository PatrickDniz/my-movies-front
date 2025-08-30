"use client";

import styled from "styled-components";

export const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 24px;
`;

export const FilmCard = styled.div`
  width: 240px;
  background-color: var(--neutral_0);
  border-radius: 8px;
  overflow: hidden;
  color: var(--neutral_9);
  display: flex;
  flex-direction: column;
  position: relative;
`;

export const Poster = styled.img`
  width: 100%;
  height: 270px;
  object-fit: cover;
`;

export const FilmInfo = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`;

export const FilmTitle = styled.h2`
  font-size: 16px;
  margin: 0;
`;

export const FilmYear = styled.span`
  margin-top: auto;
  font-size: 14px;
  color: var(--neutral_9);
`;

export const FavoriteButton = styled.button<{ $favorited: boolean }>`
  position: absolute;
  color: ${({ $favorited }) =>
    $favorited ? "var(--primary)" : "var(--neutral_6)"};
  background: transparent;
  border: none;
  width: fit-content;
  top: 16px;
  right: 16px;
  height: 24px;
  width: 24px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

export const Empty = styled.p`
  font-size: 14px;
  text-align: center;
  margin-top: 20px;
  color: var(--neutral_6);
`;

export const DeleteButton = styled.button`
  background: transparent;
  border: none;
  color: var(--error);
  cursor: pointer;
  font-size: 1rem;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  > div {
    height: 16px;
    width: 16px;
  }
  &:hover {
    opacity: 0.9;
  }
`;

export const EditButton = styled.button`
  background: transparent;
  border: none;
  color: var(--primary);
  cursor: pointer;
  font-size: 1rem;
  margin-left: 1rem;
  display: flex;
  align-items: center;
  gap: 8px;

  > div {
    height: 16px;
    width: 16px;
  }

  &:hover {
    opacity: 0.9;
  }
`;

export const Icon = styled.div`
  height: 100%;
  width: 100%;
`;

export const Line = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`;
export const DetailsButton = styled.button`
  background-color: var(--primary);
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 4px;
  font-weight: bold;

  &:hover {
    opacity: 0.9;
  }
`;
