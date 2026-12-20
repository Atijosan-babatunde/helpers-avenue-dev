export type RoomPhoto = { src: string; label: string; alt: string; pos?: string };

export type Property = {
  id: string;
  /** The property's own page: /accommodation/{slug}/ */
  slug: string;
  name: string;
  town: "Norwich" | "Watton";
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** The description from the owner's implementation pack, section 15. */
  description: string[];
  /** Potential occupancy, subject to assessment. */
  occupancy: string;
  facts: string[];
  /** Add photo file names (in /public/images) when confirmed. Empty shows "Photos to follow". */
  photos: string[];
  /** Photos of the rooms inside, shown in a gallery on the accommodation page. */
  rooms: RoomPhoto[];
  /** Stand-in picture shown, labelled "Illustrative image", until real photos are added. */
  illustrative?: string;
  status: "Enquiries welcome" | "Under discussion" | "Not currently available";
  /** Room features confirmed by management. Accessibility features are only listed once verified. */
  features: string[];
  /** ISO date availability was last reviewed, shown on the card and the property page. */
  updated: string;
  placeholder: string;
};

/**
 * Accommodation listings. Photographs are genuine and confirmed by management: never replace them with
 * stock or generated images. No precise address is shown without management approval.
 */
export const properties: Property[] = [
  {
    id: "watton-bungalow",
    slug: "watton",
    name: "Watton",
    town: "Watton",
    title: "Two-bedroom bungalow",
    metaTitle: "Supported Living Accommodation Watton",
    metaDescription:
      "A two-bedroom bungalow in Watton, Norfolk, with a lounge, fitted kitchen, bathroom, private garden and a separate workshop and activity room. Suitability subject to assessment.",
    description: [
      "A welcoming two-bedroom bungalow in Watton, Norfolk, offering a comfortable lounge, fitted kitchen, bathroom, private garden and a separate workshop and activity room.",
      "The property provides opportunities to explore individually designed living arrangements, with space for personal routines, hobbies and meaningful activities. It may be considered for single occupancy or appropriately assessed and matched individuals, subject to housing arrangements, compatibility and suitability.",
      "Enquiries welcome. Contact us to discuss current availability and whether the property may meet the individual’s needs.",
    ],
    occupancy: "Potential single occupancy or appropriately matched individuals, subject to assessment",
    facts: ["2 bedrooms", "Bungalow", "Private garden", "Workshop and activity room"],
    photos: ["home-watton-front"],
    rooms: [
      { src: "watton-lounge", label: "Lounge", alt: "A spacious lounge with a large grey corner sofa, a patterned rug, a wall-mounted TV and wooden flooring" },
      { src: "watton-kitchen", label: "Kitchen", alt: "A white kitchen with wooden worktops, a built-in oven and microwave, and a door out to the garden" },
      { src: "watton-bedroom-double", label: "Bedroom one", alt: "Bedroom one, with a bed, a bedside table, a chest of drawers and a large wardrobe by a wide window" },
      { src: "watton-bedroom-single", label: "Bedroom one, another view", alt: "Another view of bedroom one, showing the bed, a full-length mirror and open shelving" },
      { src: "watton-bedroom-green", label: "Bedroom two", alt: "Bedroom two, with a single bed, green bedding, a striped cushion and a blue noticeboard on the wall", pos: "30% 50%" },
      { src: "watton-bathroom", label: "Bathroom", alt: "A bathroom with marble-effect walls, a bath, a basin with a cupboard and a toilet", pos: "50% 60%" },
      { src: "watton-lounge-wide", label: "Lounge, wide view", alt: "A wide view of the lounge showing the corner sofa, TV, shelving, a floor lamp and the window" },
    ],
    status: "Enquiries welcome",
    features: ["Comfortable lounge", "Fitted kitchen", "Bathroom", "Private garden", "Separate workshop and activity room"],
    updated: "2026-12-18",
    placeholder: "illustration-lounge",
  },
  {
    id: "norwich-five-bed",
    slug: "borrowdale",
    name: "Borrowdale, Norwich",
    town: "Norwich",
    title: "Five-bedroom bungalow",
    metaTitle: "Supported Living Accommodation Norwich",
    metaDescription:
      "A spacious five-bedroom bungalow in Norwich for individually tailored supported living arrangements, considered through suitability, compatibility and the individual’s preferences.",
    description: [
      "A spacious five-bedroom bungalow in Norwich, offering flexibility to explore individually tailored supported living arrangements.",
      "The homely environment provides opportunities for personal space, everyday routines and meaningful shared experiences, where appropriate. The proposed model considers suitability, compatibility and the individual’s preferences rather than assuming that all bedrooms will be occupied.",
      "Enquiries welcome. We are happy to discuss the property, housing options and separately agreed support requirements.",
    ],
    occupancy: "Potential small-group arrangement, subject to compatibility and assessment",
    facts: ["5 bedrooms", "Bungalow", "Sun room"],
    photos: ["home-norwich-front"],
    rooms: [
      { src: "norwich-lounge-dining", label: "Lounge and dining", alt: "A bright lounge with a grey sofa and glass shelves, and a round dining table with yellow flowers by the window", pos: "50% 60%" },
      { src: "norwich-kitchen", label: "Kitchen", alt: "A modern white kitchen with black worktops, an oven, a sink under the window and a colourful runner on the floor" },
      { src: "inside-bedroom", label: "Bedroom", alt: "A bright single bedroom with a wardrobe, a chest of drawers and a turquoise armchair by the window", pos: "15% 50%" },
      { src: "norwich-sitting-room", label: "Sitting room", alt: "A sitting room with a grey sofa, an orange leather sofa, two plants and a colourful rug", pos: "50% 55%" },
      { src: "norwich-bathroom", label: "Bathroom", alt: "A bathroom with grey marble walls, a walk-in bath with a side door, a separate shower and a heated towel rail", pos: "50% 60%" },
      { src: "inside-lounge", label: "Living area", alt: "A living area with a grey sofa, wooden floor and glass doors out to the garden", pos: "50% 60%" },
      { src: "norwich-sun-room", label: "Sun room", alt: "A quiet sun room with a cream leather armchair, a sheepskin throw and an orchid by the glass doors", pos: "50% 60%" },
    ],
    status: "Enquiries welcome",
    features: ["Lounge and dining area", "Kitchen", "Sitting room", "Bathroom with a walk-in bath and separate shower", "Sun room"],
    updated: "2026-12-18",
    placeholder: "illustration-bedroom",
  },
];

export const getProperty = (slug: string) => properties.find((p) => p.slug === slug);
