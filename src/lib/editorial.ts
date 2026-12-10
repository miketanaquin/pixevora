import type { Photo } from "./photos";

function editorialPhoto(
  id: string,
  key: string,
  alt: string,
  name: string,
  username: string,
  width: number,
  height: number,
  location?: string,
): Photo {
  return {
    id,
    width,
    height,
    alt,
    location,
    author: { name, url: `https://unsplash.com/@${username}` },
    image: `https://images.unsplash.com/photo-${key}`,
    url: `https://unsplash.com/photos/${id}`,
  };
}

export const archive = {
  lake: editorialPhoto(
    "zAjdgNXsMeg",
    "1470770841072-f978cf4d019e",
    "A cabin on the shore of a still alpine lake",
    "Luca Bravo",
    "lucabravo",
    4513,
    3009,
    "Lago di Braies, Italy",
  ),
  pines: editorialPhoto(
    "lWAOc0UuJ-A",
    "1468877294001-94aef5ebfa1e",
    "Pines below a rugged granite mountain",
    "Luca Bravo",
    "lucabravo",
    4834,
    3223,
    "San Martino in Badia, Italy",
  ),
  forest: editorialPhoto(
    "lVDnLUACI18",
    "1464039397811-476f652a343b",
    "Fog moving across forested mountain slopes",
    "Guy Bowden",
    "guybowden",
    4272,
    2856,
    "Morzine, France",
  ),
  portrait: editorialPhoto(
    "3TLl_97HNJo",
    "1534528741775-53994a69daeb",
    "Portrait of a woman in a black crew-neck shirt",
    "Aiony Haust",
    "aiony",
    3276,
    4096,
  ),
  stairs: editorialPhoto(
    "gNY6RsMIsPo",
    "1749984739767-afd0cb96c3cb",
    "Curving staircase inside a concrete building",
    "Sébastien Lavalaye",
    "pelloche",
    3932,
    3932,
  ),
  deer: editorialPhoto(
    "E2fBNP96ULg",
    "1761130198130-5aa712654b4c",
    "A deer standing among trees in a dark forest",
    "Ruby Khoesial",
    "thizisruby",
    6048,
    4024,
  ),
  coast: editorialPhoto(
    "3YRvnS0dnow",
    "1744908138260-abb45bab8df3",
    "A coastal cliff overlooking calm water",
    "Da-shika",
    "da_shika_photo",
    4000,
    6000,
  ),
  dunes: editorialPhoto(
    "GSFcOLqBK6o",
    "1706275093574-f354fa47beb7",
    "The last sunlight skimming the crest of a sand dune",
    "Bernd Dittrich",
    "hdbernd",
    5472,
    2630,
    "Sossusvlei, Namibia",
  ),
  night: editorialPhoto(
    "vv5MFsVzOZ4",
    "1707872436791-bb733b0cb289",
    "Reflected lights on a rainy city street at night",
    "Raymond Kotewicz",
    "raymondkotewicz",
    6000,
    4000,
    "Butler, United States",
  ),
};

export const journal = [
  archive.dunes,
  archive.portrait,
  archive.coast,
  archive.stairs,
  archive.night,
  archive.pines,
];
export const editorialPhotos = Object.values(archive);

