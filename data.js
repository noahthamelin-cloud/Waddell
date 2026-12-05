/* Michael Waddell · Edmonton Home Blueprint · content and data
   Everything a person reads on the page lives here: questions, areas, listings, reviews, result copy.
   Copy rules: Michael speaks in first person. No em dashes. No invented numbers.
   AREA NOTES ("friend") ARE DRAFTS FOR MICHAEL TO EDIT before this goes public. */
window.WB = {
  site: "waddell",
  agent: {
    name: "Michael Waddell",
    brokerage: "REAL Broker",
    phone: "780-906-5634",
    phoneRaw: "17809065634",
    email: "info@michaelwaddell.ca",
    website: "https://www.michaelwaddell.ca",
    searchUrl: "https://www.michaelwaddell.ca/listing-search",
    bookingUrl: "",            // Calendly or similar. Empty = "Book a call" opens a text to Michael instead.
    showGuides: true           // flip to true once the rebuilt guides are in /guides/
  },
  proof: [["1,000+", "Homes sold"], ["237", "Five-star reviews"], ["12+", "Years helping families like yours"]],

  /* ---------- Questions ---------- */
  start: {
    id: "path", q: "What are you planning?", opts: [
      ["buy", "I'm buying"],
      ["sell", "I'm selling"],
      ["both", "Both. I need to sell and buy"]
    ]
  },
  questions: {
    from: { q: "Where are you coming from?", opts: [
      ["local", "I already live in the Edmonton area"], ["ab", "Somewhere else in Alberta"],
      ["prov", "Another province"], ["intl", "Another country"]] },
    who: { q: "Who's moving in with you?", opts: [
      ["solo", "Just me"], ["two", "The two of us"], ["kids", "Kids at home"], ["multi", "Kids, plus parents or extended family"]] },
    kids: { q: "How old are the kids?", show: a => a.who === "kids" || a.who === "multi", opts: [
      ["little", "Little ones, under 5"], ["school", "School age"], ["teens", "Teenagers"], ["mix", "A mix of ages"]] },
    pets: { q: "Any pets moving with you?", opts: [
      ["none", "No pets"], ["dog", "A dog"], ["bigdog", "A big dog, or more than one"], ["cat", "Cats or small pets"]] },
    sat: { q: "What does a good Saturday look like for you?", opts: [
      ["walk", "Walking to coffee and the market"], ["quiet", "Kids on bikes on a quiet crescent"],
      ["space", "Space to spread out: a big yard and a big garage"], ["urban", "Downtown, close to everything"],
      ["trails", "Out on the trails and the river valley"]] },
    zone: { q: "Where do you spend most weekdays?", opts: [
      ["central", "Downtown or central"], ["south", "South side (Nisku, Leduc, the airport)"],
      ["west", "West end (Acheson, Spruce Grove)"], ["north", "North or northeast (the Industrial Heartland)"],
      ["wfh", "I work from home, or out of town (camp or rotation)"]] },
    type: { q: "What kind of home do you picture?", opts: [
      ["house", "A house of my own"], ["duplex", "A half duplex or townhouse"], ["condo", "A condo"], ["unsure", "Not sure yet. Help me figure it out"]] },
    era: { q: "New or established?", opts: [
      ["new", "Brand new, in a newer community"], ["established", "Established, with big trees and a bigger lot"],
      ["character", "An older character home with some charm"], ["any", "No preference"]] },
    must: { q: "Pick up to three must-haves", multi: 3, opts: [
      ["garage", "Attached garage"], ["yard", "A real backyard"], ["suite", "Room for a basement suite later"],
      ["parking", "Room for the truck and trailer"], ["school", "Walk to school"], ["bungalow", "Main-floor living (bungalow)"], ["office", "A home office"],
      ["lock", "Low maintenance, lock and leave"]] },
    schools: { q: "Do schools factor in?", opts: [
      ["no", "Not really"], ["public", "Yes, public"], ["catholic", "Yes, Catholic"], ["french", "Yes, French immersion"], ["yes", "Yes, not sure which yet"]] },
    price: { q: "Roughly what price range are you thinking?", help: "This just keeps my suggestions realistic.", opts: [
      ["b1", "Under $300k"], ["b2", "$300k to $450k"], ["b3", "$450k to $600k"], ["b4", "$600k to $800k"], ["b5", "$800k and up"]] },
    when: { q: "When would you like to be moved in?", opts: [
      ["3", "In the next 3 months"], ["6", "3 to 6 months"], ["12", "6 to 12 months"], ["explore", "I'm just getting a feel for things"]] },

    s_area: { q: "Where's your home?", opts: [
      ["central", "Central Edmonton"], ["south", "South Edmonton"], ["west", "West Edmonton"], ["north", "North or northeast Edmonton"],
      ["stalbert", "St. Albert"], ["sherwood", "Sherwood Park"], ["spruce", "Spruce Grove or Stony Plain"],
      ["beaumont", "Beaumont"], ["leduc", "Leduc"], ["fortsask", "Fort Saskatchewan"], ["other", "Somewhere else"]] },
    s_type: { q: "What kind of home is it?", opts: [
      ["house", "A house"], ["duplex", "A half duplex or townhouse"], ["condo", "A condo"], ["acreage", "An acreage"]] },
    s_why: { q: "What's got you thinking about selling?", opts: [
      ["space", "We need more space"], ["down", "Time to downsize"], ["move", "Moving out of the city or province"],
      ["life", "A life change"], ["curious", "Just curious what it's worth"]] },
    s_cond: { q: "How would you describe it today?", opts: [
      ["ready", "Move-in ready and updated"], ["dated", "Good shape, a bit dated"], ["work", "Needs some work"], ["lots", "Needs a lot of work"]] },
    s_rpr: { q: "Do you have your Real Property Report?", help: "It's the survey of your lot. It usually comes in the legal package from when you bought.", opts: [
      ["yes", "Yes"], ["no", "No"], ["unsure", "Not sure"], ["condo", "It's a condo"]] },
    s_eval: { q: "Has anyone looked at your home's value lately?", opts: [
      ["recent", "Yes, in the last 6 months"], ["while", "A while ago"], ["never", "Never"]] },
    s_worry: { q: "What worries you most about selling?", opts: [
      ["price", "Pricing it right"], ["prep", "Getting it ready for showings"], ["timing", "Timing it with my next move"],
      ["showings", "Living through showings"], ["paper", "The paperwork"]] },
    s_when: { q: "When are you hoping to sell?", opts: [
      ["3", "In the next 3 months"], ["6", "3 to 6 months"], ["12", "6 to 12 months"], ["explore", "Just curious for now"]] },
    x_order: { q: "Which worries you more?", opts: [
      ["sellfirst", "Selling before I've found the next place"], ["buyfirst", "Buying before mine has sold"], ["both", "Honestly, both"]] }
  },
  paths: {
    buy:  ["from", "who", "kids", "pets", "sat", "zone", "type", "era", "must", "schools", "price", "when"],
    sell: ["s_area", "s_type", "s_why", "s_cond", "s_rpr", "s_eval", "s_worry", "s_when"],
    both: ["s_area", "s_type", "s_why", "s_cond", "s_eval", "who", "kids", "pets", "sat", "zone", "type", "era", "must", "schools", "price", "x_order", "when"]
  },

  /* Small photo + a line from Michael under some questions. img = file in /assets/img/. */
  qPhotos: {
    sat:     { img: "tub", pos: "center 40%", line: "Saturdays are for family. And now and then, for testing out a client's new tub." },
    type:    { img: "plans", pos: "center 30%", line: "Floor plans tell you more than listing photos ever will. I'll walk you through any you're curious about." },
    must:    { img: "door", pos: "center 20%", line: "Your must-haves steer everything. I keep them in front of us the whole way." },
    when:    { img: "kitchen", pos: "50% 40%", line: "I've been doing this for 12 years. Whatever your timeline, we'll make it work." },
    s_cond:  { img: "plans", pos: "center 30%", line: "Most of what buyers notice is cheap to fix. I'll tell you what's worth doing and what isn't." },
    s_worry: { img: "tub", pos: "center 40%", line: "Whatever's on your mind, ask me. I'd rather you worry out loud than on your own." },
    s_when:  { img: "kitchen", pos: "50% 40%", line: "12 years of doing this, and your timeline is still the one that matters." },
    x_order: { img: "door", pos: "center 20%", line: "Lining up a sale and a purchase is my favourite puzzle." }
  },

  /* ---------- Areas ----------
     life: walk quiet space urban trails · zones: central south west north · types: house duplex condo acreage
     era: new established character · bands: b1..b5 (the price ranges each area realistically covers)
     town: true for places outside the City of Edmonton. friend = DRAFT note for Michael to edit. */
  areas: [
    { id: "downtown", name: "Downtown and Oliver", life: ["urban", "walk"], zones: ["central"], types: ["condo", "duplex"], era: ["established"], bands: ["b1", "b2", "b3"], tags: ["transit", "lock"],
      fit: "Condos and townhomes close to work, restaurants and the river valley.",
      friend: "If you want to walk to dinner and skip the commute, this is it. Buy the building as much as the unit. I always check the reserve fund and the parking before anything else." },
    { id: "strathcona", name: "Garneau, Old Strathcona and Ritchie", life: ["walk", "trails", "urban"], zones: ["central", "south"], types: ["house", "duplex", "condo"], era: ["character", "established"], bands: ["b1", "b2", "b3", "b4", "b5"], tags: ["transit", "school", "office"],
      fit: "Whyte Avenue, the farmers' market and character homes on tree-lined streets.",
      friend: "Some of the best streets in the city for walking. Older homes here are full of charm, so a good inspection matters more than usual." },
    { id: "highlands", name: "Highlands and Alberta Avenue", life: ["walk", "trails"], zones: ["central", "north"], types: ["house", "duplex"], era: ["character"], bands: ["b2", "b3", "b4"], tags: ["suite", "yard"],
      fit: "Character homes, big trees and the river valley edge, minutes from downtown.",
      friend: "Real character for the money, with a strong neighbourhood feel. Ask me which blocks I'd focus on, it can change street to street." },
    { id: "westmount", name: "Westmount, Glenora and Crestwood", life: ["walk", "trails", "quiet"], zones: ["central", "west"], types: ["house", "duplex"], era: ["established", "character"], bands: ["b3", "b4", "b5"], tags: ["yard", "school", "suite"],
      fit: "Mature trees, bigger lots and the river valley, close to downtown.",
      friend: "Established, quiet and close to everything. You'll see a lot of new infill next to older homes, and both can be great buys." },
    { id: "windermere", name: "Windermere and Ambleside", life: ["quiet", "walk"], zones: ["south", "west"], types: ["house", "duplex", "condo"], era: ["new"], bands: ["b3", "b4", "b5"], tags: ["garage", "office", "school"],
      fit: "Newer southwest homes with shopping and the Henday close by.",
      friend: "Newer builds, attached garages and everything you need nearby. Popular, so well-priced homes here don't wait around." },
    { id: "terwillegar", name: "Terwillegar and MacTaggart", life: ["quiet", "trails"], zones: ["south", "west"], types: ["house", "duplex"], era: ["established", "new"], bands: ["b3", "b4", "b5"], tags: ["garage", "yard", "school"],
      fit: "Family streets in the southwest, close to the river valley and Terwillegar Park.",
      friend: "A great fit for families who want trails and dog walks close to home. Lots of choice, so we can be picky." },
    { id: "summerside", name: "Summerside, Ellerslie and Walker", life: ["quiet"], zones: ["south"], types: ["house", "duplex"], era: ["new"], bands: ["b2", "b3", "b4"], tags: ["garage", "yard", "school"],
      fit: "Newer family communities on the south side, including a lake community.",
      friend: "Good value for a newer family home. Check the HOA fees and what they cover, they vary from one community to the next." },
    { id: "heritage", name: "Heritage Valley and Chappelle", life: ["quiet"], zones: ["south"], types: ["house", "duplex", "condo"], era: ["new"], bands: ["b2", "b3", "b4"], tags: ["garage", "school", "office"],
      fit: "Newer southwest communities with quick access to Leduc and the airport.",
      friend: "Great if you work south. Lots of newer homes, so resale and new builds end up competing, which can work in your favour." },
    { id: "millwoods", name: "Mill Woods", life: ["quiet"], zones: ["south", "central"], types: ["house", "duplex", "condo"], era: ["established"], bands: ["b1", "b2", "b3"], tags: ["transit", "parking", "bungalow", "suite", "school", "yard"],
      fit: "Established neighbourhoods, solid value and the LRT into downtown.",
      friend: "One of the best value plays in the city. Lots of bungalows and bigger lots, which makes it worth a look if a suite is on your list." },
    { id: "secord", name: "Secord, Rosenthal and Webber Greens", life: ["quiet"], zones: ["west"], types: ["house", "duplex"], era: ["new"], bands: ["b2", "b3", "b4"], tags: ["parking", "garage", "yard", "school"],
      fit: "Newer west-end family communities near the Henday.",
      friend: "Newer homes at a fair price, close to the west end and the Henday. A good spot to get more house for your money inside the city." },
    { id: "callingwood", name: "Callingwood and Lessard", life: ["quiet"], zones: ["west"], types: ["house", "duplex", "condo"], era: ["established"], bands: ["b1", "b2", "b3"], tags: ["parking", "bungalow", "yard", "school"],
      fit: "Established west-end streets close to West Edmonton Mall and transit.",
      friend: "Established and affordable, with a lot of bungalows and split levels. Good bones are out there if you don't mind some updating." },
    { id: "glastonbury", name: "Glastonbury and Granville", life: ["quiet", "trails"], zones: ["west"], types: ["house", "duplex"], era: ["new", "established"], bands: ["b3", "b4"], tags: ["garage", "yard", "school"],
      fit: "Family homes in the west end with parks and walking paths.",
      friend: "Quiet, family-friendly and easy to get around from. Homes here tend to be well kept." },
    { id: "griesbach", name: "Griesbach", life: ["quiet", "walk"], zones: ["north", "central"], types: ["house", "duplex", "condo"], era: ["new"], bands: ["b2", "b3", "b4", "b5"], tags: ["garage", "yard", "school"],
      fit: "A planned north-side community with a big mix of home styles and parks.",
      friend: "Lots of variety in one neighbourhood, from townhomes to bigger family houses. Fairly central for the north side." },
    { id: "castledowns", name: "Castle Downs and Chambery", life: ["quiet"], zones: ["north"], types: ["house", "duplex", "condo"], era: ["established", "new"], bands: ["b2", "b3", "b4"], tags: ["parking", "garage", "yard", "school"],
      fit: "North-side family neighbourhoods with good access to St. Albert Trail.",
      friend: "Solid family homes and good value on the north side. I sell a lot up here, so ask me what's coming up." },
    { id: "albany", name: "Albany and Rapperswill", life: ["quiet"], zones: ["north"], types: ["house", "duplex"], era: ["new"], bands: ["b2", "b3", "b4"], tags: ["garage", "yard"],
      fit: "Newer north-end communities right by the Henday.",
      friend: "Newer homes with garages and yards, quick onto the Henday. A smart pick if you work north or out in the Heartland." },
    { id: "clareview", name: "Clareview and Miller", life: ["quiet"], zones: ["north", "central"], types: ["house", "duplex", "condo"], era: ["established"], bands: ["b1", "b2", "b3"], tags: ["transit", "parking", "suite", "school", "bungalow"],
      fit: "Northeast neighbourhoods with good value and the LRT into downtown.",
      friend: "Good value with the train right there. A strong first-home area if you want a house without stretching." },
    { id: "meadows", name: "Laurel and the Meadows", life: ["quiet"], zones: ["south"], types: ["house", "duplex"], era: ["new"], bands: ["b2", "b3", "b4"], tags: ["garage", "yard", "school"],
      fit: "Southeast family communities with newer homes and parks.",
      friend: "Newer homes, lots of young families, and you're quick onto the Henday and down to the south end." },
    { id: "stalbert", name: "St. Albert", town: true, life: ["quiet", "trails", "walk"], zones: ["north", "west", "central"], types: ["house", "duplex", "condo"], era: ["established", "new"], bands: ["b3", "b4", "b5"], tags: ["parking", "garage", "yard", "school"],
      fit: "Its own city just northwest, with trails along the Sturgeon River.",
      friend: "I live here and I'm raising my girls here, so I'm biased. Great trails, great for families, and an easy drive into Edmonton." },
    { id: "sherwood", name: "Sherwood Park", town: true, life: ["quiet", "space"], zones: ["north", "central"], types: ["house", "duplex", "condo", "acreage"], era: ["established", "new"], bands: ["b3", "b4", "b5"], tags: ["parking", "garage", "yard", "school"],
      fit: "East of the city, close to the Industrial Heartland, with acreages nearby.",
      friend: "Popular with families and anyone working east. If you want an acreage feel without going too far, the land around here is worth a look." },
    { id: "spruce", name: "Spruce Grove and Stony Plain", town: true, life: ["quiet", "space"], zones: ["west"], types: ["house", "duplex", "acreage"], era: ["new", "established"], bands: ["b2", "b3", "b4"], tags: ["parking", "garage", "yard", "school"],
      fit: "West of the city, more space for your money, close to Acheson.",
      friend: "More house and more yard for the money. Easy if you work in the west end or out in Acheson." },
    { id: "beaumont", name: "Beaumont", town: true, life: ["quiet"], zones: ["south"], types: ["house", "duplex"], era: ["new"], bands: ["b3", "b4"], tags: ["parking", "garage", "yard", "school"],
      fit: "A small-town feel just southeast, close to Nisku and the airport.",
      friend: "Small-town feel, newer homes, and close to Nisku and the south side. Families love it." },
    { id: "leduc", name: "Leduc", town: true, life: ["quiet", "space"], zones: ["south"], types: ["house", "duplex", "acreage"], era: ["new", "established"], bands: ["b2", "b3", "b4"], tags: ["parking", "garage", "yard"],
      fit: "South of the city by the airport and Nisku, with good value.",
      friend: "If you work at the airport or in Nisku, the commute is hard to beat, and you get good value." },
    { id: "fortsask", name: "Fort Saskatchewan", town: true, life: ["quiet", "trails"], zones: ["north"], types: ["house", "duplex"], era: ["new", "established"], bands: ["b2", "b3", "b4"], tags: ["parking", "garage", "yard"],
      fit: "Northeast, right by the Industrial Heartland, on the river.",
      friend: "A good fit if you work in the Heartland. Quieter pace, river trails, and solid value." }
  ],

  /* ---------- Michael's current listings (from michaelwaddell.ca/featured-properties, 2026-12-05) ---------- */
  listings: [
    { addr: "17815 111 St NW", hood: "Chambery", area: "castledowns", zone: "north", price: 659000, beds: 5, baths: 4, sqft: 2179, built: 2005, type: "house", label: "Detached",
      url: "https://www.michaelwaddell.ca/listings/view/786299/edmonton/chambery/17815-111-st-nw" },
    { addr: "643 Albany Wy NW", hood: "Albany", area: "albany", zone: "north", price: 539900, beds: 3, baths: 3, sqft: 1901, built: 2012, type: "house", label: "Detached",
      url: "https://www.michaelwaddell.ca/listings/view/783403/edmonton/albany/643-albany-wy-nw" },
    { addr: "#206, 10842 107 St NW", hood: "Central McDougall", area: "downtown", zone: "central", price: 75000, beds: 1, baths: 1, sqft: 720, built: 1980, type: "condo", label: "Apartment",
      url: "https://www.michaelwaddell.ca/listings/view/780696/edmonton/central-mcdougall/206-10842-107-st-nw" },
    { addr: "#202, 10330 113 St NW", hood: "Wîhkwêntôwin", area: "downtown", zone: "central", price: 124900, beds: 3, baths: 2, sqft: 956, built: 1973, type: "condo", label: "Apartment",
      url: "https://www.michaelwaddell.ca/listings/view/779972/edmonton/wihkwentowin/202-10330-113-st-nw" },
    { addr: "15213 49A St NW", hood: "Miller", area: "clareview", zone: "north", price: 399900, beds: 2, baths: 3, sqft: 1199, built: 2002, type: "house", label: "Detached",
      url: "https://www.michaelwaddell.ca/listings/view/761514/edmonton/miller/15213-49a-st-nw" },
    { addr: "#209, 10518 113 St NW", hood: "Queen Mary Park", area: "downtown", zone: "central", price: 219900, beds: 2, baths: 2, sqft: 829, built: 2010, type: "condo", label: "Apartment",
      url: "https://www.michaelwaddell.ca/listings/view/755445/edmonton/queen-mary-park/209-10518-113-st-nw" }
  ],
  bandRange: { b1: [0, 300000], b2: [300000, 450000], b3: [450000, 600000], b4: [600000, 800000], b5: [800000, 1e9] },

  /* ---------- Real client words (from Michael's own guides). Swap in Google reviews when pulled. ---------- */
  reviews: [
    { for: ["sell", "both"], who: "Sold in 2 days", text: "Michael was amazing!! Absolute best realtor. He fought for us and we sold in 2 days over asking price! This guy knows what he's doing!" },
    { for: ["buy"], who: "First-time buyers", text: "As first time home buyers, Michael walked us through each step of the home buying process. He made it fun and exciting, while also maintaining professional and timely communication." },
    { for: ["both", "sell"], who: "Bought and sold with Michael", text: "Fantastic guy to work with, from buying to selling I have nothing but great things to say about Michael. Fast responses with expert advice." },
    { for: ["relo"], who: "Moved from Ontario", text: "We weren't in a rush to move from Ontario to Edmonton, and Michael was incredibly patient throughout the process. He regularly checked in on us, ensuring we felt supported every step of the way." },
    { for: ["buy", "both"], who: "Found their forever home", text: "Michael literally walked through the mud (wearing spiffy new dress shoes) to show us a house that was in the process of being built. Michael treated us like Family." }
  ]
};
