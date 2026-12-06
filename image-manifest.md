# SHOO Movers and Packers: image manifest

Read-only audit of every image slot on the site. Nothing was generated, and no page code or public/ file was changed.

## Art direction (taken from the three supplied photos)

The supplied content images are `public/shoo-movers-and-packers-in-dubai-truck.jpg` (1200×675, 16:9), `public/movers-in-dubai-shoo-movers-and-packers.jpg` (800×597, 4:3) and `public/shoo-movers-truck.webp` (600×448, about 4:3, the call-to-action image above the footer). The last one is the "PNG" you mentioned: the file is a transparent webp.

| Aspect | Direction |
|---|---|
| Lighting | Warm, strong UAE sunlight. The truck photo is shot at golden hour (orange-yellow sky, low sun on the horizon, soft warm rim light on the cab). The crew photo is shot at midday: hard sun, crisp short shadows, bright blue sky. |
| Colour grade | Warm and saturated, with yellow and gold as the dominant accent against white vehicles and sand or cream buildings. Blues appear only in the sky. No teal-orange cinema grade, no desaturated or moody look. |
| Uniforms | Bright yellow short-sleeve polo shirts with a small SHOO logo on the chest, black trousers and dark work shoes. No caps, no hi-vis vests visible in either photo. |
| Truck livery | White Mitsubishi Fuso-style box truck (UAE plate). The livery is a yellow wave across the lower body, bold black and gold lettering 'SHOO Movers & Packers', the tagline 'PACK > MOVE > RELAX', three small icons (Packing, Dismantle, Shifting) and the phone number 054 1889225. Black-and-yellow hazard stripes on the chassis. |
| Camera and framing | Eye-level to slightly low three-quarter view for the truck (front-left, whole vehicle in frame with room around it). Medium-wide documentary framing for the crew photo, with the subject in the middle third and the truck and house in context. No tight close-ups, no drone shots. |
| Realism | Photographic. The truck photo looks like a polished, slightly glossy render or retouched photo; the crew photo is a genuine candid street photo. New images should read as real photography of real crews at work, not illustration. |
| Mood | Reliable, friendly and professional: calm, unhurried work in a clean, sunny UAE setting. Residential Dubai and Emirates streets (cream and sand villas, arched windows, palms, bougainvillea) are the established backdrop. |
| Note: the footer truck | public/shoo-movers-truck.webp is a yellow UD-style heavy truck on a white cut-out with a black house-roof SHOO logo. It does not match the other two photos (white Fuso with yellow wave livery), so a replacement is proposed (Image SH-CUTOUT). |

## Counts

| | Images |
|---|---|
| **New images needed** | **46** |
| Shared (reused on several slots or pages) | 17 |
| Unique (one slot or one page) | 29 |
| Existing images kept | 2 (the truck and crew photos) |
| Existing images replaced | 6 files (the footer cut-out and the four stock landscapes `hero/hero-1..4.jpg`, plus the crew photo on the 7 service heroes) |
| Image slots in the code | 124 (Table D) |

New images by primary aspect ratio: **16:9**: 1, **1:1**: 1, **3:2**: 13, **4:3**: 30, **4:5**: 1.

Export sizes are the slot's maximum rendered width at 2× (rounded). Where a shared image sits in slots with different ratios, the primary ratio is the one listed, and the main subject is composed in the central safe area so the cover-crop to the other ratio still works. Slots with two ratios (mobile and desktop) are marked "dual-ratio" in the brief.

## Table A: existing images

| File | Ratio / size | Used where | Keep or replace |
|---|---|---|---|
| `public/shoo-movers-and-packers-in-dubai-truck.jpg` | 16:9, 1200×675 | Home: intro beside "Movers and Packers in Dubai" H1 (16:9), Home: "Dubai areas" ContentGrid (cropped to 4:3), blog card 2 | **Keep** |
| `public/movers-in-dubai-shoo-movers-and-packers.jpg` | **4:3**, 800×597 (not 16:9 as assumed) | Hero of all 7 service pages (4:3), Home: "How to choose" ContentGrid (4:3), Home: "Across the UAE" ImageTextOverlap (cropped to 1:1), blog card 1 | **Keep** for Home and blog. **Replace** on the 7 service heroes with their own service image (S-*), so the heroes stop repeating. |
| `public/shoo-movers-truck.webp` | about 4:3, 600×448 | Footer call-to-action band on every page, blog card 3 | **Replace** with SH-CUTOUT. It shows a yellow heavy truck with a different logo, which does not match the white Fuso livery. |
| `public/hero/hero-1.jpg` (600×700), `hero-2.jpg` (600×400), `hero-3.jpg` (500×560), `hero-4.jpg` (600×450) | mixed | Home service cards (7 cards, reused in rotation) | **Replace.** They are unrelated stock landscapes (burnt trees, snow summit, sunset sea, star trails). |
| `public/movers-and-packers-background.svg` | svg | Home hero background (15% opacity) | Keep (not a content image) |

Not content images, no action: `shoo-movers-and-packers-logo.svg` and `-logo-white.svg` (header and footer logo), `google-icon.svg` (review cards), `ava/11,19,22,29,32,44,54,68,86,90.jpg` (128×128 review avatars), the `fonts/`, and the unreferenced `design/colors.png`, `design/typography.png`, `design/header & footer.png`, `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`. The moving illustration (`ContactIllustration`) is an inline SVG, not an image slot.

## Table B: new shared images (17)

Each row is one file reused wherever the subject repeats.

### S-LOCAL: `public/images/services/local-movers-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; Local Movers in Dubai; Home |
| **What it should show** | Two crew members unloading a small, partial move from the rear of a white SHOO truck on a quiet Dubai residential street: a few labelled boxes, an armchair wrapped in a blanket and a floor lamp. The truck is parked half in frame on the right; the crew and the kerb-side pile sit in the centre third. Mid-morning light, clear sky, relaxed pace. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Local movers from SHOO Movers and Packers unloading a small move from a covered truck in Dubai |

