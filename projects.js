// Five selected projects followed by three earlier works. Keep the archive and chapter order in sync.
// The three sizes are full width, full height and the largest inline width.
const dimensions = {
  'pack-00': [3000, 3000, 1920],
  'pack-01': [3000, 3000, 1920],
  'pack-03': [3000, 3000, 1920],
  'pack-06': [5000, 3333, 1920],
  'pack-08': [3000, 3000, 1920],
  'pack-09': [3000, 3000, 1920],
  'pack-11': [3000, 3000, 1920],
  'pack-12': [5000, 3333, 1920],
  'stack-left': [4615, 4616, 1920],
  'stack-right': [4238, 4238, 1920],
  'stack-stair': [5000, 4000, 1920],
  'aau-street': [3840, 2880, 1920],
  'aau-section-a': [7600, 3891, 2304],
  'aau-site': [3000, 2250, 1920],
  'aau-viaduct': [4032, 3024, 1920],
  'aau-profile': [4032, 3024, 1920],
  'aau-park': [3840, 2970, 1920],
  'aau-court': [2030, 2436, 1920],
  'aau-plan-01': [5600, 4200, 2304],
  'aau-plan-02': [6400, 4800, 2304],
  'aau-plan-03': [5600, 4200, 2304],
  'aau-plan-08': [6400, 4800, 2304],
  'aau-common': [3840, 2956, 1920],
  'aau-bedroom': [3634, 2725, 1920],
  'aau-unit-a': [5224, 5600, 2304],
  'aau-unit-b': [5224, 5600, 2304],
  'aau-section-b': [7600, 3891, 2304],
  'aau-section-c': [7600, 3891, 2304],
  'aau-wall': [5600, 5091, 2304],
  'aau-detail': [5134, 5600, 2304],
  'aau-landing': [3000, 2250, 1920],
  'aau-columns': [5712, 4284, 1920],
  'aau-undercroft': [5712, 4284, 1920],
  'aau-entry': [4284, 5712, 1920],
  'aau-nolli': [5600, 5335, 2304],
  'ica-street': [1060, 1484, 1060],
  'ica-vertical': [4167, 4167, 2304],
  'stack-locking': [5000, 5000, 2304],
  'ica-wrap': [4167, 4167, 2304],
  'ica-core': [6250, 6250, 2304],
  'ica-stack': [6250, 6250, 2304],
  'ica-joints': [4167, 4167, 2304],
  'ica-sections': [7600, 3931, 2304],
  'ica-stair': [3000, 3000, 1920],
  'ica-atrium': [3000, 3000, 1920],
  'ica-plan-02': [4800, 4800, 2304],
  'ica-plan-09': [4800, 4800, 2304],
  'ica-corner': [3000, 2000, 1920],
  'ica-landings': [3000, 2142, 1920],
  'ica-model': [3000, 2143, 1920],
  'library-entrance': [1536, 994, 1536],
  'library-inside': [2550, 3300, 2304],
  'library-outside': [5100, 3300, 2304],
  'library-form': [7200, 3600, 2304],
  'library-plan-01': [5600, 3734, 2304],
  'library-plan': [5600, 3734, 2304],
  'library-plan-lower': [5400, 3600, 2304],
  'library-axon': [10800, 7200, 2304],
  'library-reading': [1103, 1426, 1103],
  'library-section': [8100, 2700, 2304],
  'library-elevation': [7600, 2534, 2304],
  'library-street': [7200, 3600, 2304],
  'fantova-court': [1254, 1254, 1254],
  'fantova-map': [6107, 5033, 2304],
  'fantova-village': [8024, 5506, 2304],
  'fantova-geometry': [4397, 1951, 2304],
  'fantova-structure': [2951, 1884, 2304],
  'fantova-plan': [7200, 4913, 2304],
  'fantova-section': [7400, 1668, 2304],
  'fantova-model': [3000, 2250, 1920],
  'fantova-terrace': [1081, 1455, 1081],
  'fantova-pool': [1052, 1495, 1052],
  'fantova-cover': [3261, 1406, 1920],
  'arlington-stair': [3000, 3000, 1920],
  'arlington-model': [4600, 1581, 1920],
  'arlington-axon-01': [5200, 3715, 2304],
  'arlington-axon-02': [5200, 3715, 2304],
  'arlington-axon-03': [5200, 3715, 2304],
  'arlington-plan-01': [5200, 3178, 2304],
  'arlington-plan-02': [5200, 3178, 2304],
  'arlington-plan-03': [5200, 3178, 2304],
  'arlington-section': [5200, 2295, 2304],
  'arlington-shelves': [3000, 3000, 1920],
  'arlington-table': [2963, 2963, 1920],
  'house-court': [3000, 2500, 1920],
  'house-plan-01': [6400, 1891, 2304],
  'house-plan-02': [6400, 1891, 2304],
  'house-plan-03': [6400, 1891, 2304],
  'house-section-long': [6400, 2001, 2304],
  'house-section-short': [6400, 2001, 2304],
  'house-garden': [3000, 1586, 1920],
  'assembly-night': [3000, 2250, 1920],
  'assembly-pattern': [2250, 3000, 1920],
  'assembly-cut': [2250, 3000, 1920],
  'assembly-lift': [2250, 3000, 1920],
  'assembly-fit': [3000, 3000, 1920],
  'assembly-interior': [3000, 2250, 1920]
};

