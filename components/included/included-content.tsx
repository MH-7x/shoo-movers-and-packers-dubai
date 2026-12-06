/** Copy for the "What is included" section. Keep the text exactly as supplied. */
export const includedHeading =
  "What Is Included in Our Moving and Packing Service?";

export const includedIntro =
  "A well-planned move starts before anything is loaded onto the truck. Depending on the service you book, SHOO Movers and Packers can handle the main stages of your relocation from packing and furniture preparation through transportation, reassembly and final setup.";

export const includedSteps = [
  {
    id: "professional-packing",
    title: "Professional Packing",
    body: "Different belongings need different levels of protection. Our team uses moving boxes, suitable packing materials, protective padding and clear labelling to prepare household or office items for transport. Items that need extra protection are packed with added care to reduce movement and handling risks during loading and transportation.",
  },
  {
    id: "furniture-dismantling",
    title: "Furniture Dismantling and Protection",
    body: "Large furniture such as beds, wardrobes and sofas can be dismantled where necessary before the move. Each piece is padded and protected for transport, then reassembled at the destination when reassembly is included in the booked service.",
  },
  {
    id: "loading-transportation",
    title: "Loading and Transportation",
    body: "Packed boxes and protected furniture are organized and loaded into covered moving trucks under supervision. Items are secured for transportation and moved from the pickup property to the new location according to the agreed moving plan.",
  },
  {
    id: "unloading-reassembly",
    title: "Unloading and Furniture Reassembly",
    body: "At the destination, our movers unload your belongings, reassemble furniture that was dismantled for transport and place larger items in the rooms you choose.",
  },
  {
    id: "unpacking-setup",
    title: "Optional Unpacking and Final Setup",
    body: "Unpacking is available on request. The team can open packed boxes, help place the main items and remove used packing materials after the move, leaving less setup for you to handle once your belongings arrive.",
  },
];

export const stepNumber = (i: number) => String(i + 1).padStart(2, "0");
