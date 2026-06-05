const servicesData = [
  {
    id: "eco-lodge",
    title: "Luxury Eco-Lodge Cabins",
    category: "Lodging",
    shortDescription: "Immerse yourself in nature with our high-end, sustainable A-frame wood cabins overlooking Dragobrat valley.",
    description: "Nestled on the pine-covered slopes of the Ukrainian Carpathians, our Eco-Lodge cabins blend luxury architecture with minimal environmental footprint. Each cabin features panoramic triple-pane windows, a private stone-built outdoor hot tub, local firewood heating, and custom furniture handcrafted by Zakarpattia woodworkers.",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
    price: "From $240 / night",
    features: [
      "Panoramic mountain views",
      "Private outdoor geothermal hot tub",
      "Organic wood-fired heating & zero-emissions insulation",
      "Local artisan interior decorations",
      "High-speed fiber internet and work desk"
    ],
    faqs: [
      {
        question: "What is the cabin check-in time?",
        answer: "Check-in is from 3:00 PM, and check-out is before 11:00 AM. Early arrivals can be arranged based on availability."
      },
      {
        question: "Are pets allowed in the cabins?",
        answer: "Yes, we have pet-friendly cabins. Please let us know in advance so we can prepare organic dog beds and treats."
      },
      {
        question: "Is heating controllable inside?",
        answer: "Absolutely. We combine a smart radiant underfloor heating system with a romantic, traditional wood fireplace."
      }
    ],
    pricingTiers: [
      {
        name: "Standard Cabin",
        price: "$240",
        period: "night",
        description: "Perfect for couples seeking a quiet mountain hideaway.",
        features: ["King size bed", "Nordic bath", "Balcony", "Kitchenette", "Free breakfast buffet"]
      },
      {
        name: "Premium Duplex",
        price: "$420",
        period: "night",
        description: "Spacious multi-level retreat for families or small groups.",
        features: ["2 Bedrooms", "Panoramic deck", "Private sauna", "Full kitchen", "Personal concierge service"]
      }
    ]
  },
  {
    id: "forest-spa",
    title: "Carpathian Wellness & Forest Spa",
    category: "Wellness",
    shortDescription: "Experience traditional wood-fired 'Chan' hot tubs and deep forest herbal steam therapy.",
    description: "Rejuvenate your body and mind in our signature outdoor spa. Our wellness rituals are built around the traditional Ukrainian 'Chan'—a massive cast-iron cauldron filled with mineral springs water and wild Carpathian herbs, heated slowly over an open fire. Follow it with a splash in our glacial water stream to stimulate blood flow.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    price: "From $80 / session",
    features: [
      "Traditional open-fire stone hot cauldrons (Chany)",
      "Mountain honey and salt body scrubs",
      "Organic herbal steam rooms",
      "Cold-plunge mountain stream deck",
      "Tea lounge with wild mountain-harvested infusions"
    ],
    faqs: [
      {
        question: "How long is a standard Chan cauldron session?",
        answer: "A standard private session is 2 hours, which accommodates 2 to 6 guests comfortably."
      },
      {
        question: "What are the health benefits of the Chan cauldron?",
        answer: "The heat combined with mineral salts and herbs improves circulation, relieves muscle tension, purifies the skin, and helps calm the nervous system."
      }
    ],
    pricingTiers: [
      {
        name: "Essential Spa Pass",
        price: "$80",
        period: "2 hours",
        description: "Access to thermal steam rooms, pool, and tea bar.",
        features: ["Locker & Robe", "Mountain tea selection", "Herbal steam chamber", "Outdoor pool access"]
      },
      {
        name: "Traditional Chan Cauldron",
        price: "$190",
        period: "2 hours",
        description: "Private heated cast-iron cauldron with organic mountain herbs.",
        features: ["Up to 4 people", "Private deck & plunge pool", "Honey scrub platter", "Herbal beverages"]
      }
    ]
  },
  {
    id: "gourmet-dining",
    title: "Misty Valley Gastronomy",
    category: "Wellness",
    shortDescription: "Savor refined local dishes created from farm-to-table ingredients and wild forest items.",
    description: "Our culinary ethos celebrates Zakarpattia's rich history. Combining traditional Hutsul recipes with contemporary cooking techniques, our head chef designs daily menus using organic ingredients from surrounding mountain farms, mushrooms hand-foraged from our forests, and local Carpathian cheeses.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    price: "Tasting Menu $95",
    features: [
      "Daily changing 5-course seasonal menu",
      "Locally foraged mushrooms, truffles, and herbs",
      "Selection of fine Zakarpattia craft wines",
      "Wood-fire open kitchen display",
      "Warm, rustic fireplace hall with scenic valley views"
    ],
    faqs: [
      {
        question: "Do you accommodate vegan and gluten-free diets?",
        answer: "Yes, our chef designs specialized alternative menus for all major dietary restrictions. Please inform us when booking."
      },
      {
        question: "Is booking required for non-hotel guests?",
        answer: "Yes, external guests must book at least 24 hours in advance due to limited table seating."
      }
    ],
    pricingTiers: [
      {
        name: "A La Carte Explorer",
        price: "$45",
        period: "average bill",
        description: "Sample individual gourmet dishes at your leisure.",
        features: ["Standard table reservation", "Local bread service", "Appetizer / Main / Dessert options"]
      },
      {
        name: "Chef's Tasting Menu",
        price: "$95",
        period: "person",
        description: "A comprehensive 5-course culinary journey through the Carpathians.",
        features: ["5 courses", "Zakarpattia wine pairing (+$30)", "Chef table introduction", "Digestif pairing"]
      }
    ]
  },
  {
    id: "ski-dragobrat",
    title: "Alpine Skiing & Snowboarding",
    category: "Adventure",
    shortDescription: "Carve fresh powder on Ukraine's highest ski resort, featuring runs for all skill levels.",
    description: "With ski trails reaching up to 1,700 meters above sea level, Dragobrat offers guaranteed snow coverage from late November through May. Skip the crowded lines with our VIP lift passes, hire premium ski gear directly from our lobby, and hire elite ski guides to navigate off-piste trails safely.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80",
    price: "Lift Pass from $45 / day",
    features: [
      "Direct resort ski-in/ski-out access",
      "Ski equipment rental center on site",
      "Certified local guides for backcountry skiing",
      "Heated locker room for boots and boards",
      "Apres-ski bar terrace on the slope side"
    ],
    faqs: [
      {
        question: "When is the ski season at Dragobrat?",
        answer: "Our natural snow season typically begins in late November and lasts until the end of April or early May."
      },
      {
        question: "Are ski lessons available for kids?",
        answer: "Yes, our certified ski instructors conduct both group and individual lessons for children aged 4 and up."
      }
    ],
    pricingTiers: [
      {
        name: "Standard Day Pass",
        price: "$45",
        period: "day",
        description: "Full day access to resort ski lifts and lockers.",
        features: ["All drag & chair lifts", "Heated ski storage", "Slope safety patrol"]
      },
      {
        name: "Freeride Guided Pack",
        price: "$130",
        period: "day",
        description: "Backcountry tour with a certified mountain safety expert.",
        features: ["Professional guide", "Avalanche gear rental", "Snowcat lift to peaks (2 rides)"]
      }
    ]
  },
  {
    id: "hiking-tours",
    title: "Guided Hikes & Wildlife Trails",
    category: "Adventure",
    shortDescription: "Explore untouched national park reserves, glacial lakes, and hidden mountain ridges.",
    description: "Discover the breathtaking wild ridges of the Chornohora and Svydovets ranges. Led by expert local naturalists, our guided treks lead you through century-old beech forests, high-altitude alpine meadows (polonynas), and pristine glacial valleys, teaching you about local wildlife, folklore, and geology.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    price: "Guided Day Hikes $60",
    features: [
      "Custom hiking routes tailored to your fitness",
      "Detailed wildlife viewing (bears, eagles, wild deer)",
      "Traditional sheepfold cheese farm visits",
      "Premium trekking poles and backpack kits provided",
      "Gourmet packed lunches with local ingredients"
    ],
    faqs: [
      {
        question: "What is the difficulty of these treks?",
        answer: "We offer trails ranging from easy 2-hour valley walks to challenging 8-hour ridge crest assaults. You choose the pace."
      },
      {
        question: "What gear do I need to bring?",
        answer: "Strong hiking shoes and waterproof jackets are required. We supply backpacks, maps, first-aid, and hiking poles."
      }
    ],
    pricingTiers: [
      {
        name: "Group Ridge Trek",
        price: "$60",
        period: "person",
        description: "Join a small group (max 8) to visit the Synevyr ridges.",
        features: ["Certified guide", "Picnic lunch", "National park entry tickets", "Shuttle transit"]
      },
      {
        name: "Private Summit Expedition",
        price: "$180",
        period: "day",
        description: "Exclusive single-day custom route guided hiking experience.",
        features: ["Dedicated private guide", "Custom itinerary", "High-performance gear hire", "Tasting plate at shepherd hut"]
      }
    ]
  },
  {
    id: "helicopter-alpine",
    title: "Helicopter Alpine Flights",
    category: "Adventure",
    shortDescription: "Witness the magnificent Carpathian range from above with scenic private flights.",
    description: "Elevate your mountain adventure to new heights. Take off from our private resort helipad and fly over the towering peaks of Hoverla, Pip Ivan, and the hidden mountain lakes. Choose the flight landing option to enjoy an exclusive mountaintop champagne toast at sunset.",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    price: "Flights from $650 / flight",
    features: [
      "Private Airbus helicopter for up to 4 passengers",
      "Scenic flights over Mount Hoverla and Lake Synevyr",
      "Exclusive mountaintop remote landing",
      "Breathtaking 4K aerial video footage of your tour",
      "Gourmet snacks and champagne tasting on peak"
    ],
    faqs: [
      {
        question: "Is flight subject to weather conditions?",
        answer: "Yes. Safety is our absolute priority. If bad weather forces a delay, we will reschedule or issue a full refund."
      },
      {
        question: "How long are the helicopter flights?",
        answer: "We offer 30-minute express flights and 90-minute landing expeditions."
      }
    ],
    pricingTiers: [
      {
        name: "Scenic Horizon Flight",
        price: "$650",
        period: "30 mins",
        description: "Continuous flight over core peaks and valleys for 4 passengers.",
        features: ["Helipad briefing", "Headsets with intercom", "4 passengers included", "HD flight recording"]
      },
      {
        name: "Peak Landing Adventure",
        price: "$1200",
        period: "90 mins",
        description: "Flight including a 30-minute landing on a remote mountain peak.",
        features: ["Sunset flight path", "Remote peak touchdown", "Premium champagne bottle", "Professional camera photos"]
      }
    ]
  }
];

