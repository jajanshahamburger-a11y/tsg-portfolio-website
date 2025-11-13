// app/lib/content/attic.ts
// Useful Unicode glyphs: ☃︎⚒︎⋆♊︎♋︎♌︎♍︎♎︎♏︎♐︎♑︎♒︎♓︎☀︎☁︎☂︎☄︎☎︎☏︎☐︎☑︎☒︎☓︎☔︎☕︎☖︎
// ☗︎☘︎☙︎☚︎☛︎☜︎☝︎☞︎☟︎☠︎☡︎☢︎☣︎☤︎☥︎☦︎☧︎☨︎☩︎☪︎☫︎☬︎☭︎☮︎☯︎☰︎☱︎☲︎☳︎☴︎☵︎☶︎☷︎☸︎☹︎☺︎☻︎☼︎☽︎☾︎☿︎♀︎♁︎♂︎♃︎♄︎♅︎♆︎♇︎
// ♈︎♉︎♊︎♋︎♌︎♍︎♎︎♏︎♐︎♑︎♒︎♓︎♔︎♕︎♖︎♗︎♘︎♙︎♚︎♛︎♜︎♝︎♞︎♟︎♠︎♡︎♢︎♣︎♤︎♥︎♦︎♧︎♨︎♩︎♪︎♫︎♬︎♭︎♮︎♯︎♰︎♱︎♲︎♳︎♴︎♵︎♶︎♷︎♸︎♹︎♺︎
// ♻︎♼︎♽︎♾︎♿︎⚀︎⚁︎⚂︎⚃︎⚄︎⚅︎⚆︎⚇︎⚈︎⚉︎⚊︎⚋︎⚌︎⚍︎⚎︎⚏︎⚐︎⚑︎⚒︎⚓︎⚔︎⚕︎⚖︎⚗︎⚘︎⚙︎⚚︎⚛︎⚜︎⚝︎⚞︎⚟︎⚠︎⚡︎⚢︎⚣︎⚤︎⚥︎⚦︎⚧︎⚨︎⚩︎⚪︎⚫︎⚬︎⚭︎
// ⚮︎⚯︎⚰︎⚱︎⚲︎⚳︎⚴︎⚵︎⚶︎⚷︎⚸︎⚹︎⚺︎⚻︎⚼︎⚽︎⚾︎⚿︎⛀︎⛁︎⛂︎⛃︎⛅︎⛆︎⛇︎⛈︎⛉︎⛊︎⛋︎⛌︎⛍︎⛎︎⛏︎⛐︎⛑︎⛒︎⛓︎⛔︎⛕︎⛖︎⛗︎⛘︎⛙︎⛚︎⛛︎⛜︎⛝︎⛞︎⛟︎⛠︎⛡︎
// ⛢︎⛣︎⛤︎⛥︎⛦︎⛧︎⛨︎⛩︎⛪︎⛫︎⛬︎⛭︎⛮︎⛯︎⛰︎⛱︎⛲︎⛳︎⛴︎⛵︎⛶︎⛷︎⛸︎⛹︎⛺︎⛻︎⛼︎⛽︎⛾︎⛿︎⬛︎⬜︎⬝︎⬞︎⬟︎⬠︎⬡︎⬢︎⬣︎⬤︎⬥︎⬦︎⬧︎⬨︎⬩︎⬪︎⬫︎⬬︎⬭︎⬮︎
// ⬯︎⬰︎⬱︎⬲︎⬳︎⬴︎⬵︎⬶︎⬷︎⬸︎⬹︎⬺︎⬻︎⬼︎⬽︎⬾︎⬿︎⭀︎⭁︎⭂︎⭃︎⭄︎⭅︎⭆︎⭇︎⭈︎⭉︎⭊︎⭋︎⭌︎⭍︎⭎︎⭏︎⭐︎

import type { Book } from "../definitions";

export const books: Book[] = [
  {
    name: "Guide to Trees + Guide to Fossils",
    author: "Yto Barrada",
    date: 2017,
    glyph: "⚒︎",
  },
  {
    name: "Petrified Media (Edition)",
    author: "Stephen Conford",
    glyph: "⋆",
  },
  {
    name: "Mining Photography: The Ecological Footprint of Image Production",
    author: "Sven Schumacher et al.",
    date: 2022,
    glyph: "☃︎",
  },
  {
    name: "A Field Guide to Getting Lost",
    author: "Rebecca Solnit",
    date: 2006,
    glyph: "♊︎",
  },
  {
    name: "Infinite City: A San Francisco Atlas",
    author: "Rebecca Solnit",
    date: 2010,
    glyph: "♋︎",
  },
  {
    name: "Silencing the Past: Power and the Production of History",
    author: "Michel-Rolph Trouillot",
    date: 2015,
    glyph: "♌︎",
  },
  {
    name: "The Order of Time",
    author: "Carlo Rovelli",
    date: 2018,
    glyph: "♡︎",
  },
  {
    name: "Downcast Eyes",
    author: "Martin Jay",
    date: 1993,
    glyph: "♨︎",
  },
  {
    name: "Imagined Communities",
    author: "Benedict Anderson",
    date: 1983,
    glyph: "⚥︎",
  },
  {
    name: "The Practice of Everyday Life",
    author: "Michel de Certeau",
    date: 1980,
    glyph: "⛅︎",
  },
  {
    name: "A Vocabulary of Urban Mass Housing",
    author: "Lawrence Nield",
    date: 2006,
    glyph: "⛈︎",
  },
  {
    name: "Suspensions of Perception",
    author: "Jonathan Crary",
    date: 1999,
    glyph: "⛤︎",
  },
  {
    name: "Non-Places: Introduction to an Anthropology of Supermodernity",
    author: "Marc Augé",
    date: 1995,
    glyph: "⛲︎",
  },
  {
    name: "On Longing: Narratives of the Miniature, the Gigantic, the Souvenir, the Collection",
    author: "Susan Stewart",
    date: 1984,
    glyph: "⛳︎",
  },
  {
    name: "Ways of Seeing",
    author: "John Berger",
    date: 1972,
    glyph: "⛪︎",
  },
  {
    name: "The Shape of a Pocket",
    author: "John Berger",
    date: 2001,
    glyph: "⛵︎",
  },
  {
    name: "Invisible Cities",
    author: "Italo Calvino",
    date: 1972,
    glyph: "⛫︎",
  },
  {
    name: "Camera Lucida",
    author: "Roland Barthes",
    date: 1980,
    glyph: "⛵︎",
  },
  {
    name: "Volatile Places",
    author: "Delphine Bedel",
    date: 2021,
    glyph: "⛰︎",
  },
  {
    name: "The Mushroom at the End of the World",
    author: "Anna Tsing",
    date: 2015,
    glyph: "⛿︎",
  },
  {
    name: "Writing Machines",
    author: "N. Katherine Hayles",
    date: 2002,
    glyph: "⛾︎",
  },
  {
    name: "The Carrier Bag Theory of Fiction",
    author: "Ursula K. Le Guin",
    date: 1986,
    glyph: "⛵︎",
  },
  {
    name: "Dreams of Presence",
    author: "Sarah Kember",
    glyph: "⛱︎",
  },
  {
    name: "The Poetics of Space",
    author: "Gaston Bachelard",
    date: 1958,
    glyph: "⛲︎",
  },
  {
    name: "Logistics: The Business of Buying and Selling",
    author: "Graydon Carter",
    date: 2018,
    glyph: "⛳︎",
  },
  {
    name: "Atlas of Remote Islands",
    author: "Judith Schalansky",
    date: 2009,
    glyph: "⛵︎",
  },
];