### S-HOUSE: `public/images/services/house-movers-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; House Movers in Dubai; Home |
| **What it should show** | Two crew members carrying a wrapped armchair and stacked labelled boxes out of the front door of a two-storey family townhouse towards a ramp and a truck at the kerb. Front door and entrance steps in the centre, truck rear visible at the right edge. Sunny late morning, tidy street, a few potted plants. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers house movers carrying furniture and labelled boxes out of a family home in Dubai |

### S-APT: `public/images/services/apartment-movers-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; Apartment Movers in Dubai; Home |
| **What it should show** | Two crew members wheeling a trolley with a sofa wrapped in protective film and two labelled boxes through a bright modern apartment-tower lobby towards the service lift. Wide lobby, lift doors in the background, floor protection laid on the tiles. Focal point on the crew and trolley in the centre; neutral interior light. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers apartment movers taking furniture through a Dubai tower lobby to the service lift |

### S-VILLA: `public/images/services/villa-movers-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; Villa Movers in Dubai; Home |
| **What it should show** | Three crew members carrying a large wrapped dining table and a padded wardrobe along a villa driveway towards a white covered truck. Cream villa with a gate, palms and landscaped front garden behind them. Different from the supplied crew photo: no boxes, a bigger and more premium inventory, a slightly wider shot. Bright late-afternoon sun. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers villa movers carrying wrapped furniture along a villa driveway in Dubai |

### S-OFFICE: `public/images/services/office-movers-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; Office Movers in Dubai; Home |
| **What it should show** | Crew members pushing trolleys stacked with labelled crates and a wrapped office desk across the ground-floor lobby of a modern commercial building towards a truck outside the glass doors. Neat labelled crates in the centre, the white truck visible through the glass. Clean, professional, daytime, business setting. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers office movers moving labelled crates and desks out of a Dubai office building |

### S-FURN: `public/images/services/furniture-movers-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; Furniture Movers in Dubai; Home |
| **What it should show** | One crew member dismantling a wooden bed frame with a hand tool in a bright, mostly empty bedroom while a colleague wraps the headboard in blanket padding. Bagged and labelled hardware on the floor. Focus on the two crew in the middle third, window light from the left. Calm, careful, skilled work. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers furniture movers dismantling and wrapping a bed frame for a move in Dubai |

### S-STORE: `public/images/services/furniture-storage-in-dubai-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah; Furniture Storage in Dubai; Home |
| **What it should show** | Two crew members wheeling wrapped furniture on a trolley through the open roller door of a clean storage facility, with a white SHOO truck backed up to the loading bay on the left. Stacked wrapped items just visible inside. Bright, even daylight, tidy concrete apron, no clutter. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew delivering wrapped furniture to a storage facility loading bay in Dubai |

### SH-PACK: `public/images/shared/packed-and-labelled-cartons-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Apartment Movers in Dubai; House Movers in Dubai; Local Movers in Dubai; Villa Movers in Dubai |
| **What it should show** | A living room prepared for loading: furniture wrapped in protective film and blankets, stacked cartons labelled by room (labels not legible), tape gun and bubble wrap on the floor. A crew member in the background writing on a carton. Focal point on the neat carton stack in the middle; slightly raised eye-level. Safe for a 4:3 cover crop. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Furniture wrapped and cartons labelled by room by SHOO Movers and Packers before a move in the UAE |

### SH-CREWCARRY: `public/images/shared/crew-carrying-wrapped-furniture-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Furniture Movers in Dubai; Furniture Storage in Dubai; Local Movers in Dubai |
| **What it should show** | Two crew members carrying a sofa wrapped in plastic film and blanket up a truck ramp into a white covered truck. Side-on view so both crew and the sofa are clearly visible, truck interior with strapped boxes at the right. Subject sits in the central safe area so a 4:3 crop works. Daylight, calm. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew carrying a wrapped sofa into a covered moving truck |

### SH-PADDED: `public/images/shared/padded-furniture-secured-in-truck-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Movers in Fujairah; Furniture Movers in Dubai; Local Movers in Dubai |
| **What it should show** | The inside of a covered truck seen from the open rear door: wardrobes, a mattress and a sofa padded with blankets, strapped to the side rails with ratchet straps, boxes stacked at the front. A crew member tightening a strap at the right. Light from the opening. Central subject; must survive a 16:9 and a 4:3 crop. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Padded furniture secured with straps inside a SHOO Movers and Packers covered truck |

### SH-LIFT: `public/images/shared/furniture-in-building-service-lift-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1600×1200 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Sharjah; Furniture Movers in Dubai; House Movers in Dubai |
| **What it should show** | A service lift in a residential tower with protective wall padding, holding a wrapped wardrobe and two labelled boxes, a crew member steadying the load. Lift doors open, corridor behind. Dual-ratio slot (3:2 on mobile, 4:5 tall on desktop in the furniture page): keep everything important inside the central 55% width and leave headroom and floor space. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew loading wrapped furniture into a padded building service lift |

### SH-TEAMTRUCK: `public/images/shared/shoo-crew-with-covered-truck-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Apartment Movers in Dubai; Furniture Storage in Dubai; House Movers in Dubai |
| **What it should show** | Three crew members standing relaxed beside a white SHOO box truck on a clean residential street, arms at sides or holding a trolley, looking towards the camera and not posed rigidly. Truck livery readable on the side. Subject group in the centre third; room above for tight crop. Late-afternoon light. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | The SHOO Movers and Packers crew standing beside a covered moving truck in Dubai |

### SH-STORAGE: `public/images/shared/climate-controlled-furniture-storage-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Furniture Storage in Dubai; House Movers in Dubai; Villa Movers in Dubai |
| **What it should show** | A clean, bright storage warehouse interior: a long aisle of metal racks with furniture wrapped in white film and breathable covers, labelled by bay, a crew member checking an inventory on a tablet. Even cool lighting, polished concrete floor. Focal point down the aisle in the middle; safe for a 3:2 crop. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Furniture wrapped and racked in a clean climate-controlled storage facility run by SHOO Movers and Packers |