type Collection = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  query: string;
  photos: Photo[];
};
export const collections: Collection[] = [
  {
    slug: "the-quiet-earth",
    title: "The Quiet Earth",
    description: "Still water, deep forests, and room to breathe.",
    intro:
      "Water holds a second sky. Pines disappear into weather. In these landscapes, the smallest change in light is enough to stop you in your tracks.",
    query: "misty mountain lake forest",
    photos: [archive.forest, archive.lake, archive.pines],
  },
  {
    slug: "concrete-poetry",
    title: "Concrete Poetry",
    description: "The unexpected softness of hard lines.",
    intro:
      "Follow the curve of a stair or the dark line beneath a roof. Architecture reveals a quieter character when we look at how a building holds light and guides a body through space.",
    query: "brutalist architecture concrete geometric",
    photos: [archive.stairs, archive.night],
  },
  {
    slug: "human-moments",
    title: "Human Moments",
    description: "A look, a gesture, a fraction of a second.",
    intro:
      "A portrait asks us to spend time with a stranger. This collection brings together the gestures and pauses that make that brief encounter feel personal.",
    query: "human moments candid portrait photography",
    photos: [archive.portrait, archive.night],
  },
  {
    slug: "into-the-wild",
    title: "Into the Wild",
    description: "Encounters at the edge of the familiar.",
    intro:
      "From a deer at the tree line to the green below a mountain, these photographs reward the patience it takes to look into the distance and see what is there.",
    query: "wildlife forest wilderness",
    photos: [archive.deer, archive.pines, archive.forest],
  },
  {
    slug: "after-hours",
    title: "After Hours",
    description: "The city as it begins to empty.",
    intro:
      "Night turns familiar streets into fields of reflection. Signs, windows, and headlights make a new map of a city we thought we knew.",
    query: "cinematic night city rain street photography",
    photos: [archive.night, archive.stairs],
  },
  {
    slug: "light-and-shadow",
    title: "Light and Shadow",
    description: "The contours that light leaves behind.",
    intro:
      "A raking light redraws a dune with a single line. A shadow gives a broad surface its depth. Look for the border where illumination ends and the subject changes shape.",
    query: "light shadow atmospheric contrast",
    photos: [archive.dunes, archive.stairs, archive.portrait],
  },
  {
    slug: "somewhere-else",
    title: "Somewhere Else",
    description: "Places you can almost hear and feel.",
    intro:
      "A photograph can make a distant place feel immediate. These images linger where land gives way to water, forest, or open desert.",
    query: "remote travel coast desert landscape",
    photos: [archive.coast, archive.lake, archive.dunes],
  },
  {
    slug: "the-art-of-stillness",
    title: "The Art of Stillness",
    description: "Quiet compositions with space to linger.",
    intro:
      "In a spare frame, every edge matters. We gathered photographs that let a horizon, a stretch of water, or a distant bank of cloud hold the whole composition.",
    query: "minimalist calm still landscape",
    photos: [archive.lake, archive.coast, archive.forest],
  },
];

type Story = {
  slug: string;
  title: string;
  intro: string;
  photos: [Photo, Photo];
  sections: { heading: string; paragraphs: string[] }[];
};

