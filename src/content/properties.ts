export type RoomPhoto = { src: string; label: string; alt: string; pos?: string };

export type Property = {
  id: string;
  town: "Norwich" | "Watton";
  title: string;
  facts: string[];
  /** Add photo file names (in /public/images) when confirmed. Empty shows "Photos to follow". */
  photos: string[];
  /** Photos of the rooms inside, shown in a gallery on the accommodation page. */
  rooms: RoomPhoto[];
  /** Stand-in picture shown, labelled "Illustrative image", until real photos are added. */
  illustrative?: string;
  status: "Enquiries welcome" | "Under discussion" | "Not currently available";
  features: string[];
  /** ISO date of the last confirmed update, shown on the card. */
  updated?: string;
  placeholder: string;
};

/**
 * Accommodation listings. The current site marks these details as a draft needing
 * Helpers Avenue’s sign-off and adviser confirmation of the housing model.
 */
export const properties: Property[] = [
  {
    id: "watton-bungalow",
    town: "Watton",
    title: "Two-bedroom bungalow",
    facts: ["2 bedrooms", "Bungalow", "Watton, Norfolk"],
    photos: ["home-watton-front"],
    rooms: [
      { src: "watton-lounge", label: "Lounge", alt: "A spacious lounge with a large grey corner sofa, a patterned rug, a wall-mounted TV and wooden flooring" },
      { src: "watton-kitchen", label: "Kitchen", alt: "A white kitchen with wooden worktops, a built-in oven and microwave, and a door out to the garden" },
      { src: "watton-bedroom-double", label: "Bedroom", alt: "A bedroom with a double bed, a bedside table, a chest of drawers and a large wardrobe by a wide window" },
      { src: "watton-bedroom-single", label: "Bedroom", alt: "A bedroom with a single bed, a bedside table, a full-length mirror and open shelving" },
      { src: "watton-bedroom-green", label: "Bedroom", alt: "A bedroom with a single bed, green bedding, a striped cushion and a blue noticeboard on the wall", pos: "30% 50%" },
      { src: "watton-bathroom", label: "Bathroom", alt: "A bathroom with marble-effect walls, a bath, a basin with a cupboard and a toilet", pos: "50% 60%" },
      { src: "watton-lounge-wide", label: "Lounge, wide view", alt: "A wide view of the lounge showing the corner sofa, TV, shelving, a floor lamp and the window" },
    ],
    status: "Enquiries welcome",
    features: [],
    placeholder: "illustration-lounge",
  },
  {
    id: "norwich-five-bed",
    town: "Norwich",
    title: "Five-bedroom property",
    facts: ["5 bedrooms", "Norwich, Norfolk"],
    photos: ["home-norwich-front"],
    rooms: [
      { src: "norwich-lounge-dining", label: "Lounge and dining", alt: "A bright lounge with a grey sofa and glass shelves, and a round dining table with yellow flowers by the window", pos: "50% 60%" },
      { src: "norwich-kitchen", label: "Kitchen", alt: "A modern white kitchen with black worktops, an oven, a sink under the window and a colourful runner on the floor" },
      { src: "inside-bedroom", label: "Bedroom", alt: "A bright single bedroom with a wardrobe, a chest of drawers and a turquoise armchair by the window", pos: "15% 50%" },
      { src: "norwich-sitting-room", label: "Sitting room", alt: "A sitting room with a grey sofa, an orange leather sofa, two plants and a colourful rug", pos: "50% 55%" },
      { src: "norwich-bathroom", label: "Accessible bathroom", alt: "A bathroom with grey marble walls, a walk-in bath with a side door, a separate shower and a heated towel rail", pos: "50% 60%" },
      { src: "inside-lounge", label: "Living area", alt: "A living area with a grey sofa, wooden floor and glass doors out to the garden", pos: "50% 60%" },
      { src: "norwich-sun-room", label: "Sun room", alt: "A quiet sun room with a cream leather armchair, a sheepskin throw and an orchid by the glass doors", pos: "50% 60%" },
    ],
    status: "Enquiries welcome",
    features: [],
    placeholder: "illustration-bedroom",
  },
];
