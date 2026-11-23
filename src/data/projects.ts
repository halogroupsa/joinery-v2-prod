import photoManifest from "@/data/project-photos.json";

export type ProjectPhoto = {
  path: string;
  sizes: number[];
  width: number;
  height: number;
  alt: string;
};

export type PhotoNote = {
  title: string;
  text: string;
};

export const PORTFOLIO_PATH = "/portfolio";
export const IN_HOUSE_PATH = `${PORTFOLIO_PATH}/in-house`;
export const PHOTO_GALLERY_ID = "photo-gallery";

export const PROJECT_COLLECTIONS = {
  "the-valley": {
    name: "The Valley",
    description: "Follow a warm timber tone from the kitchen cabinets to the television wall and on to the entry of a home in The Valley.",
  },
  "emirates-living": {
    name: "Emirates Living",
    description: "Two villas at different points in the work. In Emirates Hills, light and dark framing give a model car collection its own display. In The Springs, the team is still fitting drawers and working at the doorways.",
  },
  "jumeirah-lakes-towers": {
    name: "Jumeirah Lakes Towers",
    description: "See how dark fluting, textured wall panels and narrow lines of warm light come together in the reception at Almas Tower.",
  },
  "selected-interiors": {
    name: "Selected interiors",
    description: "A window recess becomes a seat with storage. A walk-through becomes a dressing room. These two interiors show what fitted joinery can do with the space a room already has.",
  },
} as const;

export type CollectionSlug = keyof typeof PROJECT_COLLECTIONS;

export const COMMUNITY_SLUGS = ["the-valley", "emirates-living", "jumeirah-lakes-towers"] as const;

type ProjectDetails = {
  name: string;
  headline: string;
  location?: string;
  kind: string;
  stage: string;
  scope: string;
  intro: string;
  coverCaption: string;
  heroPosition?: string;
  story: { title: string; text: string };
  notes: Record<string, PhotoNote>;
  planning: string;
  services: { slug: string; name: string }[];
};

type PhotoGroup = keyof typeof photoManifest;
type CaseGroup = Exclude<PhotoGroup, `in-house/${string}`>;
export type JoineryProject = ProjectDetails & {
  collection: CollectionSlug;
  slug: string;
  photos: ProjectPhoto[];
};