const projects = [
  {
    id:'aau-callowhill', title:'AAU Callowhill',
    subtitle:'Housing at the Rail Park',
    program:'Housing and Adaptive Reuse',
    term:'Fall 2026', site:'Philadelphia, PA', instructor:'Cameron Wu',
    lead:'A public stair brings the Rail Park into the courtyard of a converted school.',
    intro:'The proposal turns the Callowhill Street building shared by Asian Americans United and the Folk Arts–Cultural Treasures Charter School into housing. Two residential wings follow the existing column grid and curve around an oval courtyard.',
    section:1,
    images:[
      ['aau-street', 'Renderings', 'Callowhill Street / Looking up', 'Looking up the curved corner of a precast screen against the sky.'],
      ['aau-section-a', 'Drawings', 'Section A / From street to park', 'Long section through the courtyard stair, the apartments and the raised viaduct.'],
      ['aau-site', 'Models', 'Site model', 'A white model of the building set between the surrounding blocks and the viaduct.'],
      ['aau-viaduct', 'Models', 'Site model / Along the viaduct', 'Seen from above, the planted viaduct bends past the two wings of the housing.'],
      ['aau-profile', 'Models', 'Site model / Across the park', 'A low view along the viaduct picks out the gap between the two wings.'],
      ['aau-park', 'Renderings', 'Rail Park / The approach', 'A curving path through tall grasses leads toward the rounded corner of the housing at the Rail Park.'],
      ['aau-court', 'Renderings', 'Courtyard / Looking up', 'From the court the concrete panels turn inward around an opening to the sky.'],
      ['aau-plan-01', 'Drawings', 'Floor plan 01 / Food court', 'Food counters turn around the open court on the street level.'],
      ['aau-plan-02', 'Drawings', 'Floor plan 02 / Park connection', 'Second-floor plan of the fan-shaped stair and oval court.'],
      ['aau-plan-03', 'Drawings', 'Floor plan 03 / Shared rooms', 'Tables, sofas and a long shared room line the third floor beside the court.'],
      ['aau-plan-08', 'Drawings', 'Floor plan 08 / Upper apartments', 'Eighth-floor plan of the apartments wrapping the courtyard.'],
      ['aau-common', 'Renderings', 'Community room / Reading corner', 'Children sit on rugs in front of the low windows. A deep upholstered seat fits into the wall of shelves.'],
      ['aau-bedroom', 'Renderings', 'Bedroom / Built-in desk', 'Daylight reaches a timber desk through an opening in the screen.'],
      ['aau-unit-a', 'Drawings', 'Apartment A / Straight bay', 'The kitchen and living room run alongside the bedroom in a rectangular apartment.'],
      ['aau-unit-b', 'Drawings', 'Apartment B / Curved corner', 'A round dining table sits beside the curved windows of the end apartment.'],
      ['aau-section-b', 'Drawings', 'Section B / Courtyard, stair and food court', 'Cross section through the rising edge of the housing above the public stair.'],
      ['aau-section-c', 'Drawings', 'Section C / Apartments and viaduct', 'Stacked apartments face the viaduct across the sloping edge of the screen.'],
      ['aau-wall', 'Drawings', 'Wall section / Roof and facade', 'A wall section and key elevation locate the precast panels at the roof and eighth floor.'],
      ['aau-detail', 'Drawings', 'Panel tie / Section and plan', 'Two enlarged drawings show the channel, threaded rod and plate behind a precast panel.'],
      ['aau-landing', 'Models', 'Physical model / 1:96', 'View from the park path toward the courtyard and its two curved wings.'],
      ['aau-columns', 'Models', 'Physical model / The viaduct', 'The park deck rises on narrow piers in front of the curved screen.'],
      ['aau-undercroft', 'Models', 'Physical model / At street level', 'The screen steps up to reveal a row of columns and the space beneath the apartments.'],
      ['aau-entry', 'Models', 'Physical model / Court entrance', 'Small figures stand at the foot of the stair, between a tree and the curved facade.'],
      ['aau-nolli', 'Drawings', 'Nolli plan / Callowhill', 'A figure-ground plan locates the open court within the blocks of Callowhill.']
    ]
  },
  {
    id:'stacked-and-packed', title:'Stacked & Packed',
    subtitle:'Packaging as a Spatial System',
    program:'Space / Concept Design', term:'Fall 2024', instructor:'Andrew Holder',
    lead:'A horizontal strip locks boxes together and doubles as a floor.',
    intro:'An early study used interlocking pieces to hold a tape measure in its box. As the package is opened and disassembled, its structure becomes a spatial mechanism.',
    section:12,
    images:[
      ['stack-stair','Models','Stair study / Physical model','The lower edge of a white enclosure steps up to expose two flights and a landing.'],
      ['pack-00','Models','01 / Container','The measuring tape runs across the face of the closed container.'],
      ['pack-01','Models','02 / Pull','A hand pulls the strip to the left.'],
      ['pack-03','Models','03 / Open','The front of the container swings to the right.'],
      ['pack-06','Models','04 / Outer shell','The folded shell rests beside the inner assembly.'],
      ['pack-08','Models','05 / Lift','A hand lifts the small cap from the top of the assembly.'],
      ['pack-09','Models','06 / Unfold','The long sides of the support begin to fold away from the centre.'],
      ['pack-11','Models','07 / Separate','The upper assembly lifts clear of the tape measure in its base.'],
      ['pack-12','Models','08 / Upper and lower supports','The two halves stand side by side with the tape measure exposed.'],
      ['stack-left','Models','Section model / First half','The opened model exposes the upper flight of stairs at the left and the depth of the landings.'],
      ['stack-right','Models','Section model / Second half','A straight run of steps rises from the lower edge of the opposite half of the model.'],
      ['ica-vertical', 'Drawings', 'Stair study / Uprights', 'A set of vertical plates slots into the notches in the base.'],
      ['stack-locking','Drawings','Stair study / Horizontal locking','Axonometric diagram showing the horizontal elements that slot between upright pieces in the stair study.'],
      ['ica-wrap', 'Drawings', 'Stair study / Enclosure', 'A dotted shell wraps the upper half of the assembly.']
    ]
  },
  {
    id:'packaging-the-exhibition', title:'Packaging the Exhibition',
    subtitle:'An Extension of the Institute of Contemporary Art',
    program:'Museum Extension', term:'Fall 2024', instructor:'Andrew Holder',
    lead:'A stair climbs through the gaps between stacked galleries.',
    intro:'Each gallery occupies a separate box. The boxes stack around the existing core of the ICA, leaving space for stairs and landings. A diagonal cut in the metal enclosure exposes the concrete structure to the street.',
    section:4,
    images:[
      ['ica-street', 'Renderings', 'Street corner', 'A diagonal opening in the metal cladding reveals the structure of the ICA extension.'],
      ['ica-core', 'Drawings', 'Museum / Existing core', 'The existing core and the circulation path at ground level are isolated in an axonometric drawing.'],
      ['ica-stack', 'Drawings', 'Museum / Stacked rooms', 'The stacked rooms of the museum surround a new vertical structure.'],
      ['ica-joints','Drawings','Museum / Enclosure and joints','Red lines follow the flights and landings of the museum proposal within its enclosure.'],
      ['ica-sections', 'Drawings', 'Sections A and B', 'Two sections trace stairs and bridges between stacked galleries.'],
      ['ica-stair', 'Renderings', 'Eighth-floor stair', 'A flight of stairs rising between a timber wall and a tall gallery.'],
      ['ica-atrium', 'Renderings', 'Looking up', 'Looking up through the tall daylight opening between the galleries.'],
      ['ica-plan-02', 'Drawings', 'Floor plan 02 / Around the core', 'Second-floor plan with stairs along the two outer walls.'],
      ['ica-plan-09', 'Drawings', 'Floor plan 09 / At the upper gallery', 'Ninth-floor plan with facing stairs and a terrace.'],
      ['ica-corner', 'Models', 'Street corner', 'Street view of the assembled white museum model against black.'],
      ['ica-landings', 'Models', 'Stair and landings', 'Detail of exposed flights and landings in the physical model.'],
      ['ica-model', 'Models', 'Physical model / Open section', 'Two halves of the model opened to show the galleries and stairs.']
    ]
  },
  {
    id:'bubble-library', title:'Bubble Library',
    subtitle:'A Library for the Neighborhood',
    program:'Public Library', term:'Spring 2026', instructor:'AMAA',
    lead:'A curved reading room leaves space for a neighborhood park.',
    intro:'The library gathers stacks, study spaces and stepped seating inside an oval wall. A few rectangular rooms project beyond it. Their windows give readers a view across the park or a glimpse of sky.',
    section:9,
    images:[
      ['library-entrance', 'Renderings', 'Park entrance', 'A visitor approaches the curved library wall beneath a projecting window.'],
      ['library-inside', 'Drawings', 'Collage / Inside', 'Blue figures gather inside a dark curved room with a cutout opening.'],
      ['library-outside', 'Drawings', 'Collage / Outside', 'Dark ovals overlap a section through the trees and paths of the park.'],
      ['library-form', 'Drawings', 'Form studies / Six steps', 'Six axonometric studies follow the changes to the oval volume and the rooms crossing its edge.'],
      ['library-plan-01', 'Drawings', 'Site and ground floor', 'The oval library sits within a triangular park, with paths following its curved perimeter.'],
      ['library-plan', 'Drawings', 'Reading floor plan', 'Oval reading floor crossed by rectangular rooms and stepped seating.'],
      ['library-plan-lower', 'Drawings', 'Lower level / Stacks and stair', 'Below the oval room, two short wings meet at a stair and a lift.'],
      ['library-axon', 'Drawings', 'Axonometric / Park and rowhouses', 'An aerial drawing of the library and its triangular park set between rows of houses.'],
      ['library-reading', 'Renderings', 'Reading room', 'Readers sit on the timber steps between bookshelves in the library.'],
      ['library-section', 'Drawings', 'Section', 'Section through the park, the reading room and its stepped shelving.'],
      ['library-elevation', 'Drawings', 'Park elevation', 'Projecting rooms break the parallel lines of the curved library wall.'],
      ['library-street', 'Drawings', 'Street elevation', 'The library follows the incline of the street beside a neighboring house.']
    ]
  },
  {
    id:'fantova-nexus', title:'Fantova Nexus',
    subtitle:'An Artists’ Retreat in La Puebla de Fantova',
    program:'Exhibition and Lodging', site:'La Puebla de Fantova, Spain',
    lead:'A detour from the village trail leads into a courtyard beneath two folded roofs.',
    intro:'The path passes through an exhibition hall and opens onto the court. Artists’ studios and guest rooms line the quieter edges of the site. From the shade of the canopies, visitors look back across the valley.',
    section:6,
    images:[
      ['fantova-court', 'Renderings', 'The sunken court', 'A sunken court and pool framed by the two folded roofs, with a village beyond.'],
      ['fantova-map', 'Drawings', 'Site plan / La Puebla de Fantova', 'A map of the village traces a route from the streets to the dark outline of the retreat on the hillside.'],
      ['fantova-village', 'Drawings', 'Landscape axonometric / Village and trail', 'A colored aerial drawing shows paths from the village houses to two canopies at the edge of the settlement.'],
      ['fantova-geometry', 'Drawings', 'Form diagram / From cube to cluster', 'Cuts divide a cube into a set of angular pieces. The pieces repeat around open centers.'],
      ['fantova-structure', 'Drawings', 'Canopy system / Panels and frame', 'An exploded drawing separates the solar panels, support frame, shades and columns of the canopy.'],
      ['fantova-plan', 'Drawings', 'Floor plan / The approach to the court', 'A stair on the central axis leads to an oval court, with groups of rooms along either side.'],
      ['fantova-section', 'Drawings', 'Section through the central hall', 'Long section of the central hall, sunken court and roofs following the slope.'],
      ['fantova-model', 'Models', 'Physical model / Roofs and terrain', 'A white folded roof model rests on layers of contoured board.'],
      ['fantova-terrace', 'Renderings', 'The terrace', 'The open terrace beneath the folded canopy.'],
      ['fantova-pool', 'Renderings', 'The pool', 'Light falls across the steps and water beneath the roof panels.'],
      ['fantova-cover', 'Models', 'Physical model / Along the colonnade', 'A low view across stepped timber contours shows the slender columns supporting the white folded canopy.']
    ]
  },
  {
    id:'arlington-library', title:'Arlington Library',
    subtitle:'Reframing the Public Library',
    program:'Library Renovation', site:'Brooklyn, NY', instructor:'Calvert Wright',
    lead:'An open stair brings the library’s three floors into view from the former basement.',
    intro:'The proposal lowers the raised garden to street level and extends the atrium down to the lowest floor. People can gather here, browse the main collection one level up, or climb to quieter study spaces at the top.',
    section:8,
    images:[
      ['arlington-stair','Models','Model / Stair landing','Sunlight falls on the open stair beside the curved shelves in the library model.'],
      ['arlington-model','Models','Section model / Across the atrium','A long cut through the model shows three levels of shelves and an open stair beside a tree.'],
      ['arlington-axon-01','Drawings','01 / Existing library','Axonometric view of the existing branch and its raised entrance.'],
      ['arlington-axon-02','Drawings','02 / Garden level','The change in the garden level shown against the existing facade.'],
      ['arlington-axon-03','Drawings','03 / Bookcase and atrium','A cutaway reveals the bookcase and atrium within the existing walls.'],
      ['arlington-plan-01','Drawings','Floor 01 / Gathering space','Plan of tables, seating, the garden entrance and the broad first flight.'],
      ['arlington-plan-02','Drawings','Floor 02 / Main collection','The collection and open stair meet at the edge of the atrium.'],
      ['arlington-plan-03','Drawings','Floor 03 / Study rooms','Upper plan with study tables overlooking the central space.'],
      ['arlington-section','Drawings','Section A / Library and garden','Section through the tree, open stair and bookcase in the library.'],
      ['arlington-shelves','Models','Model / A view through the stacks','Looking past the bookcase to the stair and the landings across the atrium.'],
      ['arlington-table','Models','Model / At the reading table','Small stools line a long table alongside the shelves, with the stair in the distance.']
    ]
  },
  {
    id:'house-between-garden', title:'House Between Garden',
    subtitle:'A Light-Driven Townhouse Renovation in Brooklyn',
    program:'Townhouse Renovation', site:'Brooklyn, NY', instructor:'Calvert Wright',
    lead:'A courtyard brings daylight to the middle of a narrow house.',
    intro:'The living room and dining room face each other across a planted court. A second garden runs along the side of the house, bringing light to the kitchen and the stair. Upstairs, the rooms draw back from the shared spaces below.',
    section:4,
    images:[
      ['house-court','Renderings','Kitchen / Side garden','View across a timber dining table to the kitchen and a narrow garden at the right.'],
      ['house-plan-01','Drawings','Floor 01 / Living and dining','Plan of the courtyard between the living and dining rooms, with a garden along one side.'],
      ['house-plan-02','Drawings','Floor 02 / Bridge','A bridge runs beside the courtyard and links the upper rooms.'],
      ['house-plan-03','Drawings','Floor 03 / Roof terrace','Roof terrace with a seating area and a tree visible in the courtyard below.'],
      ['house-section-long','Drawings','Section A / Along the courtyard','Long section through the house with a tree between the two groups of rooms.'],
      ['house-section-short','Drawings','Sections B and C / Across the house','Two cross sections show how the stair and the courtyard fit within the narrow site.'],
      ['house-garden','Renderings','Interior study / From the living room','A view along the side garden and past the stair to the room across the court.']
    ]
  },
  {
    id:'assembly', title:'Assembly',
    subtitle:'A Screen for a Retail Storefront',
    program:'Built Installation', collaborator:'Yanlong Huang',
    lead:'The outlines of ceramic vessels become openings in a storefront screen.',
    intro:'The brief called for a way to screen a large glass facade without applying graphics to the glass. We cut the profiles into panels set behind the glazing. Each opening frames a small piece of the street.',
    section:5,
    images:[
      ['assembly-night','Photographs','From the street / After dark','Light traces tilted vessel shapes across the storefront at night.'],
      ['assembly-pattern','Photographs','01 / Layout','A long panel with a curved cutout lies across the workshop floor.'],
      ['assembly-cut','Photographs','02 / Cut profiles','Stacked panels in the workshop reveal the stepped edges of a curved opening.'],
      ['assembly-lift','Photographs','03 / Lifting a panel','The installation team holds a cut panel upright beside the storefront.'],
      ['assembly-fit','Photographs','On site / Upper row','A worker on a ladder adjusts an upper panel above the lower row of openings.'],
      ['assembly-interior','Photographs','From inside / Looking out','The screen spans two rows of windows, with glimpses of the street through the cutouts.']
    ]
  }
];

