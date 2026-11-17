import type { ImageMetadata } from "astro";

import tatuaje01 from "../assets/tattoos/tatuaje-01.jpg";
import tatuaje02 from "../assets/tattoos/tatuaje-02.jpg";
import tatuaje03 from "../assets/tattoos/tatuaje-03.jpg";
import tatuaje04 from "../assets/tattoos/tatuaje-04.jpg";
import tatuaje05 from "../assets/tattoos/tatuaje-05.jpg";
import tatuaje06 from "../assets/tattoos/tatuaje-06.jpg";
import tatuaje07 from "../assets/tattoos/tatuaje-07.jpg";
import tatuaje08 from "../assets/tattoos/tatuaje-08.jpg";

export type Category = "anime" | "blackwork";

export interface Tattoo {
  image: ImageMetadata;
  title: string;
  alt: string;
  category: Category;
  placement: string;
  postUrl: string;
}

export const INSTAGRAM_URL = "https://www.instagram.com/adrink.tattoo/";
export const INSTAGRAM_HANDLE = "@adrink.tattoo";

export const categoryLabels: Record<Category, string> = {
  anime: "Anime",
  blackwork: "Blackwork",
};

/**
 * Para añadir un tatuaje nuevo:
 * 1. Copia la foto (vertical 3:4) en src/assets/tattoos/
 * 2. Impórtala arriba
 * 3. Añade un objeto a esta lista
 */
export const tattoos: Tattoo[] = [
  {
    image: tatuaje02,
    title: "Máscara kitsune",
    alt: "Tatuaje en el hombro de un personaje anime con máscara de zorro kitsune roja y llamas en línea fina",
    category: "anime",
    placement: "Hombro",
    postUrl: "https://www.instagram.com/adrink.tattoo/p/DX9FtX9DA2l/",
  },
  {
    image: tatuaje01,
    title: "Telaraña y daga",
    alt: "Tatuaje blackwork en el antebrazo de una araña en su telaraña con cadenas y una daga",
    category: "blackwork",
    placement: "Antebrazo",
    postUrl: "https://www.instagram.com/adrink.tattoo/p/Dd1qEf5jMNL/",
  },
  {
    image: tatuaje05,
    title: "Boca de Sukuna",
    alt: "Tatuaje anime en la pierna de una boca abierta con colmillos y lengua marcada, sombreado en puntillismo",
    category: "anime",
    placement: "Pierna",
    postUrl: "https://www.instagram.com/adrink.tattoo/p/DZDWQB_DML9/",
  },
  {
    image: tatuaje06,
    title: "Flores",
    alt: "Tatuaje floral en el antebrazo con dos flores y hojas en línea negra",
    category: "blackwork",
    placement: "Antebrazo",
    postUrl: "https://www.instagram.com/adrink.tattoo/p/DZh3uerjJXK/",
  },
  {
    image: tatuaje03,
    title: "Milotic",
    alt: "Diseño de Milotic de Pokémon tatuado en piel sintética con sombreado en puntillismo",
    category: "anime",
    placement: "Piel sintética",
    postUrl: "https://www.instagram.com/adrink.tattoo/reel/DeUotO-ME_d/",
  },
  {
    image: tatuaje07,
    title: "Rosa",
    alt: "Tatuaje de una rosa con tallo largo y hojas en el antebrazo, sombreado en negro",
    category: "blackwork",
    placement: "Antebrazo",
    postUrl: "https://www.instagram.com/adrink.tattoo/p/DZDWQB_DML9/",
  },
  {
    image: tatuaje04,
    title: "Shedinja",
    alt: "Diseño de Shedinja de Pokémon con su barra de vida, tatuado en piel sintética",
    category: "anime",
    placement: "Piel sintética",
    postUrl: "https://www.instagram.com/adrink.tattoo/reel/DecgpEoMG2c/",
  },
  {
    image: tatuaje08,
    title: "Gato negro",
    alt: "Tatuaje de la silueta de un gato negro sentado, relleno en negro sólido, en el antebrazo",
    category: "blackwork",
    placement: "Antebrazo",
    postUrl: "https://www.instagram.com/adrink.tattoo/p/DZDWQB_DML9/",
  },
];
