// app/lib/data.ts
import { Room } from "./definitions";

export const navigationData: Room[] = [
  {
    id: 2,
    name: "PROJECTS",
    elements: [
      {
        title: "Say it Back to Me",
        href: "/projects/say-it-back-to-me",
        year: 2016,
      },
      {
        title: "Black Power Station",
        href: "/projects/black-power-station",
        year: 2018,
      },
      {
        title: "Neither One Nor In Between",
        href: "/projects/neither-one-nor-in-between",
        year: 2018,
      },
      {
        title: "Salt Water Sweet Water",
        href: "/projects/salt-water-sweet-water",
        year: 2019,
      },
      {
        title: "Chronotopophobias",
        href: "/projects/chronotopophobias",
        year: 2021,
      },
      {
        title: "UnVessel",
        href: "/projects/unvessel",
        year: 2021,
      },
      {
        title: "Dark and Perfect Memory",
        href: "/projects/dark-and-perfect-memory",
        year: 2022,
      },
      {
        title: "Magic Mountains Magic Cities",
        href: "/projects/magic-mountains-magic-cities",
        year: 2023,
      },
    ],
  },
  {
    id: 3,
    name: "MUSINGS",
    elements: [
      {
        title: "Change is a Place: Black Landscapes",
        href: "/musings/change-is-a-place-black-landscapes",
        type: "ESSAY",
      },
      {
        title: "Chronotopophobias",
        href: "/musings/chronotopophobias",
        type: "ESSAY",
      },
      {
        title: "Landscrapes",
        href: "/musings/landscrapes",
        type: "ESSAY",
      },
      {
        title: "There's Something In the Water",
        href: "/musings/theres-something-in-the-water",
        type: "ESSAY",
      },
    ],
  },
  {
    id: 4,
    name: "ABOUT",
    elements: [],
  },
  {
    id: 5,
    name: "TEACHING",
    elements: [],
  },
  {
    id: 6,
    name: "CONTACT",
    elements: [],
  },
];
