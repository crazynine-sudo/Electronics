import type { Laboratory } from "./types";

export const labs = [
  {
    id: "01",
    slug: "oscillators",
    text: "lab1",
    art: "art/lab-1.png",
    experiments: [
      {
        id: "01.1",
        text: "exp1_1",
        stage: 6,
      },
      {
        id: "01.2",
        text: "exp1_2",
        stage: 6,
      },
      {
        id: "01.3",
        text: "exp1_3",
        stage: 6,
      },
    ],
  },
  {
    id: "02",
    slug: "measurements",
    text: "lab2",
    art: "art/lab-2.png",
    experiments: [
      {
        id: "02.1",
        text: "exp2_1",
        stage: 5,
      },
      {
        id: "02.2",
        text: "exp2_2",
        stage: 5,
      },
      {
        id: "02.3",
        text: "exp2_3",
        stage: 5,
      },
      {
        id: "02.4",
        text: "exp2_4",
        stage: 5,
      },
      {
        id: "02.5",
        text: "exp2_5",
        stage: 5,
      },
      {
        id: "02.6",
        text: "exp2_6",
        stage: 5,
      },
    ],
  },
  {
    id: "03",
    slug: "nanoelectronics",
    text: "lab3",
    art: "art/lab-3.png",
    experiments: [
      {
        id: "03.1",
        text: "exp3_1",
        stage: 9,
      },
      {
        id: "03.2",
        text: "exp3_2",
        stage: 9,
      },
      {
        id: "03.3",
        text: "exp3_3",
        stage: 9,
      },
      {
        id: "03.4",
        text: "exp3_4",
        stage: 9,
      },
    ],
  },
  {
    id: "04",
    slug: "integrated-circuits",
    text: "lab4",
    art: "art/lab-4.png",
    experiments: [
      {
        id: "04.1",
        text: "exp4_1",
        stage: 8,
      },
      {
        id: "04.2",
        text: "exp4_2",
        stage: 8,
      },
      {
        id: "04.3",
        text: "exp4_3",
        stage: 8,
      },
      {
        id: "04.4",
        text: "exp4_4",
        stage: 8,
      },
      {
        id: "04.5",
        text: "exp4_5",
        stage: 8,
      },
    ],
  },
  {
    id: "05",
    slug: "transistor-switching",
    text: "lab5",
    art: "art/lab-5.png",
    experiments: [
      {
        id: "05.1",
        text: "exp5_1",
        stage: 7,
      },
      {
        id: "05.2",
        text: "exp5_2",
        stage: 7,
      },
      {
        id: "05.3",
        text: "exp5_3",
        stage: 7,
      },
      {
        id: "05.4",
        text: "exp5_4",
        stage: 7,
      },
      {
        id: "05.5",
        text: "exp5_5",
        stage: 9,
      },
    ],
  },
] satisfies Laboratory[];