const num = n => String(n).padStart(2,'0');
const originalPNGs = new Set(['aau-plan-02','aau-plan-08','aau-section-a','aau-section-b','ica-sections',
  'aau-nolli','aau-plan-01','aau-plan-03','aau-section-c','aau-unit-a','aau-unit-b','aau-wall','aau-detail',
  'library-plan-01','library-plan-lower','library-elevation','library-axon',
  'ica-plan-02','ica-plan-09','library-plan','library-section','fantova-section']);
const originalJPGs = new Set(['aau-park','aau-court','aau-common']);
// Non-destructive framing in source pixels for the project, archive and viewer.
const frames = {
  'aau-park': {left:1106.5, top:50.7, width:2360.4, height:2836.4}
};
projects.forEach((p,i) => {
  p.number = num(i+1);
  p.images = p.images.map(([id,type,caption,alt]) => {
    const [width,height,inline] = dimensions[id];
    const frame=frames[id];
    const ratio=frame ? frame.width/frame.height : width/height;
    const cropStyle=frame ? [
      'position:absolute', 'max-width:none',
      'left:'+(-100*frame.left/frame.width)+'%', 'top:'+(-100*frame.top/frame.height)+'%',
      'width:'+(100*width/frame.width)+'%', 'height:'+(100*height/frame.height)+'%'
    ].join(';') : '';
    const base = 'assets/' + id;
    const src = base + (originalPNGs.has(id) ? '.png' : originalJPGs.has(id) ? '.jpg' : '.webp');
    return {
      id, type, project:p.title, projectId:p.id, caption, alt, width, height, inline, src, frame, ratio, cropStyle,
      preview: inline < width ? base+'-lg.webp' : src,
      small:base+'-sm.webp'
    };
  });
});
const allImages = projects.flatMap(p => p.images);