const blogsData = [
  {
    id: "winter-dragobrat-guide",
    title: "The Ultimate Guide to Backcountry Skiing in Dragobrat",
    category: "Adventure",
    date: "Jan 12, 2026",
    readTime: "6 min read",
    author: "Dmytro Hutsul",
    authorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    summary: "Everything you need to know about navigating Ukraine's highest powder bowls, off-piste safety, and winter gear guides.",
    image: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?auto=format&fit=crop&w=800&q=80",
    content: `
      <p class="mb-4 text-lg leading-relaxed">Dragobrat is famous for its natural snow blankets and steep glade runs. As Ukraine's highest ski resort, the peaks of Stih and Bliznytsya act as snow magnets, accumulating powder that remains dry and cold long into the spring season.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">Navigating the Backcountry Safely</h3>
      <p class="mb-4">Unlike commercialized European resorts, Dragobrat offers a lot of open terrain. While this gives freeriders an unmatched sense of liberty, safety remains paramount. Underneath the deep powder lie hidden pine wells and snow cornices. We highly recommend booking an avalanche safety briefing and partnering with a local guide before attempting off-piste routes.</p>
      <blockquote class="border-l-2 border-accent pl-4 italic my-6 text-text-secondary">"Backcountry is not about conquering mountains; it's about returning safely to tell the story." – Dmytro Hutsul, Head Guide</blockquote>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">Recommended Winter Gear List</h3>
      <p class="mb-4">Make sure you are packed with: beacon, shovel, probe (the avalanche safety trinity), double-lens snow goggles, and fat powder skis with touring bindings. Our on-site rental shop provides these professional setups for guests.</p>
    `
  },
  {
    id: "top-hiking-trails",
    title: "5 Alpine Ridges You Must Hike This Summer",
    category: "Adventure",
    date: "May 28, 2026",
    readTime: "8 min read",
    author: "Olena Svydovets",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    summary: "Traverse high altitude ridges, discover alpine lakes, and watch spectacular sunrises from the crest of the Carpathians.",
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80",
    content: `
      <p class="mb-4 text-lg leading-relaxed">Summertime transforms the rugged peaks of the Carpathians into a green paradise decorated with rhododendrons and wild mountain bells. Hiking here offers pristine vistas and deep Hutsul heritage.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">1. The Svydovets Ridge and its Glacial Lakes</h3>
      <p class="mb-4">This route passes soft green slopes, reminiscent of Iceland, with dramatic drops into valleys. Along the ridge, you will encounter the beautiful glacial lakes Geryshaska and Apshynets, where brave hikers can splash in freezing mineral water.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">2. Mount Hoverla via the Quiet Pine Forests</h3>
      <p class="mb-4">Instead of the busy standard tourist path, our guides prefer a route starting from the Zaroslyak trail through the ancient pine trees. It is slightly steeper but offers pure, quiet wilderness before reaching the high peak.</p>
    `
  },
  {
    id: "eco-friendly-travel",
    title: "Building a Greener Future: Sustainable Mountain Lodging",
    category: "Wellness",
    date: "Jun 01, 2026",
    readTime: "5 min read",
    author: "Stefan Zakarpatsky",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    summary: "How our resort utilizes geothermal heat, bio-architecture, and waste reduction to protect the delicate mountain ecosystem.",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
    content: `
      <p class="mb-4 text-lg leading-relaxed">Eco-tourism is more than a marketing slogan; it is an obligation to preserve the stunning wild habitats we invite visitors to enjoy. The Carpathians contain Europe's last remaining primeval beech forests, and our design philosophy ensures they are untouched.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">Innovative Geothermal and Bio-Insulation</h3>
      <p class="mb-4">Every chalet at our resort is insulated with organic wool and wood fibers, meaning heating costs are slashed by 70%. We harness hot thermal springs deep below the earth to run our underfloor heat pipes and fill our outdoor spa cauldron pools.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">Sourcing and Handcrafting Locally</h3>
      <p class="mb-4">By commissioning local carpenters to build our furniture from fallen timber and using organic linens dyed with forest plants, we keep economic benefits in our valley communities while eliminating trans-continental transport carbon footprints.</p>
    `
  },
  {
    id: "carpathian-cuisine",
    title: "Secrets of the Hutsul Kitchen: Banush and Bryndza",
    category: "Gastronomy",
    date: "Mar 19, 2026",
    readTime: "4 min read",
    author: "Chef Taras Chornohora",
    authorImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80",
    summary: "Discover the deep history behind cream-cooked cornmeal, wood-fired hearth cheese, and mountain forest herb infusions.",
    image: "https://images.unsplash.com/photo-1560684352-8497838a2229?auto=format&fit=crop&w=800&q=80",
    content: `
      <p class="mb-4 text-lg leading-relaxed">Carpathian food is rugged, comforting, and packed with sour-cream fats designed to keep shepherds warm in high elevations. Yet, in the hands of modern chefs, these simple ingredients become haute cuisine.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">The Magic of Authentic Banush</h3>
      <p class="mb-4">True banush is cooked exclusively in a cast-iron pot over an open wood fire. The cornmeal is boiled not in water, but in thick, sour sheep's cream (smetana). It must be stirred in one direction with a wooden spoon until sheep fat beads form on the edges.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">Bryndza: Carpathian Gold Cheese</h3>
      <p class="mb-4">This salty sheep cheese is aged inside wooden casks in high meadows (polonynas). It has a crumbly, sharp flavor that pairs perfectly with sweet forest blueberries or grilled river trout.</p>
    `
  },
  {
    id: "wellness-forest-bathing",
    title: "The Science of Forest Bathing: Phytoncides in Pine Air",
    category: "Wellness",
    date: "Apr 04, 2026",
    readTime: "7 min read",
    author: "Dr. Anna Synevyr",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    summary: "Scientific proof of how walking slowly through pine groves lowers cortisol, boosts immune health, and restores mental focus.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
    content: `
      <p class="mb-4 text-lg leading-relaxed">In Japan, it is called Shinrin-yoku; in our mountains, it's just 'breathing deeply.' Science now shows that walking in pine forests releases micro-compounds that act directly on human stress hormones.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">What are Phytoncides?</h3>
      <p class="mb-4">Phytoncides are antimicrobial organic compounds released by trees like pines, spruces, and firs to protect themselves from insects. When humans inhale them, they increase the activity of white blood cells, boosting immune system responses and lowering blood pressure.</p>
      <h3 class="text-2xl font-serif text-accent mt-8 mb-4">How to Practice Shinrin-Yoku at the Resort</h3>
      <p class="mb-4">Leave your phone behind in your lodge room. Walk slowly along our marked forest spa paths. Touch the damp pine needles, listen to the rush of the mountain streams, and inhale the cold air. Two hours of this sensory immersion leaves your mind refreshed and completely calm.</p>
    `
  }
];

if (typeof window !== "undefined") {
  window.servicesData = servicesData;
  window.blogsData = blogsData;
}
