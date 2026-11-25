export const blogPosts = [
  {
    slug: "bespoke-joinery-brief-dubai",
    title: "What to give a Dubai workshop before ordering bespoke joinery",
    description: "Prepare a bespoke joinery brief with room photos, retained finishes, appliance details and a clear plan for measurements and drawing approval.",
    publishedAt: "2026-11-25",
    image: { folder: "common", base: "in-house-facility-v2", alt: "Joiners handling a curved timber panel in the Al Quoz workshop" },
    sections: [
      {
        heading: "Start with what the room needs to do",
        paragraphs: [
          "A sketch and a few photos are enough to start a bespoke joinery conversation. The workshop needs to know what you intend to store, what stays in the room and what other work is still planned. Before anything is cut, those notes need to become a measured and approved set of drawings.",
          "For a hallway unit, show where people enter and which way the front door opens. Put a pair of boots, a school bag or the vacuum in the photo if it helps explain the storage. Once you know what goes inside, the height of a shelf or the width of a door becomes a choice you can make.",
        ],
      },
      {
        heading: "Show the wall and everything around it",
        paragraphs: [
          "Take one picture from across the room and closer photos of sockets, skirting, bulkheads and services that need to remain accessible. Mark any dimensions as approximate. Tell the workshop if plaster, tiles or flooring will change before installation, and who can confirm when the final measuring visit should take place.",
          "If the job includes an appliance, send the model number and the relevant installation information. A cabinet that fits the fridge on paper may still need room around it for ventilation, an accessible outlet and space to pull it out for service. If the appliance has yet to be chosen, say so before the opening is fixed.",
        ],
      },
      {
        heading: "Make the handoff from designer to workshop explicit",
        paragraphs: [
          "If you have a designer, send the latest drawing set and say who will approve technical details. A render can show where the timber should run. Ask for the shop drawing to show where panels meet, how far doors open and which areas remain removable. Get affected trades to check the relevant details before approving the drawing for manufacture.",
          "When reviewing samples, mark the face material, edge treatment and finish against the drawing. On a long wall, agree how the grain should run and where the panels meet. Look at the sample with the room flooring or worktop beside it before it goes back to the workshop.",
        ],
      },
      {
        heading: "Set the installation conditions early",
        paragraphs: [
          "Tell the workshop about service lift bookings, narrow corners and rooms that must remain usable. Show the delivery route as well as the room. Ask what must be finished before the installers arrive and who will protect retained floors or touch up the walls afterwards.",
          "Send the current drawing or sketch, the room photos and the approximate installation window to the workshop. Flag the information you are still waiting for, so the team can separate what it can start drawing from what needs a later site check.",
        ],
      },
    ],
  },
] as const;