const details: Record<CaseGroup, ProjectDetails> = {
  "the-valley/kitchen-and-media-wall": {
    name: "Kitchen and media wall",
    headline: "A kitchen, media wall and entry in the same timber tones",
    location: "The Valley",
    kind: "Villa joinery",
    stage: "Installed room views and details",
    scope: "Kitchen cabinetry and island, media wall, entry storage",
    intro: "A pale island sits at the centre of this kitchen in The Valley. The warmer timber tone along the walls carries through to the television recess and entry, tying together three areas you can see from the living space.",
    coverCaption: "The island in the foreground and the taller, darker cabinetry around the edge of the kitchen.",
    story: {
      title: "The island leaves the tall storage at the edges",
      text: "The tall units sit against the side wall, leaving the island low and open to the rest of the room. The return along the back puts the worktop below a continuous run of wall cupboards. You can see the contrast most clearly from the living side, where the pale island fronts sit against the darker joinery behind.",
    },
    notes: {
      "illuminated-media-wall": {
        title: "Light tucked into the television recess",
        text: "The light runs along the top of the timber-toned recess. From this angle you can see how it lights the back panel while the pale cupboards above recede into the wall.",
      },
      "media-wall-front": {
        title: "Three kinds of storage on one wall",
        text: "The straight view shows the tall display column at one side, closed cupboards overhead and low storage beneath the television. The cabinet lines frame the screen without crowding it.",
      },
      "entry-storage": {
        title: "A tall mirror breaks up the entry joinery",
        text: "The glass divides the solid timber-toned surfaces and picks up a sightline back into the kitchen. Repeating the tone makes the entry feel connected to the larger room.",
      },
    },
    planning: "Bring a plan that shows the kitchen and living room together. Mark the appliance sizes, how you want to use the island and what the media wall needs to hold. A photo from the entry helps us see which cabinet finishes will be visible together.",
    services: [{ slug: "kitchens", name: "Kitchens" }, { slug: "tv-units", name: "TV units" }],
  },
  "emirates-living/illuminated-display-cabinets": {
    name: "Illuminated display cabinets",
    headline: "Floor-to-ceiling displays for a model car collection",
    location: "Emirates Hills",
    kind: "Villa display joinery",
    stage: "Workshop lighting check and installed views",
    scope: "Paired display bays and wraparound illuminated shelving",
    intro: "At an Emirates Hills villa, paired cabinets frame the artwork on one wall and a second run of display shelving turns an inside corner. The workshop photograph shows the shelving lit up before it was filled with model cars.",
    coverCaption: "The installed display bays at Emirates Hills, viewed across the room.",
    story: {
      title: "The display changes as you move around the room",
      text: "Seen straight on, the two bays read as a pair. Move to the side and the depth of the shelves becomes clearer. At the corner display, the shelf lines carry around the turn, letting a visitor follow the collection across both walls.",
    },
    notes: {
      "corner-display-shelving": {
        title: "Shelf lines that turn the corner",
        text: "The two runs meet at the same shelf heights. The lit bays carry the eye across the join while the dark upright gives the corner a distinct edge.",
      },
      "display-shelf-detail": {
        title: "Dark uprights between the lit bays",
        text: "Up close, the vertical framing gives each group of cars its own space. Light behind the shelves helps the small silhouettes read from across the room.",
      },
      "workshop-lighting-check": {
        title: "A full-height lighting check in the workshop",
        text: "With the shelves empty, you can see how the light reads across the whole assembly and where the darker framing interrupts it.",
      },
    },
    planning: "Bring the dimensions of the largest objects you want to display and a photo of the wall. We can review shelf spacing, the effect of the lighting from across the room and where power can reach the cabinetry.",
    services: [{ slug: "residential-furniture", name: "Residential furniture" }],
  },
  "emirates-living/wardrobe-and-door-installation": {
    name: "Wardrobe and door installation",
    headline: "Fitting a built-in wardrobe and doorways in The Springs",
    location: "The Springs",
    kind: "Villa joinery installation",
    stage: "On-site installation in progress",
    scope: "Fitted wardrobe drawers and internal doorways",
    intro: "The wardrobe doors are open, a wide drawer is pulled out and the door faces still have their protective covering. These are the moments when you can see how fitted joinery meets the room around it.",
    coverCaption: "A Halo installer working inside the extended drawer in The Springs.",
    story: {
      title: "What you can see before the fronts close",
      text: "With the wardrobe open, you can see the depth of the cabinet and how the lower drawers sit beneath the shelving. The doorway photos follow the same visit, with the team still checking the edges and working around the protected doors.",
    },
    notes: {
      "open-wardrobe-installation": {
        title: "The lower drawers inside the full-height cabinet",
        text: "The wider angle puts the drawer work in context. The doors swing away and the installer can reach the lower section while the shelving remains visible above.",
      },
      "door-frame-check": {
        title: "Where the door frame meets the opening",
        text: "The installer works along the vertical edge of the doorway. This view shows the narrow transition between the frame and the adjoining wall.",
      },
      "doorway-preparation": {
        title: "The door faces are still protected",
        text: "The coverings are visible while the team works close to the doorway. This photo captures the fit-out in progress before the doors are ready for daily use.",
      },
    },
    planning: "Send photos of the openings and wardrobe recesses with any drawings you have. Include the floor finish and any work that still needs to happen around the frames so we can discuss the order of installation.",
    services: [{ slug: "wardrobes", name: "Wardrobes" }, { slug: "doors", name: "Custom doors" }],
  },
  "jumeirah-lakes-towers/almas-tower-reception-joinery": {
    name: "Almas Tower reception joinery",
    headline: "A backlit curve among the fluted walls at Almas Tower",
    location: "Jumeirah Lakes Towers",
    kind: "Commercial reception joinery",
    stage: "Installed reception details",
    scope: "Fluted panelling, illuminated wall details and gold-toned framing",
    intro: "A rounded panel catches the eye in the Almas Tower reception. Look past it and the adjoining wall has a quieter rhythm of textured panels, fine illuminated edges and gold-toned framing around the glazing.",
    coverCaption: "The curved reception feature set into dark vertical fluting.",
    heroPosition: "50% 78%",
    story: {
      title: "One curve against a series of straight lines",
      text: "The narrow halo of light makes the rounded outline clear even where the wall is dark. A step to the side reveals a different treatment, with warm light following the tall edges of the textured wall panels. The two details use the same contrast between light and shadow at different scales.",
    },
    notes: {
      "illuminated-wall-panels": {
        title: "Warm light along the panel joints",
        text: "Viewed at an angle, the illuminated edges show the depth between the textured faces. The repetition reads differently from the single, softly lit curve.",
      },
      "framed-glazed-panel": {
        title: "A fine grid across the glazing",
        text: "The gold-toned frame divides a tall glazed panel into smaller fields. Its straight, closely spaced divisions set off the curved form at the reception.",
      },
      "metal-trim-detail": {
        title: "How the trim reads against pale panels",
        text: "At close range, the slim framing outlines each pale surface. The colour of the trim is more apparent here than in the wider reception view.",
      },
    },
    planning: "Share a photo or elevation that shows the reception from the entrance as well as up close. Those two views help us discuss the scale of the fluting, where the light should sit and how the panels meet adjacent finishes.",
    services: [{ slug: "wall-panels", name: "Wall panels" }, { slug: "feature-walls", name: "Feature walls" }],
  },
  "selected-interiors/illuminated-dressing-room": {
    name: "Illuminated dressing room",
    headline: "A walk-through dressing room with lit shelves and glazed cabinets",
    kind: "Residential joinery",
    stage: "Installed storage and cabinet details",
    scope: "Walk-in dressing room, fitted wardrobe and floating media cabinet",
    intro: "Two lines of fitted storage shape a narrow dressing room. Open hanging bays and wide drawers make up most of the run, with black-framed display doors and warm shelf lighting at the far end.",
    coverCaption: "The long view through the dressing room, with lit storage along both sides.",
    story: {
      title: "A long view with a clear end point",
      text: "The pale drawer fronts and open bays keep the sides of the walk-through visually quiet. The darker glazed frames are grouped toward the end, where they give the eye a place to stop. The shelf lighting shows the depth of the open bays and repeats across both sides of the room.",
    },
    notes: {
      "glazed-wardrobe-display": {
        title: "Dark frames give the display a clear outline",
        text: "The glazed doors stand out against the pale open shelves. From this angle you can see how the light continues behind the frames and along the next bay.",
      },
      "wardrobe-drawer-run": {
        title: "Wide drawers run below the hanging space",
        text: "A long bank of drawer fronts uses the lower half of the wall for items that fold away. The open rail above takes advantage of the same cabinet depth.",
      },
      "full-height-wardrobe": {
        title: "A quieter look for closed storage",
        text: "The separate fitted wardrobe uses tall pale doors and long dark handles. With the doors shut, the handles and the fine joints between fronts are the most visible details.",
      },
    },
    planning: "List what you want to hang, fold or display, and measure the clear walkway. Bring a photo from the doorway so we can see which bays you want to leave open and which you’d rather close off.",
    services: [{ slug: "wardrobes", name: "Wardrobes" }, { slug: "tv-units", name: "TV units" }],
  },
  "selected-interiors/window-seat-and-fitted-storage": {
    name: "Window seat and fitted storage",
    headline: "A seat below the window, with storage on all sides",
    kind: "Residential joinery",
    stage: "Installed seating, shelving and wardrobe details",
    scope: "Window seat with drawers, lit shelving, fitted wardrobes",
    intro: "The recess below the window becomes a seat, with low drawers beneath it and a higher stack at one end. Elsewhere in the interior, illuminated shelves and tall wardrobes make use of the available wall height.",
    coverCaption: "The fitted seat follows the width of the window between two illuminated shelf columns.",
    story: {
      title: "The cabinet changes height where the seat ends",
      text: "The lower run leaves the window clear and makes room to sit. At the right, the storage steps up to make room for more drawers below the open shelves. Lighting at the base picks out the line where the cabinet meets the floor.",
    },
    notes: {
      "window-seat-side-view": {
        title: "Light below the seat and along the shelving",
        text: "The side view makes the strip of light at the floor easier to see. The shelf column picks up the same warm tone vertically beside the window.",
      },
      "wraparound-dressing-shelves": {
        title: "Open shelves that continue around a corner",
        text: "The dressing-area shelves carry across the inside corner at matching heights. Lighting along each bay helps the shelving read as one continuous run.",
      },
      "pull-out-storage": {
        title: "Pull-out trays inside the wardrobe",
        text: "The trays bring low storage forward from the back of the cabinet. Seen open, they show a detail that’s easy to miss when the wardrobe doors are closed.",
      },
    },
    planning: "Measure the window recess, including the sill height and any floor or wall outlets. Note whether the seat needs a cushion and what you want to store below it. Those details affect where the cabinet can step up and where the drawers open.",
    services: [{ slug: "wardrobes", name: "Wardrobes" }, { slug: "residential-furniture", name: "Residential furniture" }],
  },
};