export const stories: Story[] = [
  {
    slug: "finding-beauty-in-the-ordinary",
    title: "Finding Beauty in the Ordinary",
    intro:
      "There is a kind of seeing that only begins when the route is familiar.",
    photos: [archive.lake, archive.night],
    sections: [
      {
        heading: "Walk the same way twice",
        paragraphs: [
          "Take the same walk you took yesterday. Skip the view you already know is good and stop at a place you usually pass. In the morning, the windows across the street are dull. By evening, one of them may hold a perfect rectangle of the sky. The route has stayed the same, but the arrangement of light and surfaces has shifted.",
          "A familiar route also lowers the stakes. You can leave without a photograph and return tomorrow. After a few visits, you may start to recognize a pattern: the way a patch of shade crosses the pavement, or the moment a shop goes dark while the rest of the street remains lit.",
        ],
      },
      {
        heading: "Keep one thing in the frame",
        paragraphs: [
          "The details we notice first are often competing with everything around them. Try taking a step to one side until the loudest color drops out of the frame. Then look at the edges. The little interruption you had planned to crop may make the picture feel inhabited.",
          "Look at the photographs again a day later. A frame you took in passing may have more to tell you than the one you worked hardest to compose. Save those quiet pictures together and see what they have in common. You may have been returning to the same subject without realizing it.",
        ],
      },
    ],
  },
  {
    slug: "the-language-of-light",
    title: "The Language of Light",
    intro: "A dune and a staircase tell two stories about what light can draw.",
    photos: [archive.dunes, archive.stairs],
    sections: [
      {
        heading: "Follow the edge",
        paragraphs: [
          "In the desert, a ridge you can hardly see at midday turns into a sharp line as the sun gets low. The light travels almost parallel to the sand, revealing small ridges on one side and letting the other fall dark.",
          "Try looking first at the edge of the shadow. A crisp border suggests a small or direct light source. Where the edge dissolves gradually, light has arrived from more directions. You can see the same difference indoors when a cloud passes over a skylight.",
        ],
      },
      {
        heading: "Give the dark time",
        paragraphs: [
          "Take a moment to let your eyes settle on the least illuminated part of a picture. If your first impression was a simple division between light and dark, you may discover a second composition inside the darker area.",
          "As the light fades, the scene does not necessarily become less legible. A broad wall that dominated a frame may recede and make a single lit stair or sliver of sky feel more important. Stay until you can see where your attention goes next.",
        ],
      },
    ],
  },
  {
    slug: "a-world-in-monochrome",
    title: "A World in Monochrome",
    intro:
      "When hues recede, texture and tone take over the work of drawing the eye.",
    photos: [archive.forest, archive.portrait],
    sections: [
      {
        heading: "Read the middle tones",
        paragraphs: [
          "A scene can feel monochromatic long before anyone makes a black-and-white print. In a forest under fog, the middle distance turns into a series of grays with a trace of green. The closest trees have recognizable branches. Farther away, whole hills become silhouettes.",
          "Notice how the gray between the brightest and darkest areas carries the sense of distance. Push the contrast too hard and several layers can collapse into a single shape. Keep the gradual changes and the eye can travel all the way back.",
        ],
      },
      {
        heading: "Bring the exercise indoors",
        paragraphs: [
          "A face near a window offers the same lesson on a smaller scale. Hair, skin, and a dark shirt each catch light differently. Set the image aside for a moment, then look again from farther away. What you see first will tell you something about how the tones are organized.",
          "Try viewing a color photograph next to a monochrome version. In one, a small colored surface may command attention. In the other, the brightest shape might suddenly take its place. The two pictures can pull your eye along quite different routes.",
        ],
      },
    ],
  },
  {
    slug: "between-silence-and-motion",
    title: "Between Silence and Motion",
    intro: "A photograph can hold the instant before a scene changes.",
    photos: [archive.deer, archive.coast],
    sections: [
      {
        heading: "Leave space for the next second",
        paragraphs: [
          "An animal that has stopped between trees is still poised to move. Look at the angle of its body and the direction it faces. A little room on that side of the frame lets you imagine its path.",
          "The same anticipation works in a landscape. A stretch of empty water in front of a cliff gives incoming weather somewhere to go. The quiet part of the picture can be where you sense the most movement.",
        ],
      },
      {
        heading: "Look for small changes",
        paragraphs: [
          "Stay at the edge of a scene long enough and you start to notice movements you missed on arrival. The wind changes the shape of a branch. Ripples reach the foreground and fade.",
          "For a simple exercise, photograph a fixed composition three times over ten minutes. Later, put those frames side by side. See which changes you remember noticing and which only became visible through comparison.",
        ],
      },
    ],
  },
  {
    slug: "the-poetry-of-urban-spaces",
    title: "The Poetry of Urban Spaces",
    intro:
      "A short study in the rhythms hidden in stairs, facades, and wet pavement.",
    photos: [archive.stairs, archive.night],
    sections: [
      {
        heading: "Look for the break in the pattern",
        paragraphs: [
          "Cities repeat themselves in useful ways. Steps rise at regular intervals and windows arrive in rows. Those patterns are quick to register, which is precisely what makes a break in one so conspicuous.",
          "A bend in a handrail or a window left open can hold a whole photograph. Stand where the rest of the pattern is still readable and give the interruption some space around it.",
        ],
      },
      {
        heading: "Return after closing time",
        paragraphs: [
          "As people leave, windows and street lamps become easier to pick out. On a wet street, a reflection can appear brighter than the object that made it. Look down as often as you look up.",
          "A little movement changes those reflections dramatically. Crouch near the pavement, then stand again. Watch how a band of color slides out of one composition and into another without any change in the street itself.",
        ],
      },
    ],
  },
];

export function readingTime(story: Story) {
  const words = [
    story.intro,
    ...story.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ]
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 180))} min read`;
}