### SH-VILLACREW: `public/images/shared/villa-crew-packing-oversized-furniture-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | House Movers in Dubai; Villa Movers in Dubai |
| **What it should show** | Two crew members wrapping a large dining table and a patio chair in blankets in a villa garage or driveway next to boxes and a wrapped plant pot. Villa frontage and a palm in the background. Focal point on the wrapping action in the centre. Safe for a 3:2 crop. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew packing oversized furniture and garden items for a villa move |

### SH-GATED: `public/images/shared/truck-arriving-at-gated-villa-community-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers in Ras Al Khaimah; Villa Movers in Dubai |
| **What it should show** | A white SHOO truck stopping at the barrier of a gated villa community entrance, security booth at the right, a crew member in the passenger seat showing paperwork to the guard (no readable text). Palms and low villas behind the gate. Daytime, clear sky. Do not show a real community name or sign. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers moving truck arriving at a gated villa community entrance in the UAE |

### SH-TEAM: `public/images/shared/shoo-team-preparing-a-move-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 1:1, square |
| **Export size / format** | 1200×1200 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi; Movers in Ajman; Movers in Al Ain; Movers in Fujairah; Movers in Ras Al Khaimah; Movers in Sharjah |
| **What it should show** | Four crew members gathered at the rear of an open white SHOO truck, looking at a checklist on a tablet held by the lead, a trolley and stacked boxes beside them. Square composition with the group centred and the truck livery readable. Natural, mid-conversation, not posed. Keep the group inside the central 80% so an 4:5 crop also works. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | The SHOO Movers and Packers team preparing a move beside a covered truck |

### SH-CUTOUT: `public/images/shared/shoo-movers-and-packers-truck-cutout.webp`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 800×600 px, webp (transparent) |
| **Used on** | Home; All pages (global footer) |
| **What it should show** | The white SHOO box truck (front-left three-quarter view, whole vehicle visible) with the yellow wave livery, isolated on a transparent background, with a soft contact shadow only. Replaces the yellow heavy-truck cut-out whose livery does not match. Transparent webp. Shown at about 320px wide on a yellow band. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers moving truck |

## Table C: new unique images (29)

Grouped by page. Location briefs use only what each page's copy says about the area (neighbourhoods, building access, climate, routes). No landmarks are invented.

#### Apartment Movers in Dubai

### U-APT-LOAD: `public/images/apartment-movers/early-morning-apartment-loading-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Apartment Movers in Dubai |
| **What it should show** | Crew loading a covered truck in cool early-morning light outside an apartment tower: pale blue-pink sky, long soft shadows, boxes and a wrapped mattress going up the ramp. Shows summer scheduling (loading before the heat). Subject in the middle third. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers loading a covered truck early in the morning outside a Dubai apartment tower |

#### Furniture Movers in Dubai

### U-FURN-HIGHWAY: `public/images/furniture-movers/truck-on-uae-highway-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Furniture Movers in Dubai |
| **What it should show** | A white SHOO truck driving on a wide multi-lane UAE highway, shot from a slightly low rear-quarter angle with the livery visible, light traffic, palms and a clear sky. Copy is about moves across Dubai and the UAE. Truck in the lower-centre with open road ahead. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers moving truck travelling on a UAE highway |

#### Furniture Storage in Dubai

### U-STORE-UNIT: `public/images/furniture-storage/private-lockable-storage-unit-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Furniture Storage in Dubai |
| **What it should show** | A private walk-in storage unit with its roller shutter half open and a padlock on the latch, wrapped furniture and boxes neatly stacked inside, a corridor with more numbered unit doors (numbers not legible). Clean, well lit. Focal point on the open unit in the centre. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Private lockable self-storage unit with wrapped furniture inside |

### U-STORE-HOUSEHOLD: `public/images/furniture-storage/household-furniture-wrapped-in-breathable-covers-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Furniture Storage in Dubai |
| **What it should show** | Household furniture (sofa, dining chairs, a mattress on its side) covered in breathable white cotton covers rather than plastic, arranged on a clean storage floor with gaps between items. Soft, even light. Subject in the central safe area. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Household furniture wrapped in breathable covers in a storage unit |

### U-STORE-OFFICE: `public/images/furniture-storage/office-furniture-and-archive-boxes-in-storage-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Furniture Storage in Dubai |
| **What it should show** | Dismantled office desks, stacked ergonomic chairs wrapped in film, a filing cabinet and labelled archive boxes on shelving in a storage room. Orderly and business-like, neutral grey tones. Focal point on the stacked chairs and boxes. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Office desks, chairs and archive boxes stored in an orderly storage room |

### U-STORE-FLEX: `public/images/furniture-storage/flexible-short-and-long-term-storage-unit-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Furniture Storage in Dubai |
| **What it should show** | Two storage units side by side at different fill levels: a small unit with a few boxes and a larger unit full of wrapped furniture, suggesting short-term and long-term use. Corridor view, bright lighting. Do not show signage or price boards. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Short-term and long-term storage units at different sizes |

### U-STORE-SECURITY: `public/images/furniture-storage/secure-storage-corridor-with-cctv-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Furniture Storage in Dubai |
| **What it should show** | A clean storage corridor with individually lockable unit doors on both sides and a ceiling-mounted CCTV dome camera in the upper centre. Bright, orderly, vanishing-point composition. No people or one crew member far in the distance. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Secure storage corridor with individually lockable units and CCTV cameras |

### U-STORE-COVERS: `public/images/furniture-storage/breathable-covers-and-labelled-hardware-bags-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Furniture Storage in Dubai |
| **What it should show** | Close-medium shot of a dismantled bed frame and table legs next to breathable cotton covers and small zip bags of screws and bolts, each bag with a handwritten tag (not legible), on a clean floor. Soft light. Focal point on the bags and covers in the centre. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Breathable cotton covers and labelled hardware bags prepared for furniture storage |

