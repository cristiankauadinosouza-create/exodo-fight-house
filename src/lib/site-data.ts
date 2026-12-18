import heroAsset from "@/assets/hero.jpg.asset.json";
import muayThaiAsset from "@/assets/muaythai.jpg.asset.json";
import boxeAsset from "@/assets/boxe.jpg.asset.json";
import type { Modality } from "./site-data-constants";

export const heroImage = heroAsset.url;

export const modalityDetails: {
  name: Modality;
  tagline: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
}[] = [
  {
    name: "Muay Thai",
    tagline: "A arte das oito armas",
    description:
      "Socos, chutes, joelhadas e cotoveladas. Treino completo que desenvolve força, fôlego e disciplina, do primeiro dia ao ringue.",
    points: ["Técnica de base e trabalho de aparador", "Condicionamento físico intenso", "Turmas para iniciantes e avançados"],
    image: muayThaiAsset.url,
    alt: "Atleta acertando um chute alto no aparador durante treino de Muay Thai",
  },
  {
    name: "Boxe",
    tagline: "A nobre arte",
    description:
      "Movimentação, esquiva e precisão. Aprenda os fundamentos do boxe com treinos de saco, manopla e sparring orientado.",
    points: ["Guarda, jab, direto e combinações", "Trabalho de pernas e esquivas", "Preparação física e sparring supervisionado"],
    image: boxeAsset.url,
    alt: "Boxeador com luvas pretas lançando um jab em direção à câmera",
  },
];

// Horários de exemplo — substituir pelos horários reais da academia.
export const schedule: { day: string; classes: { time: string; modality: Modality; level: string }[] }[] = [
  {
    day: "Segunda a sexta",
    classes: [
      { time: "07:00", modality: "Muay Thai", level: "Todos os níveis" },
      { time: "18:00", modality: "Boxe", level: "Iniciantes" },
      { time: "19:00", modality: "Muay Thai", level: "Todos os níveis" },
      { time: "20:00", modality: "Boxe", level: "Avançado" },
    ],
  },
  {
    day: "Sábado",
    classes: [
      { time: "09:00", modality: "Muay Thai", level: "Todos os níveis" },
      { time: "10:00", modality: "Boxe", level: "Todos os níveis" },
    ],
  },
];

// Texto de apresentação provisório — ajustar com a graduação e a história do professor.
export const team: { name: string; role: string; modalities: string; bio: string }[] = [
  {
    name: "Angelo Alves",
    role: "Professor",
    modalities: "Muay Thai · Boxe",
    bio: "À frente dos treinos da ÊXODO FIGHT HOUSE, acompanha cada aluno de perto, do primeiro dia em diante.",
  },
];