export const PROJECTS: JoineryProject[] = (Object.keys(details) as CaseGroup[]).map((group) => {
  const [collection, slug] = group.split("/") as [CollectionSlug, string];
  return { ...details[group], collection, slug, photos: photoManifest[group] };
});

const [
  workshopFloor,
  shopDrawings,
  curvedPanel,
  litPanel,
  edgeSanding,
  applianceFit,
] = photoManifest["in-house/assembly-and-finishing"];

const [
  tableCollection,
  pedestalTable,
  lowTables,
  roundPair,
  roundedEdge,
  cabinetAssembly,
  curvedRibs,
  ribbedDetail,
] = photoManifest["in-house/furniture-and-joinery"];

export const WORKSHOP_COVER = workshopFloor;

export const IN_HOUSE_GALLERIES = [
  {
    id: "assembly-and-finishing",
    label: "Assembly and finishing",
    title: "From shop drawing to dry fit",
    description: "The drawings stay at the bench while the team shapes and finishes each piece. Lighting and appliance openings can be checked while the joinery is still easy to reach.",
    photos: [
      { photo: curvedPanel, caption: "Working the face of a curved panel", position: "50% 59%" },
      { photo: shopDrawings, caption: "Checking shop drawings at the bench", position: "50% 68%" },
      { photo: edgeSanding, caption: "Sanding the panel face and edge", position: "50% 59%" },
      { photo: litPanel, caption: "Testing the light between the ribs", position: "50% 68%" },
      { photo: applianceFit, caption: "Checking the fit around built-in ovens", position: "50% 61%" },
    ],
  },
  {
    id: "furniture-and-joinery",
    label: "Furniture and cabinetry",
    title: "A closer look at edges, curves and joints",
    description: "On the workshop floor you can see where a tabletop changes profile, how a base meets the floor, and what the inside of a cabinet looks like before the fronts go on.",
    photos: [
      { photo: roundedEdge, caption: "A softened tabletop edge above a curved base", position: "50% 64%" },
      { photo: tableCollection, caption: "Low round tables beside a longer top", position: "50% 76%" },
      { photo: roundPair, caption: "A pair of round tables with cylindrical legs", position: "50% 54%" },
      { photo: cabinetAssembly, caption: "A cabinet carcass open on the bench", position: "50% 62%" },
      { photo: ribbedDetail, caption: "Timber ribs following a curve", position: "50% 73%" },
      { photo: pedestalTable, caption: "A broad top on two pedestal legs", position: "50% 64%" },
      { photo: lowTables, caption: "Round tops on angular bases", position: "50% 61%" },
      { photo: curvedRibs, caption: "Positioning the full ribbed assembly", position: "50% 42%" },
    ],
  },
];

export function collectionPath(collection: CollectionSlug) {
  return `${PORTFOLIO_PATH}/${collection}`;
}

export function projectPath(project: JoineryProject) {
  return `${collectionPath(project.collection)}/${project.slug}`;
}

export function collectionProjects(collection: CollectionSlug) {
  return PROJECTS.filter((project) => project.collection === collection);
}