#### House Movers in Dubai

### U-HOUSE-STAIRS: `public/images/house-movers/furniture-carried-down-townhouse-stairs-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | House Movers in Dubai |
| **What it should show** | Two crew members carrying a padded wardrobe down an interior townhouse staircase, one leading and one steadying, with banister and wall protection visible. Warm interior light, clean, tidy home. Central subject. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew carrying a padded wardrobe down a townhouse staircase |

#### Local Movers in Dubai

### U-LOCAL-SMALL: `public/images/local-movers/small-move-furniture-and-boxes-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Local Movers in Dubai |
| **What it should show** | A small partial move: a pickup-style truck with a loaded sofa, two chairs and ten boxes tied down, a single crew member checking the load. Sunny residential street. Shows that small moves are accepted. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | A small furniture and box move being loaded by SHOO Movers and Packers |

### U-LOCAL-PICKUP: `public/images/local-movers/pickup-truck-being-loaded-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Local Movers in Dubai |
| **What it should show** | A pickup truck with its tailgate down being loaded by one crew member with a wrapped table and boxes, a larger white SHOO truck visible behind for scale. Side-on view, daylight. Subject centred. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | A pickup truck being loaded for a local move by SHOO Movers and Packers |

### U-LOCAL-SAMEDAY: `public/images/local-movers/urgent-same-day-move-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1600×1200 px, jpg |
| **Used on** | Local Movers in Dubai |
| **What it should show** | A crew member glancing at a phone beside an already-loaded truck on a street at golden hour, conveying a quick turnaround. Dual-ratio slot (3:2 on mobile, 1:1 on desktop): keep the subject in the central 60% width and 70% height. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew completing a same-day local move in Dubai |

### U-LOCAL-TOWER: `public/images/local-movers/high-rise-and-gated-community-access-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1600×1200 px, jpg |
| **Used on** | Local Movers in Dubai |
| **What it should show** | A high-rise residential tower entrance with a service-entrance sign area (blank), a white SHOO truck stopped in the loading bay and a crew member talking to a building concierge. Dual-ratio slot (3:2 mobile, 4:5 tall on desktop): keep the subject in the central 55% width with headroom and floor. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers truck at the loading bay of a Dubai high-rise building |

### U-LOCAL-SKYLINE: `public/images/local-movers/dubai-skyline-with-moving-truck-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Local Movers in Dubai |
| **What it should show** | A white SHOO truck driving along a Dubai road with a generic modern skyline of towers behind it (no recognisable landmark building), golden-hour light, yellow-leaning sky. Slot sits on a yellow band, so avoid a mostly yellow image. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers moving truck driving through Dubai with the city skyline behind |

#### Office Movers in Dubai

### U-OFFICE-PACK: `public/images/office-movers/packing-office-workstations-and-it-boxes-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Office Movers in Dubai |
| **What it should show** | Inside an open-plan office: crew members packing monitors and PCs into padded crates, labelled boxes and cable bags on desks, wrapped desk partitions. Focal point on the crew and crates in the middle. Neutral office light. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew packing office workstations and IT equipment into labelled crates |

### U-OFFICE-SETUP: `public/images/office-movers/reassembled-office-workstations-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Office Movers in Dubai |
| **What it should show** | A finished office at the destination: reassembled desks in rows with monitors and chairs in place, boxes flattened and stacked at one side, no people or one crew member leaving. Bright, tidy, orderly. Camera at desk height down the room. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Reassembled office workstations set up after a move |

#### Villa Movers in Dubai

### U-VILLA-DISMANTLE: `public/images/villa-movers/dismantling-wardrobe-and-bagging-hardware-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Villa Movers in Dubai |
| **What it should show** | A crew member kneeling by a large wardrobe in a villa bedroom, bagging and labelling screws and bolts; the wardrobe doors off and leaning against the wall. Warm interior light, close-medium shot, hands and tool in the centre. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew dismantling a wardrobe and bagging the hardware in a villa |

### U-VILLA-CRATE: `public/images/villa-movers/custom-crating-for-chandelier-and-marble-table-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Villa Movers in Dubai |
| **What it should show** | A wooden crate being built around a crystal chandelier and a marble-top table protected with foam and corner guards in a villa hallway. One crew member screwing the crate lid. Premium, careful atmosphere, soft interior light. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew building a protective crate around a chandelier and marble table |

### U-VILLA-GARDEN: `public/images/villa-movers/wrapped-garden-furniture-and-patio-sets-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Villa Movers in Dubai |
| **What it should show** | Outdoor patio furniture, a BBQ station and large planters cleaned, wrapped in film and stacked on a villa terrace ready for loading. Palms and a villa wall behind. Midday sun, subject centred. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Wrapped garden furniture, BBQ station and planters ready for a villa move |

### U-VILLA-STOREROOM: `public/images/villa-movers/inventoried-storeroom-boxes-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 3:2, landscape |
| **Export size / format** | 1200×800 px, jpg |
| **Used on** | Villa Movers in Dubai |
| **What it should show** | A villa storeroom or maid's room with shelves of labelled boxes being counted by a crew member holding a clipboard, boxes numbered but not legible. Practical, orderly, soft artificial light. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew inventorying boxes from a villa storeroom before loading |

#### Movers in Al Ain

### U-HERO-ALAIN: `public/images/locations/movers-in-al-ain-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers in Al Ain |
| **What it should show** | A white SHOO truck and two crew members at the entrance of a low-rise villa compound in Al Ain on a bright morning with a slight heat haze. The copy mentions villa and compound access and summer heat, so show a compound gate, a low villa wall and date palms; keep the setting calm and inland (no coast, no skyscrapers). Truck three-quarter view in the centre. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Movers in Al Ain: SHOO Movers and Packers crew and truck at a villa compound entrance |

#### Movers in Ajman

