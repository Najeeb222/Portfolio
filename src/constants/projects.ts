// Every project on the site, in the order it is shown.
// To add one: copy an entry, then put its pictures in public/work/<slug>/ as
// 1.webp (opening, 1440px wide), card.webp (768px), 2.webp and up (gallery), phone.webp.

export type Shot = {
  image: number; // File number in public/work/<slug>/
  title: string;
  text: string;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  group: "3d" | "business" | "app";
  url?: string; // Left out until the site is live
  summary: string;
  about: string;
  note?: string; // Says so when the brand is a sample or the site is not launched
  tech: string[];
  parts: string[];
  gallery: Shot[];
  phone: boolean; // True when there is a phone.webp
};

export const projects: Project[] = [
  {
    slug: "aurum",
    name: "Aurum",
    kind: "Fine jewellery, Dubai",
    group: "3d",
    url: "https://innate-lawngreen-chicken-31.hostingersite.com/",
    summary: "Rings, earrings and necklaces you can turn in 3D before you try them on.",
    about: "Aurum shows fine jewellery as live 3D objects. Visitors turn a ring with their finger, change its metal, watch it come apart, then book a private appointment. The page changes colour to suit each jewel.",
    note: "Aurum is a sample brand, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "GSAP",
      "Lenis",
      "Tailwind CSS"
    ],
    parts: [
      "Inside a ring",
      "Choose your metal",
      "The collection",
      "Pick your diamond",
      "From drawing to ring",
      "Questions",
      "Book a visit"
    ],
    gallery: [
      {
        image: 2,
        title: "Change the metal",
        text: "One tap turns the same ring from yellow gold to rose gold or platinum.",
        alt: "A gold solitaire ring on a champagne background beside the words Choose your metal"
      },
      {
        image: 3,
        title: "A ring that comes apart",
        text: "The stone, the setting and the band separate as you scroll, so you can see how they fit together.",
        alt: "A diamond, its setting and a gold band floating apart on a black background"
      },
      {
        image: 4,
        title: "The page wears the jewel",
        text: "Eight pieces, each with its own setting. The emerald earrings turn the whole screen green.",
        alt: "Emerald drop earrings on a deep green page"
      },
      {
        image: 5,
        title: "Pick your diamond",
        text: "Two sliders change the size and colour of the stone while you watch.",
        alt: "A large diamond beside sliders for size and colour"
      }
    ],
    phone: true
  },
  {
    slug: "aak-international",
    name: "AAK International",
    kind: "Fruit and vegetable wholesale, Dubai",
    group: "3d",
    url: "https://perfect-bisque-pigeon-20.hostingersite.com/",
    summary: "A fresh produce wholesaler, with a truck that drives you from the farm to the shelf.",
    about: "AAK International imports fruit, vegetables and eggs and supplies shops across the Gulf and India. The site shows the size of the business, its brands and its branches, and gives buyers one short form to ask for prices.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "GSAP",
      "Lenis"
    ],
    parts: [
      "About us",
      "Products",
      "From farm to shelf",
      "Sourcing map",
      "Clients",
      "Branches",
      "Contact sales"
    ],
    gallery: [
      {
        image: 2,
        title: "Fruit in motion",
        text: "Oranges slice open and mangoes splash as you scroll through the opening.",
        alt: "A sliced mango surrounded by juice and fruit on a yellow background"
      },
      {
        image: 3,
        title: "A truck tells the story",
        text: "An AAK truck follows the road from the farm to the shop, stopping at every step.",
        alt: "A delivery truck on a winding road, with a card about shipping"
      },
      {
        image: 4,
        title: "A globe of growers",
        text: "Tap a country and follow its route to Dubai.",
        alt: "A green globe with routes to Dubai beside a list of countries"
      },
      {
        image: 5,
        title: "Prices in one form",
        text: "Buyers share the products and weekly volume they need, and the sales team replies.",
        alt: "A contact form asking for business type, products and weekly volume"
      }
    ],
    phone: true
  },
  {
    slug: "dubai-property",
    name: "Dubai Property",
    kind: "Property agency, Dubai",
    group: "3d",
    url: "https://placid-orchid-cassowary-21.hostingersite.com/",
    summary: "Point at a floor of a Dubai tower to see the home on it, then walk inside.",
    about: "A site for buying a home in Dubai. Visitors point at a floor of a tower to see the home on it, scroll to walk through its rooms, compare five areas on a map and work out what a home really costs in AED, then talk to an advisor on WhatsApp.",
    note: "The agency name, the tower and the homes on this site are samples, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "GSAP",
      "Lenis",
      "Tailwind CSS"
    ],
    parts: [
      "Floor by floor",
      "Featured homes",
      "Five areas",
      "Walk through a home",
      "The building, taken apart",
      "Off-plan and payment plans",
      "What it really costs",
      "Talk to an advisor"
    ],
    gallery: [
      {
        image: 2,
        title: "Scroll to walk inside",
        text: "From the terrace to the bathroom, room by room, with a small plan that shows where you are.",
        alt: "A living room with a staircase and a glass wall, beside a floor plan that marks where you are"
      },
      {
        image: 3,
        title: "Five areas on one map",
        text: "Pick an area to see what it is good for, the kind of homes and how far it is to the airport.",
        alt: "A map of Dubai with Palm Jumeirah chosen and its details beside it"
      },
      {
        image: 4,
        title: "A tower taken apart",
        text: "Drag the building to turn it, then lift out a floor: car park, lobby, apartments, pool deck or penthouse.",
        alt: "The floors of a tower floating apart, beside a list from penthouse to car park"
      },
      {
        image: 5,
        title: "What it really costs",
        text: "A mortgage calculator in AED that adds the fees buyers often forget.",
        alt: "A mortgage calculator with sliders for price, deposit, interest and years"
      }
    ],
    phone: true
  },
  {
    slug: "car-workshop",
    name: "Car Workshop",
    kind: "Car repair, Dubai",
    group: "3d",
    url: "https://linear-darkorchid-mole-26.hostingersite.com/",
    summary: "Follow one car for a day, from a dusty road to ready by sunset.",
    about: "A site for a car workshop in Dubai. The opening film follows one car from the collection truck to the lift, the paint hall and the wash. Then visitors match a paint sample, open up a wheel to see the worn brake and read the date on a tyre, before they send their own job card on WhatsApp.",
    note: "The workshop name and contact details on this site are placeholders, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Lenis"
    ],
    parts: [
      "One car, one day",
      "What is your car telling you?",
      "Five trades",
      "Paint samples",
      "Inside the brakes",
      "The job card",
      "Your tyre’s birthday",
      "Every kilometre has its job"
    ],
    gallery: [
      {
        image: 2,
        title: "One car, one day",
        text: "The opening film follows your scroll: collected, repaired, painted, washed and ready by sunset.",
        alt: "A red car raised on a blue lift in a workshop, with mechanics working under it"
      },
      {
        image: 3,
        title: "Red is never just red",
        text: "Flick through the paint samples to find the one that disappears into the car.",
        alt: "A fan of red paint samples in front of a shining red car"
      },
      {
        image: 4,
        title: "Look behind the wheel",
        text: "Scroll, and the wheel opens up to show the worn brake disc, then the new one going on.",
        alt: "A car wheel taken apart, with a rusty brake disc, an orange caliper and a spring floating in the dark"
      },
      {
        image: 5,
        title: "A card that fills itself in",
        text: "Check-in, inspection, price, repair and road test are ticked off one by one as you scroll.",
        alt: "A clipboard with five ticked steps, a signature and a Ready stamp"
      }
    ],
    phone: true
  },
  {
    slug: "rgym",
    name: "RGYM",
    kind: "Rooftop gym, Dubai",
    group: "3d",
    url: "https://just-lightsalmon-locust-13.hostingersite.com/",
    summary: "A rooftop strength gym where you turn a 3D plate and load the bar yourself.",
    about: "RGYM (Al Reem Mass Gym) is a rooftop strength gym in Al Twar, Dubai. On its site, visitors turn a 3D weight plate, load a bar with real plates, work out their one-rep max and walk the training floor, then book a free trial on WhatsApp.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP",
      "Lenis",
      "Tailwind CSS"
    ],
    parts: [
      "The roof floor",
      "Load the bar",
      "Training goals",
      "Your one-rep max",
      "Memberships",
      "Coaches",
      "Free trial and location",
      "Reviews"
    ],
    gallery: [
      {
        image: 2,
        title: "A floor on the roof",
        text: "Scroll through the free weights, the turf zone and the coaches, with the city lights behind the glass.",
        alt: "A man training on a leg press in a gym with red lights and the city at night behind the windows"
      },
      {
        image: 3,
        title: "A plate you can turn",
        text: "Drag the bar to turn it, then keep scrolling to get close to the plates.",
        alt: "A black RGYM 15 kg plate on a bar beside the words Real plates, clean iron"
      },
      {
        image: 4,
        title: "Load the bar yourself",
        text: "Tap a plate to add a pair, take the outer pair off, then lift it for real.",
        alt: "A 3D barbell in a rack beside buttons for adding plates"
      },
      {
        image: 5,
        title: "What is your one-rep max?",
        text: "Put in a weight and your reps to get your best single lift, and see the plates for it on a bar.",
        alt: "A one-rep max calculator showing 117 kg, with red and blue plates loaded on a barbell"
      }
    ],
    phone: true
  },
  {
    slug: "medilife-wellness",
    name: "MediLife Wellness Clinic",
    kind: "Wellness and aesthetic clinic, Dubai",
    group: "3d",
    url: "https://medilifewellnessclinic.ae/en/",
    summary: "A clinic with 100+ service pages, 3D elements and hero videos that move as you scroll.",
    about: "The website of a DHA-licensed clinic in Business Bay, Dubai. It covers IV therapy, aesthetics, dermatology, dental, diagnostics, weight loss and longevity, and turns visitors into bookings through WhatsApp and appointment buttons.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "GSAP",
      "Lenis",
      "Tailwind CSS"
    ],
    parts: [
      "100+ service pages from one typed catalogue",
      "English and Arabic",
      "Doctor profiles, conditions and blog",
      "Scroll-driven hero videos",
      "Share images for every page"
    ],
    gallery: [],
    phone: false
  },
  {
    slug: "lorris-frank",
    name: "Lorris Frank",
    kind: "Perfume house, Dubai",
    group: "3d",
    url: "https://lorrisfrank.com/",
    summary: "A raw amber stone breaks open, and the perfume bottle is inside.",
    about: "Lorris Frank opens on a glowing amber stone. As you scroll it cracks, bursts and leaves a bottle of White Frost standing on the pieces. From there the site introduces three perfumes, helps visitors find theirs, shows where each note is grown and explains how to refill the bottle.",
    note: "Lorris Frank is a sample brand, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "GSAP",
      "Lenis"
    ],
    parts: [
      "The collection",
      "Find your scent",
      "How it unfolds",
      "From three corners, to Dubai",
      "Made by hand",
      "Gifts",
      "Refills"
    ],
    gallery: [
      {
        image: 2,
        title: "Born from amber",
        text: "The opening film moves with your scroll, from the first crack in the stone to the finished bottle.",
        alt: "An amber Lorris Frank perfume bottle inside a ring of gold light and flying amber pieces"
      },
      {
        image: 3,
        title: "Gold dust writes the name",
        text: "Thousands of specks gather into a drop, then into the name.",
        alt: "Gold particles forming the name Lorris Frank on dark blue"
      },
      {
        image: 4,
        title: "Find your scent",
        text: "Choose fresh, warm or dark, and the site suggests one of three perfumes.",
        alt: "A choice of fresh, warm or dark beside a blue Lorris Frank bottle"
      },
      {
        image: 5,
        title: "A map of the notes",
        text: "Bergamot, iris and cedar travel from Italy and Morocco to Dubai.",
        alt: "A dotted map with gold lines leading to Dubai"
      }
    ],
    phone: true
  },
  {
    slug: "lulu-star",
    name: "Lulu Star",
    kind: "Executive and staff transport, Dubai",
    group: "3d",
    url: "https://tactful-aliceblue-cattle-02.hostingersite.com/",
    summary: "A bus company’s morning run, from the depot at 06:30 to the office at 08:00.",
    about: "Lulu Star Passenger Transport takes executives and staff to work across the UAE. The site follows one morning on the road, then covers the fleet, the routes and the contracts, with a quote never more than a tap away.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP",
      "Lenis"
    ],
    parts: [
      "The morning run",
      "Services",
      "Inside the coach",
      "Departures",
      "Fleet",
      "Coverage",
      "Contracts",
      "Get a quote"
    ],
    gallery: [
      {
        image: 2,
        title: "A morning, told by scrolling",
        text: "The clock runs from 06:30 at the depot to 08:00 at the office as you move down the page.",
        alt: "The Lulu Star opening film with a timeline from the depot to the office"
      },
      {
        image: 3,
        title: "Walk around the coach",
        text: "A 3D coach turns as you scroll to show its cooling, luggage space and safety systems.",
        alt: "A white Lulu Star coach in a studio"
      },
      {
        image: 4,
        title: "A departures board",
        text: "A sample morning of routes flips over like the board in an airport.",
        alt: "A departures board listing routes, destinations and status"
      },
      {
        image: 5,
        title: "Seven emirates, one map",
        text: "Daily routes across the UAE, drawn out from the Dubai control room.",
        alt: "A map of the emirates with bus routes"
      }
    ],
    phone: true
  },
  {
    slug: "dental-clinic",
    name: "Dental Clinic",
    kind: "Dentist, Dubai",
    group: "3d",
    url: "https://willing-mediumblue-gull-65.hostingersite.com/",
    summary: "A woman hides her smile, sits down in the chair, and gets it back.",
    about: "A site for a dental clinic in Dubai. The opening film follows a woman who hides her mouth behind her jumper, and the chair that gives her back her smile. Visitors turn a wheel of 3D teeth to find a treatment, watch a crown form from thousands of scan points, pick the worry that bothers them most, and book on WhatsApp.",
    note: "The clinic name, team and prices on this site are samples, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Lenis"
    ],
    parts: [
      "Hiding something?",
      "Which tooth is it?",
      "What worries you most?",
      "Your first visit",
      "From a scan to a crown",
      "The team and the prices",
      "For wobbly teeth",
      "Seven teeth, seven days"
    ],
    gallery: [
      {
        image: 2,
        title: "Oh. That one.",
        text: "The film follows your scroll, from a hidden smile to the chair, the lamp and the way back out.",
        alt: "A woman laughing in a dentist’s chair with her arms in the air, one front tooth missing"
      },
      {
        image: 3,
        title: "Which tooth is it?",
        text: "Turn a wheel of teeth or point at one, and the treatments for it appear with a price.",
        alt: "A large ring of teeth, with tooth number 36 chosen and its filling explained beside it"
      },
      {
        image: 4,
        title: "From a scan to a crown",
        text: "Thousands of dots fly together into the shape of a new crown, then turn solid.",
        alt: "A cloud of dots forming a crown above a row of teeth with a gold implant post"
      },
      {
        image: 5,
        title: "What worries you most?",
        text: "Six worries sit on a shelf, from the needle to the cost. Pick one and get a straight answer.",
        alt: "Six objects on shelves, one for each worry, such as a hand, headphones, an envelope and an hourglass"
      }
    ],
    phone: true
  },
  {
    slug: "verdura",
    name: "Verdura",
    kind: "Fruit and vegetables",
    group: "3d",
    url: "https://elite-palegreen-anteater-80.hostingersite.com/",
    summary: "A love letter to fruit and vegetables, with a harvest that falls as you scroll.",
    about: "Verdura celebrates produce at its best. Short films play as you scroll, twelve fruits and vegetables can be picked up in 3D, and there is useful advice in between: what is in season, how to store it and what to make tonight.",
    note: "Verdura is a fictional brand, made as a showcase.",
    tech: [
      "Next.js",
      "Three.js",
      "Lenis"
    ],
    parts: [
      "Pick one up",
      "Cut it open",
      "Four seasons",
      "The whole harvest",
      "Build your bowl",
      "Recipes",
      "Harvest list"
    ],
    gallery: [
      {
        image: 2,
        title: "The harvest lands",
        text: "Fruit and vegetables drop into place as you scroll, until the table is full.",
        alt: "Strawberries, lemons and broccoli falling towards a table of fruit"
      },
      {
        image: 3,
        title: "Pick one up",
        text: "Twelve pieces of produce in 3D. Each one brings its own colour and season.",
        alt: "A 3D apple in front of its giant name on a pink background"
      },
      {
        image: 4,
        title: "Cut it open",
        text: "Keep scrolling and an orange splits in two, with the peel, pith and segments explained.",
        alt: "An orange cut in half beside notes about its peel, pith and segments"
      },
      {
        image: 5,
        title: "Build a bowl",
        text: "Tap an ingredient and it drops into the bowl.",
        alt: "A white bowl with fruit in it above a row of ingredients"
      }
    ],
    phone: true
  },
  {
    slug: "flower-shop",
    name: "Flower Shop",
    kind: "Florist, Dubai",
    group: "3d",
    summary: "A 3D rose opens as you scroll, then a bouquet is tied by hand, stem by stem.",
    about: "A site for a Dubai florist. The rose and the bouquets are live 3D, so you can turn them. Visitors watch a bouquet come together one stem at a time, choose flowers and gifts, then send the order on WhatsApp.",
    note: "Finished build, not launched yet. The shop name and prices are samples.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Lenis"
    ],
    parts: [
      "Opening rose",
      "Tied by hand",
      "Colour collection",
      "Occasions",
      "The flowers",
      "Gifts",
      "Vase care",
      "Order"
    ],
    gallery: [
      {
        image: 2,
        title: "Tied by hand",
        text: "Nineteen stems join the bouquet one by one as you scroll.",
        alt: "A 3D bouquet of red and white roses with one more stem about to join it"
      },
      {
        image: 3,
        title: "How to keep them fresh",
        text: "The bouquet moves into a glass vase, with one care tip at each step.",
        alt: "A 3D bouquet in a glass vase beside the words Clean vase, cool water"
      },
      {
        image: 4,
        title: "Add a gift",
        text: "A vase, chocolates, a candle or a balloon goes into the same order.",
        alt: "Four gifts with prices and Add to cart buttons"
      }
    ],
    phone: true
  },
  {
    slug: "home-cleaning",
    name: "Home Cleaning",
    kind: "Cleaning service, Dubai",
    group: "3d",
    url: "https://dutiful-saddlebrown-rabbit-65.hostingersite.com/",
    summary: "Scroll, and a dusty Dubai villa turns spotless. Then see your price and book on WhatsApp.",
    about: "A site for home, deep, office and sofa cleaning in Dubai. The opening film starts outside a dusty villa, goes in with the cleaners and ends at the same home, properly clean. Visitors change the words in a sentence to see their price in AED, then send it as a ready-made WhatsApp message.",
    note: "The brand, prices, areas and pictures on this site are samples, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP",
      "Lenis",
      "Tailwind CSS"
    ],
    parts: [
      "Signs for your door",
      "What each clean covers",
      "The price sentence",
      "Before and after",
      "Booked from your phone",
      "Areas on a map",
      "Good to know",
      "Book a clean"
    ],
    gallery: [
      {
        image: 2,
        title: "The same home, properly clean",
        text: "One long film follows your scroll, from a sandy villa to a clean one, with each service on the way.",
        alt: "A clean villa with a pool, and five cleaners in blue standing outside it"
      },
      {
        image: 3,
        title: "A sign for your door",
        text: "Each service hangs on a door sign. Turn it over to see what the visit covers.",
        alt: "Four door signs for home, deep, office and sofa cleaning hanging from a rail"
      },
      {
        image: 4,
        title: "The price is a sentence",
        text: "Change the rooms, the hours or the extras, and the price in AED changes with the words.",
        alt: "A sentence about a home clean with underlined choices, above a price of AED 182"
      },
      {
        image: 5,
        title: "Drag the dirt away",
        text: "Pull the handle across one picture to see the same villa before and after.",
        alt: "One villa, dusty on the left and clean on the right, with a handle between the two halves"
      }
    ],
    phone: true
  },
  {
    slug: "aurey",
    name: "AUREY",
    kind: "Perfume, Dubai",
    group: "3d",
    url: "https://vigilant-darkviolet-crow-30.hostingersite.com/",
    summary: "One green and gold perfume bottle that opens, sprays and turns as you explore.",
    about: "AUREY takes its time with a single bottle: the frosted glass, the faceted cap, the atomiser, then the six ingredients inside. Visitors can hold a button to spray it, turn it in 3D and watch its gift box open.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "GSAP",
      "Lenis"
    ],
    parts: [
      "Six ingredients",
      "Hold to spray",
      "Three layers",
      "Editions",
      "The story",
      "Unboxing",
      "Questions"
    ],
    gallery: [
      {
        image: 2,
        title: "The bottle opens",
        text: "Scrolling lifts the faceted cap and shows the fine-mist atomiser underneath.",
        alt: "A green perfume bottle with its gold cap lifted off"
      },
      {
        image: 3,
        title: "Hold to spray",
        text: "Press and hold to spray, and see how the scent changes through the day.",
        alt: "A perfume bottle beside a round Hold to spray button"
      },
      {
        image: 4,
        title: "A scent in three layers",
        text: "Top, heart and base notes appear as the slices of a glass pyramid.",
        alt: "A glass pyramid in three slices with perfume ingredients around it"
      },
      {
        image: 5,
        title: "The unboxing",
        text: "A green linen box lifts its lid, and the bottle rises out.",
        alt: "A green gift box opening with a perfume bottle inside"
      }
    ],
    phone: true
  },
  {
    slug: "physio-rehab",
    name: "Physio Clinic",
    kind: "Physiotherapy and rehabilitation, Dubai",
    group: "3d",
    summary: "Walk in through the front door, sign a plaster cast and bend a knee to ninety degrees.",
    about: "A site for a physiotherapy and rehabilitation clinic in Dubai. A film moves with your scroll through the clinic, then live 3D scenes explain recovery in plain words, from the first visit to exercises at home.",
    note: "Finished build, not launched yet. The clinic name, team and prices are samples.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Lenis",
      "Tailwind CSS"
    ],
    parts: [
      "Come in",
      "From head to toe",
      "Treatments",
      "After surgery",
      "Ninety degrees",
      "Learning to walk again",
      "Home visits",
      "Prices"
    ],
    gallery: [
      {
        image: 2,
        title: "Everybody signed it",
        text: "Write on the cast yourself, then scroll to take it off.",
        alt: "A leg in a plaster cast covered in handwritten messages"
      },
      {
        image: 3,
        title: "What can you do with ninety degrees?",
        text: "Scroll to bend the joint, and see what each angle lets you do again.",
        alt: "A blue goniometer showing 96 degrees beside the words Take the stairs"
      },
      {
        image: 4,
        title: "Don’t let go",
        text: "First two bars, then one hand, then none.",
        alt: "An older man walking without support while a therapist waves behind him"
      },
      {
        image: 5,
        title: "Your home is the gym",
        text: "Point at the counter, the chair or the hallway to see the exercise for it.",
        alt: "A therapist and a patient in a living room with labels on the furniture"
      }
    ],
    phone: true
  },
  {
    slug: "beauty-salon",
    name: "Beauty Salon",
    kind: "Salon and aesthetic clinic, Dubai",
    group: "3d",
    url: "https://calm-papayawhip-anteater-26.hostingersite.com/",
    summary: "A long day, put right by many pairs of hands. They lead the visitor through the whole site.",
    about: "A site for a beauty salon and aesthetic clinic under one roof in Dubai. Hands guide every part of it: they comb, paint and draw on the opening portrait, carry the salon’s services on five fingernails, pass a first visit from one to the next and hold up the price list. Even the opening hours are the teeth of a comb.",
    note: "The salon name, team and prices on this site are samples, made to show the design.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "Lenis"
    ],
    parts: [
      "Long day?",
      "The salon, on one hand",
      "The clinic, in pencil",
      "Your first visit",
      "Five rules, one on every finger",
      "The hands, in order of appearance",
      "Prices, in writing",
      "Opening hours on a comb"
    ],
    gallery: [
      {
        image: 2,
        title: "Sit down, we have you",
        text: "Salon hands come in from one side and clinic hands from the other, and the portrait changes as you scroll.",
        alt: "A woman with her eyes closed while hands with a comb, brushes and a dropper reach in around her face"
      },
      {
        image: 3,
        title: "Everything on one hand",
        text: "Each fingernail is a service. Its polish becomes the bottle that holds the prices.",
        alt: "A hand with labelled fingers beside a dark red nail shape that lists hair services and prices"
      },
      {
        image: 4,
        title: "First a pencil",
        text: "A gloved hand draws on the face to show where each clinic treatment goes, next to the plain facts about it.",
        alt: "A gloved hand drawing a white line around a woman’s face, beside the words Medical facial"
      },
      {
        image: 5,
        title: "From hand to hand",
        text: "The first visit is told by two hands passing things across: a phone, a notebook, a towel, a letter.",
        alt: "Two hands holding an open notebook with a gold pen, above the time 10:05 and the word consultation"
      }
    ],
    phone: true
  },
  {
    slug: "verde-dunes",
    name: "Verde Dunes",
    kind: "Garden design, Dubai",
    group: "3d",
    url: "https://cheery-darkorchid-squid-01.hostingersite.com/",
    summary: "A landscaping studio where a sandy plot grows into a garden as you scroll.",
    about: "Verde Dunes designs, builds and looks after villa gardens. Instead of describing the work, the site lets visitors do it: watch the plan being drawn, lift the lawn to see what is underneath, then build their own garden and book a visit.",
    note: "Verde Dunes is a placeholder name used for this demo.",
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js"
    ],
    parts: [
      "Our promises",
      "Four steps",
      "Services",
      "The showroom",
      "Plants",
      "Inside a garden",
      "Book a site visit"
    ],
    gallery: [
      {
        image: 2,
        title: "From sand to garden",
        text: "The opening film starts with an empty plot and ends with a garden lit for the evening.",
        alt: "A villa with a pool and garden lit up at dusk"
      },
      {
        image: 3,
        title: "The plan draws itself",
        text: "Twelve weeks of work appear on the drawing, one stage at a time.",
        alt: "A garden plan with a pool, lawn and palm trees beside four project stages"
      },
      {
        image: 4,
        title: "Look under the lawn",
        text: "A garden comes apart in 3D: turf, irrigation, soil, drainage and base.",
        alt: "Layers of a garden floating apart above each other"
      },
      {
        image: 5,
        title: "Build your garden",
        text: "Tap a pool, flower beds or lighting, see it on the plot, then book a visit.",
        alt: "A garden builder with buttons for lawn, pool, flower beds and lighting"
      }
    ],
    phone: true
  },
  {
    slug: "mastermaint",
    name: "MasterMaint",
    kind: "Pools and landscaping, Dubai",
    group: "3d",
    url: "https://mastermaint.vercel.app",
    summary: "A pool and landscaping company rebuilt in 3D, with a villa plot that turns into a garden.",
    about: "A 3D rebuild of mastermaint.ae. The words, pictures and page addresses come from the original site. The presentation is new: a scroll film of a villa plot, and 3D scenes of pools, gardens, plants and planters.",
    tech: [
      "Next.js",
      "TypeScript",
      "React Three Fiber",
      "Tailwind CSS"
    ],
    parts: [
      "Scroll film",
      "Services",
      "Recent projects",
      "Reviews",
      "54 pre-rendered pages"
    ],
    gallery: [
      {
        image: 2,
        title: "Services in view",
        text: "Each service lights up as you reach it, and its picture changes beside it.",
        alt: "A list of services with swimming pools chosen, beside a photo of a villa pool"
      }
    ],
    phone: true
  },
  {
    slug: "medilife-global",
    name: "MediLife Global",
    kind: "Healthcare group, Dubai",
    group: "business",
    url: "https://medilifeglobal.com",
    summary: "A WordPress site rebuilt in Next.js, in five languages, with a custom CMS.",
    about: "The main website of a Dubai healthcare group, moved from WordPress to a custom Next.js and MongoDB platform. Search rankings were protected by redirecting the old page and image addresses, and the team now edits everything in a CMS built for them.",
    tech: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "AWS S3",
      "Vitest"
    ],
    parts: [
      "Five languages, with Arabic from right to left",
      "Custom CMS with 20+ data models",
      "Roles, OTP login and audit logs",
      "Google reviews kept in sync",
      "Media in AWS S3",
      "Bulk redirect import"
    ],
    phone: true,
    gallery: []
  },
  {
    slug: "storemate",
    name: "StoreMate POS",
    kind: "Point-of-sale SaaS",
    group: "app",
    url: "https://storemate-test.onrender.com/",
    summary: "Sales, stock, ledgers and reports for shops with one branch or many.",
    about: "A cloud point-of-sale platform for running a whole retail business. Each company works in its own space, with its own stores, staff and stock.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS"
    ],
    parts: [
      "Sales, purchases, returns and expenses",
      "Stock across several stores",
      "Customer and vendor ledgers",
      "Profit and loss reports",
      "Barcodes and WhatsApp invoices",
      "JWT login with roles"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "bloodtest",
    name: "Blood Test at Home Dubai",
    kind: "Home healthcare",
    group: "business",
    url: "https://bloodtestathomedubai.com",
    summary: "A fast booking site for blood tests at home, with clear prices.",
    about: "A marketing site for a home blood test service in Dubai. Visitors see the price, how it works and what to prepare, then book on WhatsApp or by phone.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    parts: [
      "Prices with the home visit included",
      "WhatsApp and call buttons",
      "Shared page template",
      "Metadata, sitemap and redirects"
    ],
    phone: true,
    gallery: []
  },
  {
    slug: "single-muslim",
    name: "Single Muslim",
    kind: "Matchmaking platform",
    group: "app",
    url: "https://single-muslim.vercel.app/",
    summary: "Profiles and matching for Muslim singles looking for a partner.",
    about: "A matchmaking platform with member profiles, sign-up and matching, built to work well on phones.",
    tech: [
      "React",
      "Firebase",
      "Material UI"
    ],
    parts: [
      "Member profiles",
      "Matching",
      "Protected pages and roles",
      "Checked forms"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "mir-cloths",
    name: "Mir Cloths",
    kind: "Fashion store",
    group: "business",
    url: "https://mir-cloths.vercel.app/",
    summary: "An online clothing store with collections, filters and sales.",
    about: "An online store for women, men and kids, with category banners, a product grid you can filter and a countdown for sales.",
    tech: [
      "React",
      "Vite"
    ],
    parts: [
      "Women, men and kids filters",
      "Seasonal collections",
      "Sale countdown",
      "WhatsApp chat"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "nexzon",
    name: "Nexzon Shipping",
    kind: "Sourcing and logistics",
    group: "business",
    url: "https://nexzon-shipping.vercel.app/",
    summary: "A company site for sourcing and shipping from China, with a quote form.",
    about: "The website of a China sourcing and logistics business. It explains the services and the process, and collects quote requests.",
    tech: [
      "React"
    ],
    parts: [
      "Services",
      "Step-by-step process",
      "Request a quote",
      "Live chat"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "ecommerce-admin",
    name: "E-Commerce Admin",
    kind: "Admin dashboard",
    group: "app",
    url: "https://e-commerce-admin-lovat.vercel.app/",
    summary: "Products and orders for an online store, behind a secure login.",
    about: "An admin panel for running an online store, with sign-in, password recovery and tools for managing products and orders.",
    tech: [
      "React",
      "REST API"
    ],
    parts: [
      "Login and password recovery",
      "Products",
      "Orders"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "soofy",
    name: "Soofy",
    kind: "Language learning",
    group: "app",
    url: "https://soofiy-io-pi.vercel.app",
    summary: "Speaking practice for language learners, with a friendly illustrated look.",
    about: "A platform that helps learners practise speaking a new language, with new expressions, discussions and writing tools.",
    tech: [
      "React"
    ],
    parts: [
      "New expressions",
      "Discussions",
      "Writing tools",
      "Sign-up"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "chat-app",
    name: "Real-Time Chat",
    kind: "Messaging app",
    group: "app",
    url: "https://chat-a-pp-xi.vercel.app",
    summary: "One-to-one messages that arrive the moment they are sent.",
    about: "A messaging app where people sign in and chat one to one in real time, on a computer or a phone.",
    tech: [
      "React",
      "Firebase"
    ],
    parts: [
      "Live messages",
      "Accounts and login"
    ],
    phone: false,
    gallery: []
  },
  {
    slug: "travelwise",
    name: "Travelwise Login",
    kind: "Sign-in flow",
    group: "app",
    url: "https://auth-ten-chi.vercel.app/login",
    summary: "Login, sign-up and password reset for a travel app.",
    about: "The sign-in flow of a travel app: login, sign-up and forgotten password, with checked forms and an illustrated layout.",
    tech: [
      "React",
      "Material UI"
    ],
    parts: [
      "Login and sign-up",
      "Forgotten password",
      "Social sign-in buttons"
    ],
    phone: false,
    gallery: []
  }
];

export const groupNames = { "3d": "3D websites", business: "Business websites", app: "Web apps" } as const;

/** All 3D websites were built at MediLife Global, and so were its own websites. */
export const isFromMediLife = (project: Project) =>
  project.group === "3d" || project.slug === "medilife-global" || project.slug === "bloodtest";

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const imageOf = (project: Project, file: string | number) =>
  `/work/${project.slug}/${file}.webp`;

/** Opens the window of a project from anywhere on the page. Projects.tsx listens to it. */
export const OPEN_PROJECT = "open-project";
export const openProject = (project: Project) =>
  window.dispatchEvent(new CustomEvent(OPEN_PROJECT, { detail: project }));
