"use client";

import styled from "styled-components";

export const Container = styled.div`
`;

export const Header = styled.header`
  margin-bottom: 2rem;
  text-align: center;

  h1 {
    font-size: 2rem;
  }
`;

export const Empty = styled.p`
  text-align: center;
  color: #666;
`;

export const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
`;

export const FilmCard = styled.div`
  width: 200px;
  background: #f9f9f9;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
`;

export const Poster = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
`;

export const Info = styled.div`
  padding: 1rem;

  h2 {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }

  p {
    margin: 0.25rem 0;
    color: #555;
    font-size: 0.9rem;
  }
`;