### U-HERO-AJMAN: `public/images/locations/movers-in-ajman-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers in Ajman |
| **What it should show** | A white SHOO truck parked on a coastal road in Ajman with mid-rise apartment blocks and a palm-lined promenade beside it (the copy mentions Ajman Corniche and shared lifts), crew loading boxes at the rear. Late-afternoon light, sea hint at the edge only. No identifiable landmark. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Movers in Ajman: SHOO Movers and Packers crew loading a truck near the Ajman waterfront |

#### Movers in Fujairah

### U-HERO-FUJAIRAH: `public/images/locations/movers-in-fujairah-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers in Fujairah |
| **What it should show** | A white SHOO truck on a quiet residential street in Fujairah with rugged rocky mountains rising behind the rooftops (the copy refers to the Hajar Mountains and routes on the east coast), crew carrying boxes. Clear morning light. No identifiable landmark. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Movers in Fujairah: SHOO Movers and Packers crew and truck on a street with the mountains behind |

#### Movers and Packers in Abu Dhabi

### U-HERO-ABUDHABI: `public/images/locations/movers-and-packers-in-abu-dhabi-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers and Packers in Abu Dhabi |
| **What it should show** | A white SHOO truck at the entrance of a modern waterfront residential tower district in Abu Dhabi (the copy names apartment moves, service elevators and island communities), crew bringing a trolley of boxes towards the building. Wide, clean, contemporary streetscape in morning light. No identifiable landmark. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Movers and packers in Abu Dhabi: SHOO Movers and Packers crew and truck outside a modern residential tower |

#### Movers in Ras Al Khaimah

### U-HERO-RAK: `public/images/locations/movers-in-ras-al-khaimah-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers in Ras Al Khaimah |
| **What it should show** | A white SHOO truck in a villa and apartment community in Ras Al Khaimah with low villas, a waterside apartment block in the background and palms (the copy names community management processes and marina-side apartments). Crew in the foreground with a trolley. Bright daylight, no identifiable landmark. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Movers in Ras Al Khaimah: SHOO Movers and Packers crew and truck in a residential community |

#### Movers in Sharjah

### U-HERO-SHARJAH: `public/images/locations/movers-in-sharjah-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | Movers in Sharjah |
| **What it should show** | A white SHOO truck on a city street of mid-rise apartment towers in Sharjah with a crew member guiding a trolley to the building entrance (the copy mentions apartment towers, lift bookings, parking and loading access). Moderate traffic in the background, late-morning sun. No identifiable landmark. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | Movers in Sharjah: SHOO Movers and Packers crew and truck outside an apartment tower |

#### About Us

### U-ABOUT-TEAM: `public/images/company/about-shoo-movers-and-packers-team.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:5, portrait |
| **Export size / format** | 1000×1250 px, jpg |
| **Used on** | About Us |
| **What it should show** | Portrait of the crew and the lead standing in a loose group in front of a white SHOO truck, front-left, with the livery visible; lead slightly forward. Golden-hour light matching the supplied truck photo. Faces readable and relaxed; do not depict any real, named person. Sits on a dark editorial hero, so keep the background lighter than the subjects. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | The SHOO Movers and Packers team in front of a company moving truck in Dubai |

### U-ABOUT-STORY: `public/images/company/shoo-movers-and-packers-crew-carrying-furniture-from-apartment-tower.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 16:9, landscape |
| **Export size / format** | 1920×1080 px, jpg |
| **Used on** | About Us |
| **What it should show** | Wide documentary shot: a crew member carrying a wrapped armchair out of a high-rise apartment tower towards the covered truck, a colleague holding the door, Dubai Marina-style towers behind (generic, not identifiable). Copy says a move from a high-rise brings different challenges from a villa; keep the subject on the left third and leave calm space on the right. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers crew carrying furniture from a Dubai apartment tower to a covered truck |

### U-ABOUT-CREW: `public/images/company/packers-furniture-handlers-and-drivers-shoo-movers-and-packers.jpg`

| | |
|---|---|
| **Aspect ratio / orientation** | 4:3, landscape |
| **Export size / format** | 1200×900 px, jpg |
| **Used on** | About Us |
| **What it should show** | The three roles working together at the truck: a packer wrapping a lamp, a furniture handler tightening a strap and a driver checking the route on a phone, all in yellow polos beside an open white truck. Candid, busy but orderly. |
| **Must match** | Crew in bright yellow short-sleeve polo shirts with a small SHOO chest logo, black trousers and work boots. Trucks are white Mitsubishi Fuso-style box trucks with the yellow wave livery and black bold lettering (as in the two supplied photos). Warm, natural UAE daylight, realistic photographic look. |
| **Avoid** | No extra text or invented logos, no stock-photo posed smiles to camera, no crowds, no cartoon or illustrated look, no other moving-company liveries, nothing identifying a real building or person. |
| **Alt text** | SHOO Movers and Packers packers, furniture handlers and drivers working together on a move |

## Table D: slot map (124 slots)

Every image slot or placeholder found in the code appears once. "Status": real = a file is wired in; placeholder = a ratio-labelled placeholder box.

