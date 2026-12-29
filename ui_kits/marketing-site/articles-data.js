/* Journal articles written by us (as opposed to the Airbnb guidebooks in
   guides-data.js). Same shape, so ArticlePage renders both. `image` is the
   card thumbnail, `hero` the full-bleed banner; groups with `image` on every
   item render as alternating photo rows, otherwise as text cards. */
(() => {
const P = '../../assets/properties/';
const S = '../../assets/site/';

window.YH_ARTICLES = [
 /* ---------------------------------------------------------------- Guests */
 {
  "slug": "perfect-day-bloubergstrand",
  "title": "A perfect day in Bloubergstrand.",
  "category": "Local Guides",
  "audience": "guest",
  "readTime": "6 min read",
  "date": "12 Oct 2026",
  "image": P + "hush/neighbourhood.jpg",
  "hero": P + "hush/neighbourhood.jpg",
  "summary": "Table Mountain views, kite-surfers on the horizon and the best coffee on the strip — how to spend a day exactly where our homes are.",
  "intro": [
   "Bloubergstrand is built around one view: Table Mountain, floating across the bay, with the Atlantic doing its restless best in front of it. You don’t need an itinerary to enjoy it — but if you’d like one, this is how we’d spend a day, from first coffee to the last of the light.",
   "Everything below is within a short walk or drive of our homes, so you can do all of it, or just the parts that suit your mood."
  ],
  "groups": [
   {
    "title": "Morning",
    "items": [
     {
      "name": "Start with the promenade",
      "image": P + "manhattan/neighbourhood.jpg",
      "paras": [
       "Mornings are usually the calmest part of the day on this coast — the wind tends to build in the afternoon, particularly in summer. Walk the beachfront before the crowds arrive, with the mountain in front of you and the sand mostly to yourself.",
       "Bring a layer. Even in summer, the Atlantic air is cool until the sun properly arrives."
      ]
     },
     {
      "name": "Breakfast, your way",
      "image": S + "promise.jpg",
      "paras": [
       "For a proper sit-down breakfast, Eden Café at Eden on the Bay is an easy beachfront choice. If you’re up for a short drive, The Hart Breadhouse & Eatery in Melkbosstrand is a local favourite for baked goods and brunch.",
       "Or do what many of our guests do: make coffee at home, take it onto the balcony and let the morning come to you."
      ]
     }
    ]
   },
   {
    "title": "Midday",
    "items": [
     {
      "name": "Watch the kitesurfers",
      "paras": [
       "Blouberg is one of the best-known kitesurfing spots in the world, and on a windy day the water fills with colour. You don’t have to ride to enjoy it — find a spot on the sand and watch.",
       "Wind days are most common in the warmer months. If it’s still, it’s a perfect day for a swim or a long beach walk instead."
      ]
     },
     {
      "name": "Lunch with a view",
      "paras": [
       "Jerry’s Burger Bar for something big and unfussy, Cape Town Fish Market for seafood and sushi, or Mozambik for peri-peri flavours. All sit within a short stroll of the beachfront.",
       "Opening hours change with the seasons, so it’s worth checking before you set off."
      ]
     },
     {
      "name": "Swim with care",
      "paras": [
       "The Atlantic is cold, and the water can be rougher than it looks. Swim where other people are, stay close to shore, and pay attention to any lifeguard or flag guidance on the day."
      ]
     }
    ]
   },
   {
    "title": "Afternoon",
    "items": [
     {
      "name": "Choose your beach",
      "paras": [
       "Bloubergstrand Beach is the classic, with the best-known view. Big Bay is a little more lively around Eden on the Bay, and Small Bay (Little Bay) is a gentler stretch often favoured by families.",
       "If you’d like space and a longer walk, Melkbosstrand is about a 15-minute drive up the coast."
      ]
     },
     {
      "name": "Or slow right down",
      "paras": [
       "Nobody ever regretted a lazy afternoon at the beach. Take a book, pack some fruit and a cold drink, and let the day pass."
      ]
     }
    ]
   },
   {
    "title": "Evening",
    "items": [
     {
      "name": "Golden hour on the sand",
      "image": P + "hush/story.jpg",
      "paras": [
       "This is the moment Blouberg is famous for. As the sun drops towards the sea, the light turns gold and Table Mountain glows across the bay. Head to the beach about an hour before sunset and stay until the colour fades.",
       "It’s the classic photograph — and it looks even better in person."
      ]
     },
     {
      "name": "Sundowners and supper",
      "image": P + "hush/photos/balcony-2.jpg",
      "paras": [
       "Blue Peter is a well-loved spot for pizza and sunsets, and On the Rocks and Doodles both sit right by the sea. For a longer dinner, Petiscos brings Mozambican-Portuguese flavour.",
       "Or skip the reservation entirely: light the braai on the balcony, open a bottle and watch the sky do the rest."
      ]
     }
    ]
   },
   {
    "title": "Good to know",
    "items": [
     { "name": "Sun & wind", "paras": ["The Cape sun is strong and the wind can make it feel cooler than it is. Sunscreen and a windbreaker are both worth packing."] },
     { "name": "Weekends & holidays", "paras": ["Beachfront restaurants fill up on Friday and Saturday evenings and through the summer holidays. Book ahead if you have your heart set on a table."] }
    ]
   }
  ]
 },

 {
  "slug": "cape-town-sunset-spots",
  "title": "Cape Town’s best sunset spots, ranked.",
  "category": "Things To Do",
  "audience": "guest",
  "readTime": "5 min read",
  "date": "5 Oct 2026",
  "image": P + "hush/story.jpg",
  "hero": P + "hush/story.jpg",
  "summary": "From the beach at Bloubergstrand to Chapman’s Peak Drive, our honest ranking of where to watch the sun go down.",
  "intro": [
   "Cape Town faces west, which means almost everywhere with a view of the sea earns a good sunset. But some are better than others. This is our own ranking, shaped by years of watching the sky from the coast — and yes, we’re a little biased towards home."
  ],
  "groups": [
   {
    "title": "The ranking",
    "items": [
     {
      "name": "1. Bloubergstrand",
      "paras": [
       "The sun sets over the Atlantic while Table Mountain glows across the bay. Nowhere else gives you the sunset and the city’s most famous view in a single frame.",
       "Go about an hour early, find a spot on the sand or the promenade, and stay for the afterglow."
      ]
     },
     {
      "name": "2. Lion’s Head",
      "paras": [
       "A popular sunset hike with sweeping views over the city, Camps Bay and the sea. It’s steep in places and busy on clear evenings, so wear proper shoes and carry a torch for the walk down.",
       "Check conditions before you go and don’t attempt it in strong wind or poor visibility."
      ]
     },
     {
      "name": "3. Signal Hill",
      "paras": [
       "The easy option: you can drive most of the way up, park, and watch the sun set over Table Bay and Robben Island with the city lights coming on below. A good choice with children or if you’d rather not hike."
      ]
     },
     {
      "name": "4. Camps Bay & Clifton",
      "paras": [
       "Sunset over the sea with the Twelve Apostles behind you. Sit on the sand at Clifton or find a table along the Camps Bay strip. Beautiful — but parking is tight and it’s popular, so arrive early."
      ]
     },
     {
      "name": "5. Chapman’s Peak Drive",
      "paras": [
       "One of the world’s great coastal drives, with pull-offs that make fine sunset viewpoints. It’s a toll road and is occasionally closed for weather or rockfall, so check it’s open before you commit."
      ]
     },
     {
      "name": "6. Sea Point Promenade",
      "paras": [
       "Not the most dramatic view, but the most relaxed: a flat, lively, well-used promenade where you can walk, jog or simply sit on a bench with an ice cream while the sun goes down."
      ]
     }
    ]
   },
   {
    "title": "Making the most of it",
    "items": [
     { "name": "Time it", "paras": ["Sunset times change a lot through the year — from around 5:30pm in winter to well after 8pm in summer. Check the time on the day and aim to arrive 45–60 minutes before."] },
     { "name": "Stay for the afterglow", "paras": ["The best colour often arrives after the sun has gone. Don’t leave the moment it dips below the horizon."] },
     { "name": "Dress for it", "paras": ["The temperature drops quickly once the sun is down, and the wind can pick up. A jacket is almost always a good idea."] },
     { "name": "Plan the way home", "paras": ["Popular spots get busy. If you’re heading back after dark, sort out a lift or ride-hailing in advance, and avoid walking alone on unlit routes."] }
    ]
   }
  ]
 },

 {
  "slug": "where-to-eat-bloubergstrand-blouberg-rise",
  "title": "Where to eat near Bloubergstrand and Blouberg Rise.",
  "category": "Food & Drink",
  "audience": "guest",
  "readTime": "7 min read",
  "date": "28 Sep 2026",
  "image": S + "promise.jpg",
  "hero": S + "promise.jpg",
  "summary": "Breakfast, burgers, seafood and sundowners — the places we send our guests, sorted by the kind of meal you’re after.",
  "intro": [
   "The Blouberg coast has a great spread of places to eat, from relaxed beachfront cafés to proper sit-down dinners. We’ve sorted our favourites by occasion, so you can pick what suits the moment. Our full recommendations are also in our restaurant guide.",
   "Opening hours and menus change, especially between seasons, so check ahead — and book for weekends and school holidays."
  ],
  "groups": [
   {
    "title": "Breakfast & brunch",
    "items": [
     { "name": "Eden Café, Eden on the Bay", "paras": ["Easy, family-friendly and right by the beach — good for a leisurely start."] },
     { "name": "The Hart Breadhouse & Eatery, Melkbosstrand", "paras": ["Worth the short drive for fresh bakes and a proper brunch."] },
     { "name": "Salt & Sage", "paras": ["A relaxed all-day spot that suits both breakfast and an unhurried lunch."] },
     { "name": "Blue Peter Hotel", "paras": ["Better known for sunsets, but a sea-facing spot for a lazy late breakfast."] }
    ]
   },
   {
    "title": "Casual lunch",
    "items": [
     { "name": "Jerry’s Burger Bar", "paras": ["Big, bold burgers — and a view to go with them."] },
     { "name": "Mozambik", "paras": ["Peri-peri and Mozambican-inspired flavours, relaxed and good for groups."] },
     { "name": "Cape Town Fish Market", "paras": ["Seafood and sushi in a casual setting."] },
     { "name": "Baía Grande", "paras": ["Portuguese-style seafood for when you want something a little different."] }
    ]
   },
   {
    "title": "Sundowners",
    "items": [
     { "name": "Blue Peter", "paras": ["Beachfront pizza and one of the area’s best-loved places to watch the sun go down."] },
     { "name": "On the Rocks", "paras": ["Seaside dining where the waves are close enough to hear."] },
     { "name": "Doodles", "paras": ["Pizza, cocktails and ocean views — lively and easy-going."] }
    ]
   },
   {
    "title": "Dinner",
    "items": [
     { "name": "Petiscos", "paras": ["Mozambican-Portuguese flavour, good for sharing."] },
     { "name": "Ons Huisie", "paras": ["A long-standing local favourite for relaxed beachside dinners."] },
     { "name": "Primi Piatti & Tiger’s Milk, Big Bay", "paras": ["Dependable, easy options in Big Bay when you want to keep dinner simple."] },
     { "name": "Damhuis, Melkbosstrand", "paras": ["Seafood with heritage, if you don’t mind a short drive up the coast."] }
    ]
   },
   {
    "title": "Tips",
    "items": [
     { "name": "Book ahead", "paras": ["Friday and Saturday evenings, long weekends and the summer holidays fill quickly."] },
     { "name": "Cook at home", "paras": ["Every one of our homes has a braai, and the kitchens are fully equipped. On a warm evening, it’s hard to beat."] }
    ]
   }
  ]
 },

 {
  "slug": "blouberg-rise-quieter-coast",
  "title": "Blouberg Rise: a quieter side of the coast.",
  "category": "Local Guides",
  "audience": "guest",
  "readTime": "6 min read",
  "date": "21 Sep 2026",
  "image": P + "shades-of-green/hero.jpg",
  "hero": P + "shades-of-green/hero.jpg",
  "summary": "Just back from the beachfront, Blouberg Rise trades the buzz for gardens, space and calm — with the beach still only minutes away.",
  "intro": [
   "Bloubergstrand’s beachfront has the views and the energy. Blouberg Rise, a short way inland, has something else: space, quiet and the feeling of being tucked away. It’s where Shades of Green sits, and it’s a part of the coast that many visitors never see.",
   "If you’d like the beach on your doorstep without the bustle on it, this is the side to stay on."
  ],
  "groups": [
   {
    "title": "Why stay here",
    "items": [
     {
      "name": "Room to breathe",
      "image": P + "shades-of-green/hero.jpg",
      "paras": [
       "Streets are calmer, homes have gardens and evenings are quiet. It suits families, couples and anyone who wants to genuinely switch off.",
       "Shades of Green takes that idea further: a private, enclosed garden, a covered braai deck, and a wood-fired hot tub for evenings under the stars."
      ]
     },
     {
      "name": "Still close to everything",
      "image": P + "shades-of-green/story.jpg",
      "paras": [
       "Blouberg Beach is a short walk or two-minute drive away. Restaurants, cafés and everyday shops are close, and Cape Town’s main routes are easy to reach — so you can have a quiet base and still explore.",
       "Come home to a quiet street after a day out, and the evening starts to slow down on its own."
      ]
     }
    ]
   },
   {
    "title": "What to do nearby",
    "items": [
     { "name": "Beach days", "paras": ["Bloubergstrand for the classic view, Small Bay (Little Bay) for a gentler stretch, and Big Bay for a lively waterfront. Melkbosstrand is about a 15-minute drive if you want a long, open beach."] },
     { "name": "Sunset walks", "paras": ["Walk or drive down to the beachfront for golden hour and the Table Mountain view, then come back to the garden afterwards."] },
     { "name": "Wine, not far away", "paras": ["The Durbanville wine route is around a 20–30 minute drive, with estates such as Durbanville Hills, Nitida, De Grendel and Meerendal. A good option for a slow afternoon."] },
     { "name": "Everyday errands", "paras": ["West Coast Village, Table Bay Mall and Seaside Village are close, which makes a longer family stay easy."] }
    ]
   },
   {
    "title": "Travelling with family or a pet",
    "items": [
     { "name": "A secure garden", "paras": ["The enclosed garden gives children and well-behaved pets space to roam without you watching the gate."] },
     { "name": "Easy for little ones", "paras": ["A bunk room, child-friendly spaces and thoughtful extras make travelling with children easier."] },
     { "name": "A note on the hot tub", "paras": ["It’s wood-fired, so it takes a little time to heat up. Light it earlier in the afternoon and it will be ready for the evening."] }
    ]
   }
  ]
 },

 {
  "slug": "weekend-without-a-car",
  "title": "A weekend without a car: Cape Town on foot.",
  "category": "Things To Do",
  "audience": "guest",
  "readTime": "8 min read",
  "date": "14 Sep 2026",
  "image": P + "manhattan/neighbourhood.jpg",
  "hero": P + "manhattan/neighbourhood.jpg",
  "summary": "How to enjoy a coastal weekend without hiring a car — walking the beachfront, then using ride-hailing and the MyCiTi bus for the rest.",
  "intro": [
   "Cape Town isn’t a city you can do entirely on foot — distances are long and public transport is limited. But the Blouberg beachfront is made for walking, and with a little planning you can enjoy a full weekend with no car at all.",
   "Here’s a simple plan, using Sixteen Manhattan or Hush as your base."
  ],
  "groups": [
   {
    "title": "Saturday: stay local",
    "items": [
     { "name": "Walk to the beach", "paras": ["Both Hush (250m) and Sixteen Manhattan (400m) are an easy walk from Bloubergstrand Beach. Start with a stroll and a coffee along the promenade."] },
     { "name": "Lunch on the strip", "paras": ["Cafés and restaurants line the beachfront, so lunch is a short walk away wherever you’ve ended up."] },
     { "name": "Sunset on the sand", "paras": ["Spend the afternoon on the beach and stay for golden hour. It’s the best free show in the city."] },
     { "name": "Cook at home", "paras": ["Pick up supplies on the way back and light the braai on the balcony."] }
    ]
   },
   {
    "title": "Sunday: go further",
    "items": [
     { "name": "Ride-hailing is easy", "paras": ["Apps such as Uber and Bolt work well in Cape Town. For a day out, it’s often simpler and cheaper than hiring a car and finding parking."] },
     { "name": "The V&A Waterfront", "paras": ["Shops, restaurants and the harbour, with Table Mountain behind. A good half-day, with plenty to do for all ages."] },
     { "name": "Green Point & Sea Point", "paras": ["Walk through Green Point Park, then along the Sea Point Promenade for views and fresh air. Both are flat and easy to do on foot."] },
     { "name": "MyCiTi bus", "paras": ["The MyCiTi bus network links Blouberg with the wider city. You’ll need a MyConnect card, and it’s worth checking routes and times before you set out."] }
    ]
   },
   {
    "title": "When a car is worth it",
    "items": [
     { "name": "Wine routes", "paras": ["Durbanville’s wine farms are best reached by car or a booked driver, and tastings are best enjoyed with someone else behind the wheel."] },
     { "name": "Cape Point and the Peninsula", "paras": ["A long day out, far easier with a car, a tour or a private driver."] },
     { "name": "Late nights", "paras": ["Public transport thins out in the evening. Pre-book a ride home if you’re out late."] }
    ]
   }
  ]
 },

 {
  "slug": "why-guests-love-hush",
  "title": "Why guests keep coming back to Hush.",
  "category": "Guest Stories",
  "audience": "guest",
  "readTime": "4 min read",
  "date": "7 Sep 2026",
  "image": P + "hush/hero.jpg",
  "hero": P + "hush/hero.jpg",
  "summary": "A sunset balcony, a short walk to the sea and a home with room to spread out — what makes Hush feel so easy to return to.",
  "intro": [
   "Hush is a three-bedroom apartment 250 metres from Bloubergstrand Beach, with views of the ocean from the main living spaces and the main bedroom. It isn’t trying to be a hotel. It’s a spacious, calm, well-kept home that happens to be on one of the best stretches of coast in Cape Town.",
   "Here’s what makes it feel the way it does."
  ],
  "groups": [
   {
    "title": "The details that matter",
    "items": [
     {
      "name": "A balcony made for evenings",
      "image": P + "hush/photos/balcony-2.jpg",
      "paras": [
       "The private sunset balcony has seating and a gas braai. Coffee in the morning, sundowners in the evening and dinner after dark — it quietly becomes the centre of the stay."
      ]
     },
     {
      "name": "Space to spread out",
      "image": P + "hush/photos/lounge-1.jpg",
      "paras": [
       "Three bedrooms, relaxed living areas and a dining space that works for a long family meal. With the sea visible from the lounge, even a rainy day feels like part of the trip."
      ]
     },
     {
      "name": "A kitchen you’ll actually use",
      "image": P + "hush/photos/kitchen-1.jpg",
      "paras": [
       "It’s fully equipped, with a Nespresso machine, a dishwasher and a washing machine for longer stays. Fast WiFi and a Smart TV with Prime Video cover work and downtime."
      ]
     }
    ]
   },
   {
    "title": "Easy living",
    "items": [
     { "name": "Walk to the beach", "paras": ["The beach, promenade, cafés and restaurants are all a short stroll away."] },
     { "name": "Secure parking", "paras": ["Undercover parking for two vehicles, so there’s no hunting for a space after a day out."] },
     { "name": "Quietly comfortable", "paras": ["Neutral, natural tones and considered furnishings make it a calm place to come back to at the end of the day."] }
    ]
   },
   {
    "title": "Before you book",
    "items": [
     { "name": "Who it suits", "paras": ["Families, couples travelling together and groups of friends who want a relaxed, self-catering coastal stay."] },
     { "name": "Occupancy", "paras": ["Hush sleeps a maximum of 4 adults and 2 children under 17. This is a Body Corporate rule and can’t be exceeded."] },
     { "name": "Stairs", "paras": ["It’s a third-floor apartment with no lift, so it may not suit guests who find stairs difficult."] },
     { "name": "Cleaning", "paras": ["Cleaning is available at an additional cost."] }
    ]
   }
  ]
 },

 /* ----------------------------------------------------------------- Hosts */
 {
  "slug": "summer-ready-str-checklist",
  "title": "The summer buyer’s guide for your STR.",
  "category": "Hosting",
  "audience": "host",
  "readTime": "10 min read",
  "date": "10 Oct 2026",
  "image": P + "hush/photos/balcony-2.jpg",
  "hero": P + "hush/photos/balcony-2.jpg",
  "summary": "What to check, fix and prepare before peak season lands — a practical checklist for homeowners.",
  "intro": [
   "Summer is when a Cape Town short-term rental earns the most — and when small problems cost the most. A broken lock, a flat mattress or a blocked drain in peak season means refunds, bad reviews and lost nights.",
   "Work through this checklist in the weeks before the holidays begin, while you still have time to fix things properly."
  ],
  "groups": [
   {
    "title": "Check the home",
    "items": [
     { "name": "Systems", "bullets": ["Test geyser, taps, drains and toilets", "Service air-conditioning and fans", "Check every light, switch and plug", "Test smoke alarms and replace batteries"] },
     { "name": "Wind and weather", "paras": ["Cape Town’s summer south-easter is strong. Secure balcony furniture, check door and window latches and make sure outdoor items can’t blow away."] },
     { "name": "Power backup", "paras": ["Guests expect lights, WiFi and a working kitchen even when the grid doesn’t cooperate. Test your inverter, solar or gas backup, and note in the guest guide how it works."] },
     { "name": "Braai and outdoor spaces", "paras": ["Deep-clean the braai, restock charcoal or gas, and give decks, balconies and gardens a proper reset. Outdoor spaces are what summer guests photograph first."] }
    ]
   },
   {
    "title": "Refresh the experience",
    "items": [
     { "name": "Linen and towels", "paras": ["Replace anything worn, stained or thin. Beach towels deserve their own set so guests don’t use the bath towels on the sand."] },
     { "name": "Beds and furniture", "paras": ["Rotate or replace tired mattresses and check pillows. Sleep quality drives reviews more than almost anything else."] },
     { "name": "Kitchen and consumables", "paras": ["Check for missing items, chipped crockery and old non-stick pans. Restock basics such as salt, oil, tea, coffee, dishwashing liquid and bin liners."] },
     { "name": "Beach and summer extras", "paras": ["Umbrellas, cooler bags, beach bats and a sun-safety note are small touches that guests remember."] }
    ]
   },
   {
    "title": "Prepare the listing",
    "items": [
     { "name": "Update photos", "paras": ["If the home has changed, or the photos were taken in winter, reshoot at least the outdoor spaces and hero images in good summer light."] },
     { "name": "Review the description", "paras": ["Make sure amenities, sleeping arrangements and house rules are correct. Mismatched expectations lead to complaints."] },
     { "name": "Open your calendar and set pricing", "paras": ["Release summer dates early, set minimum stays for peak weeks, and review your rates against comparable homes."] }
    ]
   },
   {
    "title": "Protect yourself",
    "items": [
     { "name": "Rules and paperwork", "paras": ["Check your Body Corporate or homeowners’ association rules, and confirm you’re meeting any municipal and tax requirements that apply to short-term rentals. These change, so confirm them directly."] },
     { "name": "Insurance", "paras": ["Confirm that your insurer knows the home is used for short-term letting and that your cover is appropriate for it."] },
     { "name": "Turnover plan", "paras": ["Line up cleaners and a maintenance contact who can respond quickly over the holidays — they are in highest demand when you need them most."] }
    ]
   }
  ]
 },

 {
  "slug": "little-details-big-difference",
  "title": "The little details that make a big difference.",
  "category": "Hosting Tips",
  "audience": "host",
  "readTime": "12 min read",
  "date": "3 Oct 2026",
  "image": P + "hush/photos/dinning-area-1.jpg",
  "hero": P + "hush/photos/dinning-area-1.jpg",
  "summary": "Five-star reviews are rarely won by big gestures. They’re won by dozens of small things done well.",
  "intro": [
   "Guests rarely write reviews about the big stuff. They write about the coffee being good, the pillows being right and the instructions being clear. The best short-term rentals are built from small details, done consistently.",
   "None of these cost much. All of them are noticed."
  ],
  "groups": [
   {
    "title": "Arrival",
    "items": [
     { "name": "Easy access", "paras": ["Clear, tested directions and a simple check-in process set the tone. Send them before arrival, including where to park and how to get in."] },
     { "name": "A proper welcome", "paras": ["A handwritten note, a few local tips and perhaps a small welcome treat tell guests someone has thought about them."] },
     { "name": "A home that smells fresh", "paras": ["A clean, light scent — not a heavy air freshener — is the first thing people notice when they walk in."] }
    ]
   },
   {
    "title": "Comfort",
    "items": [
     { "name": "Sleep", "paras": ["Good mattresses, two types of pillow, quality linen and blackout curtains. If you can’t sleep well, nothing else matters."] },
     { "name": "Light and power", "paras": ["Bedside lamps, working switches and plenty of charging points, including near the bed, make a stay easier."] },
     { "name": "Bathrooms", "paras": ["Good towels, hooks that work, decent water pressure and quality toiletries. Check for hair, limescale and mould between every stay."] },
     { "name": "Temperature", "paras": ["Fans, heaters or air-conditioning that are easy to use and explained clearly, so guests are comfortable in any season."] }
    ]
   },
   {
    "title": "Kitchen & living",
    "items": [
     { "name": "A coffee corner", "paras": ["Good coffee, tea, milk alternatives and proper mugs. It’s one of the most mentioned details in reviews."] },
     { "name": "Cook-able kitchen", "paras": ["Sharp knives, a decent pan, a chopping board, oil, salt and pepper. Guests shouldn’t have to buy basics for a three-night stay."] },
     { "name": "Entertainment and WiFi", "paras": ["Fast, reliable WiFi with the password somewhere obvious, and a TV that’s simple to use."] }
    ]
   },
   {
    "title": "Guidance & care",
    "items": [
     { "name": "A short guest guide", "paras": ["One clean page with check-out times, WiFi, bins, appliances, emergency contacts and local favourites. Keep it short enough that guests will actually read it."] },
     { "name": "Local recommendations", "paras": ["Your own picks for breakfast, sunset and a rainy day make the stay feel curated rather than rented."] },
     { "name": "Fast, friendly replies", "paras": ["Prompt, warm communication is one of the strongest signals in a review. Answer quickly and resolve small issues before they become big ones."] },
     { "name": "Test it yourself", "paras": ["Every few months, stay a night as a guest. Sit on every chair, sleep in every bed and use every appliance. You’ll find things no checklist will."] }
    ]
   }
  ]
 },

 {
  "slug": "keeping-your-home-guest-ready",
  "title": "A guide to keeping your home guest-ready, year-round.",
  "category": "Property Care",
  "audience": "host",
  "readTime": "8 min read",
  "date": "26 Sep 2026",
  "image": P + "hush/photos/kitchen-1.jpg",
  "hero": P + "hush/photos/kitchen-1.jpg",
  "summary": "A simple rhythm of daily, monthly and seasonal checks that keeps a coastal home looking and working like new.",
  "intro": [
   "A well-managed rental isn’t one that never has problems. It’s one that catches them early. A simple routine of checks — after each stay, each month and each season — is the difference between a quick fix and a costly repair.",
   "Coastal homes need a little extra care: salt air, wind and damp are tough on almost everything."
  ],
  "groups": [
   {
    "title": "After every stay",
    "items": [
     { "name": "Walk through and photograph", "paras": ["Take dated photos of each room after every clean. They document condition, help with any damage claims and let you spot slow changes over time."] },
     { "name": "Check, don’t assume", "bullets": ["Appliances switched off and working", "Taps, toilets and drains flowing", "Lights, remotes and TV working", "Bins empty, fridge clean, no left-behind items"] },
     { "name": "Restock", "paras": ["Replenish consumables each turnover rather than waiting until they run out mid-stay."] }
    ]
   },
   {
    "title": "Every month",
    "items": [
     { "name": "Deeper clean", "paras": ["Windows and tracks, skirtings, behind furniture, extractor fans and the tops of cupboards — the places a turnover clean skips."] },
     { "name": "Test the safety basics", "paras": ["Smoke alarms, gas appliances, extension leads, door locks and key safes. Replace batteries on a schedule, not when they beep."] },
     { "name": "Check linen and soft furnishings", "paras": ["Retire anything stained or worn and rotate mattresses where suitable."] }
    ]
   },
   {
    "title": "Every season",
    "items": [
     { "name": "Salt and wind", "paras": ["Near the coast, salt corrodes hinges, handles, balcony fittings and appliances. Rinse or wipe exposed metal, lubricate moving parts and replace anything that’s starting to rust."] },
     { "name": "Winter damp", "paras": ["Cape Town’s wet winters can bring damp and mould. Ventilate rooms, check ceilings, window seals and bathrooms, and act at the first sign of a problem."] },
     { "name": "Geyser, plumbing and electrics", "paras": ["Book routine servicing with trusted tradespeople rather than waiting for a failure in peak season."] },
     { "name": "Paint and touch-ups", "paras": ["Scuffs and marks make a home feel tired. Touch up regularly and repaint before it’s obvious."] }
    ]
   },
   {
    "title": "Keep records",
    "items": [
     { "name": "A simple log", "paras": ["Track what was fixed, when and by whom, along with warranties and manuals. It saves time and money and makes handovers painless."] },
     { "name": "Budget for it", "paras": ["Set aside a percentage of rental income for maintenance and replacement. Furniture and linen wear out faster in a rental than a private home."] }
    ]
   }
  ]
 },

 {
  "slug": "timeless-design-holiday-homes",
  "title": "Timeless design for holiday homes.",
  "category": "Design & Style",
  "audience": "host",
  "readTime": "9 min read",
  "date": "19 Sep 2026",
  "image": P + "hush/photos/lounge-1.jpg",
  "hero": P + "hush/photos/lounge-1.jpg",
  "summary": "How to design a holiday home that looks beautiful in photographs, holds up to guests and still feels right in five years’ time.",
  "intro": [
   "A holiday home has two jobs. It has to look wonderful in a listing, and it has to survive real guests. The best designs manage both — with calm palettes, natural textures and furniture that’s chosen to last.",
   "Here are the principles we return to again and again."
  ],
  "groups": [
   {
    "title": "Start with a calm base",
    "items": [
     {
      "name": "A neutral palette",
      "image": P + "hush/photos/lounge-1.jpg",
      "paras": [
       "Soft whites, sand, stone and gentle greens create calm and photograph beautifully. They age well too, and they let the view or the garden do the talking."
      ]
     },
     {
      "name": "Layer texture, not colour",
      "image": P + "hush/photos/dinning-area-1.jpg",
      "paras": [
       "Woven pendants, linen, rattan, timber and stone add warmth without dating the space. Add colour with a few easy-to-change accents like cushions, art and flowers."
      ]
     },
     {
      "name": "Make the most of the view",
      "image": P + "hush/photos/main-bedroom-1.jpg",
      "paras": [
       "Arrange seating to face the sea, garden or mountain, and keep curtains light so the view stays the star."
      ]
     }
    ]
   },
   {
    "title": "Design for real use",
    "items": [
     { "name": "Durable fabrics", "paras": ["Performance and washable fabrics for sofas and chairs, and removable covers where possible. Sun, sand and sunscreen are hard on soft furnishings."] },
     { "name": "Furniture that lasts", "paras": ["Solid timber, good joints and simple shapes outlast trendy pieces. Buy fewer, better items rather than many cheap ones."] },
     { "name": "Hard-wearing surfaces", "paras": ["Surfaces that wipe clean and resist salt, water and heat — particularly in kitchens, bathrooms and outdoor spaces."] },
     { "name": "Storage", "paras": ["Somewhere to put suitcases, beach gear and spare linen keeps a home looking calm even when it’s full of guests."] }
    ]
   },
   {
    "title": "Create the moments",
    "items": [
     { "name": "Layered lighting", "paras": ["Warm lamps, dimmable lights and a few well-placed pendants make evenings feel special. Avoid a single harsh overhead light."] },
     { "name": "One hero piece per room", "paras": ["A sculptural mirror, a statement lamp or an oversized artwork gives each room a focal point and a signature."] },
     { "name": "Plants and greenery", "paras": ["A few hardy, real plants bring life to a space. Choose varieties that cope with indoor light and the odd missed watering."] },
     { "name": "Design for the photograph", "paras": ["Think about the first image in your listing. Clear sightlines, tidy surfaces and natural light make a space look as good online as in person."] }
    ]
   }
  ]
 },

 {
  "slug": "pricing-with-confidence",
  "title": "Pricing with confidence.",
  "category": "Hosting Tips",
  "audience": "host",
  "readTime": "6 min read",
  "date": "12 Sep 2026",
  "image": P + "manhattan/story.jpg",
  "hero": P + "manhattan/story.jpg",
  "summary": "A simple framework for setting nightly rates that fill your calendar without leaving money on the table.",
  "intro": [
   "Most owners price on instinct, then second-guess it. Too high and the calendar stays empty. Too low and you work harder for less. Confident pricing comes from understanding your home, your market and a few simple measures — then reviewing them regularly.",
   "This is the framework we use."
  ],
  "groups": [
   {
    "title": "Understand your market",
    "items": [
     { "name": "Know your comparables", "paras": ["Look at similar homes nearby — same size, standard and location — and compare real availability and rates, not just advertised prices."] },
     { "name": "Know your strengths", "paras": ["A sea view, a short walk to the beach, parking, a hot tub or a dedicated workspace all justify a higher rate. Price for what you offer, not for what’s average."] },
     { "name": "Know your guests", "paras": ["Couples, families, remote workers and groups of friends book differently and value different things. Price and market to the guest you’re most likely to attract."] }
    ]
   },
   {
    "title": "Build in seasonality",
    "items": [
     { "name": "Peak, shoulder and low", "paras": ["Cape Town’s summer holidays are the busiest period, with shoulder seasons either side and a quieter winter. Set a baseline for each and adjust through the year."] },
     { "name": "Weekends and events", "paras": ["Weekends, school holidays, long weekends and local events usually justify a premium. Note them in advance so rates are ready."] },
     { "name": "Minimum stays", "paras": ["Longer minimum stays in peak weeks protect revenue; shorter ones help fill gaps in quieter periods."] }
    ]
   },
   {
    "title": "Measure and adjust",
    "items": [
     { "name": "Know your numbers", "bullets": ["Occupancy: nights booked ÷ nights available", "Average daily rate: room revenue ÷ nights booked", "Revenue per available night: occupancy × average daily rate"] },
     { "name": "Review monthly", "paras": ["If you’re booking out far in advance, you may be too cheap. If dates close to arrival stay empty, you may need to adjust, or add a modest last-minute offer."] },
     { "name": "Don’t chase the lowest price", "paras": ["Being the cheapest rarely brings the best guests. Compete on quality, reviews and experience, and keep your rate in line with the value you provide."] },
     { "name": "Reward direct bookings", "paras": ["Offering guests a better value on your own website encourages them to book direct, and means you keep more of what you earn."] }
    ]
   }
  ]
 },

 {
  "slug": "choosing-cleaning-maintenance-partner",
  "title": "Choosing the right cleaning and maintenance partner.",
  "category": "Property Care",
  "audience": "host",
  "readTime": "7 min read",
  "date": "5 Sep 2026",
  "image": P + "hush/photos/main-bedroom-1.jpg",
  "hero": P + "hush/photos/main-bedroom-1.jpg",
  "summary": "Cleaners and handymen make or break your reviews. What to look for, what to ask and how to build a team you can rely on.",
  "intro": [
   "Cleanliness is the single most mentioned thing in guest reviews. The people who clean and maintain your home matter as much as the home itself — and the wrong partner shows up quickly, in guest feedback and repair bills.",
   "A good partner isn’t just the cheapest one. They’re reliable, thorough and communicate well."
  ],
  "groups": [
   {
    "title": "What to look for",
    "items": [
     { "name": "Experience with short-term rentals", "paras": ["Turnovers are different from a household clean. Fast resets, hotel-style bed-making, restocking and attention to detail all need practice."] },
     { "name": "Reliability", "paras": ["They arrive when promised and finish before the next check-in. Ask what happens if someone is sick, and who covers."] },
     { "name": "Honesty and care", "paras": ["Good partners report damage, low stock and maintenance issues rather than hiding them."] },
     { "name": "Trustworthiness", "paras": ["They’ll have access to your home. Check references, ask how keys and codes are handled, and confirm they carry the appropriate insurance."] }
    ]
   },
   {
    "title": "Questions to ask",
    "items": [
     { "name": "On cleaning", "bullets": ["How long will a turnover take?", "Do you use a checklist and take photos?", "Who supplies cleaning products and linen?", "How do you handle laundry?"] },
     { "name": "On maintenance", "bullets": ["How fast can you respond to an urgent issue?", "Do you have trusted plumbers, electricians and handymen?", "How are quotes and invoices handled?", "Who approves work above a set amount?"] },
     { "name": "On communication", "bullets": ["How will you report problems?", "Who is the point of contact, and when are they reachable?", "What happens in an emergency out of hours?"] }
    ]
   },
   {
    "title": "Setting them up to succeed",
    "items": [
     { "name": "Provide a clear checklist", "paras": ["List each room and what “ready” looks like. Photos of a perfect set-up are even better."] },
     { "name": "Start with a trial", "paras": ["Begin with a few turnovers, inspect them yourself and give feedback. Good partners welcome it."] },
     { "name": "Agree on proof", "paras": ["Before-and-after photos and a short report after each clean keep everyone accountable and protect you in a dispute."] },
     { "name": "Pay fairly", "paras": ["Reliable, well-paid people stay, which means consistent standards and fewer surprises."] }
    ]
   },
   {
    "title": "Or let someone else manage it",
    "items": [
     { "name": "Full management", "paras": ["If coordinating cleaners, maintenance and guests sounds like a second job, that’s exactly what we do. We manage the people, the standards and the guest experience, so you don’t have to."] }
    ]
   }
  ]
 }
];
})();