| # | Page | Section | Component | Slot ratio | Max width (px) | Status | Image |
|---|---|---|---|---|---|---|---|
| 1 | About Us | Hero (H1) | ImagePlaceholder | 4:5 | 440 | placeholder | U-ABOUT-TEAM |
| 2 | About Us | Our Story — Moving Dubai Since 2020 | ImagePlaceholder | 16:9 | 1180 | placeholder | U-ABOUT-STORY |
| 3 | About Us | The People Behind Every Move | ImagePlaceholder | 4:3 | 540 | placeholder | U-ABOUT-CREW |
| 4 | Movers and Packers in Abu Dhabi | Hero (H1) | LocationHero media > ImagePlaceholder | 4:3 | 560 | placeholder | U-HERO-ABUDHABI |
| 5 | Movers and Packers in Abu Dhabi | Your Trusted Moving Company in Abu Dhabi | ImageTextOverlap media > ImagePlaceholder | 1:1 | 560 | placeholder | SH-TEAM |
| 6 | Movers and Packers in Abu Dhabi | Services section: card "House Movers in Abu Dhabi" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-HOUSE |
| 7 | Movers and Packers in Abu Dhabi | Services section: card "Furniture Movers in Abu Dhabi" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-FURN |
| 8 | Movers and Packers in Abu Dhabi | Services section: card "Villa Movers in Abu Dhabi" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-VILLA |
| 9 | Movers and Packers in Abu Dhabi | Services section: card "Apartment Movers in Abu Dhabi" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-APT |
| 10 | Movers and Packers in Abu Dhabi | Services section: card "Office Movers in Abu Dhabi" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-OFFICE |
| 11 | Movers and Packers in Abu Dhabi | Services section: card "Local Movers in Abu Dhabi" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-LOCAL |
| 12 | Movers and Packers in Abu Dhabi | Services section: card "Professional Packing and Unpacking Services" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | SH-PACK |
| 13 | Movers and Packers in Abu Dhabi | Services section: card "Moving and Storage Solutions" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-STORE |
| 14 | Movers and Packers in Abu Dhabi | What to Know Before Moving in Abu Dhabi | Section media > ImagePlaceholder | 4:3 | 560 | placeholder | SH-LIFT |
| 15 | Movers in Ajman | Hero (H1) | LocationHero media > ImagePlaceholder | 4:3 | 560 | placeholder | U-HERO-AJMAN |
| 16 | Movers in Ajman | Trusted Movers and Packers in Ajman for Complete Relocation | ImageTextOverlap media > ImagePlaceholder | 1:1 | 560 | placeholder | SH-TEAM |
| 17 | Movers in Ajman | Services section: card "Home Movers in Ajman – Complete House Shifting Services" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-HOUSE |
| 18 | Movers in Ajman | Services section: card "Apartment Movers in Ajman" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-APT |
| 19 | Movers in Ajman | Services section: card "Villa Movers in Ajman" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-VILLA |
| 20 | Movers in Ajman | Services section: card "Office Movers in Ajman" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-OFFICE |
| 21 | Movers in Ajman | Services section: card "Local Moving Services in Ajman" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-LOCAL |
| 22 | Movers in Ajman | Services section: card "Moving and Storage Solutions" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-STORE |
| 23 | Movers in Ajman | Professional Furniture Movers in Ajman | Section media > ImagePlaceholder | 4:3 | 560 | placeholder | S-FURN |
| 24 | Movers in Al Ain | Hero (H1) | LocationHero media > ImagePlaceholder | 4:3 | 560 | placeholder | U-HERO-ALAIN |
| 25 | Movers in Al Ain | Your Trusted Moving Company in Al Ain | ImageTextOverlap media > ImagePlaceholder | 1:1 | 560 | placeholder | SH-TEAM |
| 26 | Movers in Al Ain | Services section: card "House Movers and Packers in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-HOUSE |
| 27 | Movers in Al Ain | Services section: card "Furniture Movers in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-FURN |
| 28 | Movers in Al Ain | Services section: card "Villa Movers in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-VILLA |
| 29 | Movers in Al Ain | Services section: card "Office Movers in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-OFFICE |
| 30 | Movers in Al Ain | Services section: card "Apartment Movers in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-APT |
| 31 | Movers in Al Ain | Services section: card "Local Moving Services in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-LOCAL |
| 32 | Movers in Al Ain | Services section: card "Moving and Storage Solutions in Al Ain" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-STORE |
| 33 | Movers in Fujairah | Hero (H1) | LocationHero media > ImagePlaceholder | 4:3 | 560 | placeholder | U-HERO-FUJAIRAH |
| 34 | Movers in Fujairah | Trusted Movers and Packers in Fujairah for Local and Inter-Emirate Moves | ImageTextOverlap media > ImagePlaceholder | 1:1 | 560 | placeholder | SH-TEAM |
| 35 | Movers in Fujairah | Services section: card "House Shifting and Home Relocation in Fujairah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-HOUSE |
| 36 | Movers in Fujairah | Services section: card "Apartment Movers in Fujairah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-APT |
| 37 | Movers in Fujairah | Services section: card "Villa Movers in Fujairah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-VILLA |
| 38 | Movers in Fujairah | Services section: card "Office Movers in Fujairah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-OFFICE |
| 39 | Movers in Fujairah | Services section: card "Furniture Movers in Fujairah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-FURN |
| 40 | Movers in Fujairah | Services section: card "Local Moving Services in Fujairah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-LOCAL |
| 41 | Movers in Fujairah | Services section: card "Moving and Storage Solutions" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-STORE |
| 42 | Movers in Fujairah | Moving Within Fujairah or Across the UAE? | Section media > ImagePlaceholder | 4:3 | 560 | placeholder | SH-PADDED |
| 43 | Movers in Ras Al Khaimah | Hero (H1) | LocationHero media > ImagePlaceholder | 4:3 | 560 | placeholder | U-HERO-RAK |
| 44 | Movers in Ras Al Khaimah | Your Trusted Moving Company in Ras Al Khaimah | ImageTextOverlap media > ImagePlaceholder | 1:1 | 560 | placeholder | SH-TEAM |
| 45 | Movers in Ras Al Khaimah | Services section: card "House and Home Movers in Ras Al Khaimah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-HOUSE |
| 46 | Movers in Ras Al Khaimah | Services section: card "Villa Movers in Ras Al Khaimah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-VILLA |
| 47 | Movers in Ras Al Khaimah | Services section: card "Apartment Movers in Ras Al Khaimah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-APT |
| 48 | Movers in Ras Al Khaimah | Services section: card "Office Movers in Ras Al Khaimah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-OFFICE |
| 49 | Movers in Ras Al Khaimah | Services section: card "Furniture Movers in Ras Al Khaimah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-FURN |
| 50 | Movers in Ras Al Khaimah | Services section: card "Local and Inter-Emirate Moving Services" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-LOCAL |
| 51 | Movers in Ras Al Khaimah | Services section: card "Moving and Storage Solutions" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-STORE |
| 52 | Movers in Ras Al Khaimah | Moving in Ras Al Khaimah: What We Plan for Before Moving Day | Section media > ImagePlaceholder | 4:3 | 560 | placeholder | SH-GATED |
| 53 | Movers in Sharjah | Hero (H1) | LocationHero media > ImagePlaceholder | 4:3 | 560 | placeholder | U-HERO-SHARJAH |
| 54 | Movers in Sharjah | Trusted Movers and Packers in Sharjah for Homes and Businesses | ImageTextOverlap media > ImagePlaceholder | 1:1 | 560 | placeholder | SH-TEAM |
| 55 | Movers in Sharjah | Services section: card "House Movers and House Shifting Services" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-HOUSE |
| 56 | Movers in Sharjah | Services section: card "Apartment Movers in Sharjah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-APT |
| 57 | Movers in Sharjah | Services section: card "Villa Moving Services in Sharjah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-VILLA |
| 58 | Movers in Sharjah | Services section: card "Furniture Movers in Sharjah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-FURN |
| 59 | Movers in Sharjah | Services section: card "Office Movers in Sharjah" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-OFFICE |
| 60 | Movers in Sharjah | Services section: card "Local Moving Services" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-LOCAL |
| 61 | Movers in Sharjah | Services section: card "Moving and Storage Solutions" | ServicesSection > ServiceCard media > ImagePlaceholder | 4:3 | 384 | placeholder | S-STORE |
| 62 | Movers in Sharjah | Planning Your Move Around Sharjah's Buildings, Traffic and Climate | Section media > ImagePlaceholder | 4:3 | 560 | placeholder | SH-LIFT |
| 63 | Apartment Movers in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-APT |
| 64 | Apartment Movers in Dubai | What apartment movers and packers include in every move | MediaBox | 4:3 | 560 | placeholder | SH-PACK |
| 65 | Apartment Movers in Dubai | Apartment moving in Dubai&apos;s summer heat | MediaBox | 4:3 | 560 | placeholder | U-APT-LOAD |
| 66 | Apartment Movers in Dubai | Why SHOO Movers and Packers is a trusted apartment moving company in Dubai | MediaBox | 4:3 | 560 | placeholder | SH-TEAMTRUCK |
| 67 | Furniture Movers in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-FURN |
| 68 | Furniture Movers in Dubai | Furniture Moving Services for Every Relocation Requirement | MediaBox | 4:3 | 560 | placeholder | SH-CREWCARRY |
| 69 | Furniture Movers in Dubai | Furniture Moving Challenges in Dubai and How We Handle Them | MediaBox | 3:2 (lg: 4:5) | 560 | placeholder | SH-LIFT |
| 70 | Furniture Movers in Dubai | How We Protect Your Furniture Throughout the Move | MediaBox | 16:9 | 560 | placeholder | SH-PADDED |
| 71 | Furniture Movers in Dubai | Furniture Movers Across Dubai and the UAE | MediaBox | 4:3 | 560 | placeholder | U-FURN-HIGHWAY |
| 72 | Furniture Storage in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-STORE |
| 73 | Furniture Storage in Dubai | Dependable Furniture Storage Service in Dubai | MediaBox | 4:3 | 560 | placeholder | SH-STORAGE |
| 74 | Furniture Storage in Dubai | Walk-in self-storage units in Dubai | MediaBox | 3:2 | 560 | placeholder | U-STORE-UNIT |
| 75 | Furniture Storage in Dubai | Door-to-door moving and storage Dubai services | MediaBox | 3:2 | 560 | placeholder | SH-CREWCARRY |
| 76 | Furniture Storage in Dubai | Household storage Dubai | MediaBox | 3:2 | 560 | placeholder | U-STORE-HOUSEHOLD |
| 77 | Furniture Storage in Dubai | Office storage Dubai | MediaBox | 3:2 | 560 | placeholder | U-STORE-OFFICE |
| 78 | Furniture Storage in Dubai | Short-term storage Dubai and long-term storage plans | MediaBox | 3:2 | 560 | placeholder | U-STORE-FLEX |
| 79 | Furniture Storage in Dubai | Security, hygiene, and facility standards across Dubai | MediaBox | 4:3 | 560 | placeholder | U-STORE-SECURITY |
| 80 | Furniture Storage in Dubai | How to prepare your furniture for storage in Dubai | MediaBox | 4:3 | 560 | placeholder | U-STORE-COVERS |
| 81 | Furniture Storage in Dubai | Why choose SHOO Movers and Packers as your storage company in Dubai | MediaBox | 4:3 | 560 | placeholder | SH-TEAMTRUCK |
| 82 | House Movers in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-HOUSE |
| 83 | House Movers in Dubai | Apartment and Flat Relocation | MediaBox | 3:2 | 560 | placeholder | SH-LIFT |
| 84 | House Movers in Dubai | Villa Relocation | MediaBox | 3:2 | 560 | placeholder | SH-VILLACREW |
| 85 | House Movers in Dubai | Townhouses and Family Homes | MediaBox | 3:2 | 560 | placeholder | U-HOUSE-STAIRS |
| 86 | House Movers in Dubai | Why We Are Among the Best House Movers in Dubai | MediaBox | 4:3 | 560 | placeholder | SH-TEAMTRUCK |
| 87 | House Movers in Dubai | Temporary Storage Solutions During Your Home Relocation | MediaBox | 4:3 | 560 | placeholder | SH-STORAGE |
| 88 | House Movers in Dubai | How to Prepare for Your House Move | MediaBox | 3:2 | 560 | placeholder | SH-PACK |
| 89 | Local Movers in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-LOCAL |
| 90 | Local Movers in Dubai | Local Moving Services in Dubai for Every Size of Move | MediaBox | 4:3 | 560 | placeholder | U-LOCAL-SMALL |
| 91 | Local Movers in Dubai | Pickup Trucks and Moving Vehicles for Local Moves | MediaBox | 3:2 | 560 | placeholder | U-LOCAL-PICKUP |
| 92 | Local Movers in Dubai | Moving Trucks With Professional Labour | MediaBox | 3:2 | 560 | placeholder | SH-CREWCARRY |
| 93 | Local Movers in Dubai | Packing and Furniture Protection During Transport | MediaBox | 3:2 | 560 | placeholder | SH-PADDED |
| 94 | Local Movers in Dubai | Same-Day Local Movers in Dubai | MediaBox | 3:2 (lg: 1:1) | 560 | placeholder | U-LOCAL-SAMEDAY |
| 95 | Local Movers in Dubai | Local Moving in Dubai: Building Access, Permits and Scheduling | MediaBox | 3:2 (lg: 4:5) | 560 | placeholder | U-LOCAL-TOWER |
| 96 | Local Movers in Dubai | Local Moving Services Across Dubai | MediaBox | 4:3 | 560 | placeholder | U-LOCAL-SKYLINE |
| 97 | Local Movers in Dubai | Preparing for Your Move Within Dubai | MediaBox | 3:2 | 560 | placeholder | SH-PACK |
| 98 | Office Movers in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-OFFICE |
| 99 | Office Movers in Dubai | How we manage your office move — step by step | MediaBox | 4:3 | 560 | placeholder | U-OFFICE-PACK |
| 100 | Office Movers in Dubai | Types of offices we relocate | MediaBox | 4:3 | 560 | placeholder | U-OFFICE-SETUP |
| 101 | Villa Movers in Dubai | Hero (H1) | next/image | 4:3 (600×448) | 580 | real (shared photo, same on all 7 service pages) | S-VILLA |
| 102 | Villa Movers in Dubai | What makes villa moving in Dubai different | MediaBox | 4:3 | 560 | placeholder | SH-VILLACREW |
| 103 | Villa Movers in Dubai | Professional packing and labelling | MediaBox | 3:2 | 560 | placeholder | SH-PACK |
| 104 | Villa Movers in Dubai | Furniture dismantling and reassembly | MediaBox | 3:2 | 560 | placeholder | U-VILLA-DISMANTLE |
| 105 | Villa Movers in Dubai | Luxury and high-value item handling | MediaBox | 3:2 | 560 | placeholder | U-VILLA-CRATE |
| 106 | Villa Movers in Dubai | Outdoor and garden items | MediaBox | 3:2 | 560 | placeholder | U-VILLA-GARDEN |
| 107 | Villa Movers in Dubai | Maid's room and storeroom contents | MediaBox | 3:2 | 560 | placeholder | U-VILLA-STOREROOM |
| 108 | Villa Movers in Dubai | Storage between moves | MediaBox | 3:2 | 560 | placeholder | SH-STORAGE |
| 109 | Villa Movers in Dubai | Villa communities we serve across Dubai | MediaBox | 4:3 | 560 | placeholder | SH-GATED |
| 110 | Home | Intro beside H2 (trusted movers) | next/image | 16:9 | 560 | real | E-TRUCK |
| 111 | Home | Complete Moving Services in Dubai: card "Local Movers in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-LOCAL |
| 112 | Home | Complete Moving Services in Dubai: card "House Movers in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-HOUSE |
| 113 | Home | Complete Moving Services in Dubai: card "Apartment Movers in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-APT |
| 114 | Home | Complete Moving Services in Dubai: card "Villa Movers in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-VILLA |
| 115 | Home | Complete Moving Services in Dubai: card "Office Movers in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-OFFICE |
| 116 | Home | Complete Moving Services in Dubai: card "Furniture Movers in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-FURN |
| 117 | Home | Complete Moving Services in Dubai: card "Furniture Storage in Dubai" | ServicesSection > ServiceCard image | 4:3 | 384 | real (unrelated stock landscape) | S-STORE |
| 118 | Home | How to Choose the Best Movers and Packers in Dubai | ContentGrid image | 4:3 | 460 | real | E-CREW |
| 119 | Home | Movers and Packers Across Dubai | ContentGrid image | 4:3 (file is 16:9, cover-cropped) | 460 | real | E-TRUCK |
| 120 | Home | Moving Across the UAE | ImageTextOverlap image | 1:1 (file is 4:3, cover-cropped) | 560 | real | E-CREW |
| 121 | Home | Blog cards: "Dubai Moving Checklist" | BlogCards image (lib/blog.ts) | 4:3 | 360 | real | E-CREW |
| 122 | Home | Blog cards: "Building NOC and Moving Permit Guide" | BlogCards image (lib/blog.ts) | 4:3 | 360 | real | E-TRUCK |
| 123 | Home | Blog cards: "How to Prepare for an Apartment Move" | BlogCards image (lib/blog.ts) | 4:3 | 360 | real | SH-CUTOUT |
| 124 | All pages (global footer) | Footer call-to-action band | next/image in Footer | 4:3 (600×448 file, 320px wide) | 320 | real (does not match livery) | SH-CUTOUT |

## Optional recommendations (not counted)

- **Open Graph image:** none of the pages sets `openGraph.images`. One 1200×630 share image per page type (home, service, location, company) would give social links a preview. Reuse the truck photo (E-TRUCK) as the Home and service-page default.
- **Service-page heroes:** all seven currently use the same photo. Using each service's own image (S-*), as planned here, removes the repetition without adding files.
- **Location "Operations" slots:** these now reuse shared images (service lift, gated entrance, padded furniture, furniture dismantling). If you want fully area-specific photos, add one unique 4:3 image each for Sharjah, Abu Dhabi, Ras Al Khaimah and Fujairah (4 more images).
- **Slot ratios:** the code uses 16:9, 4:3, 3:2, 1:1 and 4:5. Moving the 3:2 service-page slots to 4:3 would remove one ratio, but that changes layout code and is out of scope here.
- **Dual-ratio slots:** three slots change ratio at the desktop breakpoint (3:2 → 4:5 and 3:2 → 1:1). A fixed ratio would make the images easier to compose.
- **Contact page and Privacy:** no image slots. The Contact quote section is form-only by design.
