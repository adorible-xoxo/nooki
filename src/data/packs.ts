import { NookiGameMode, PackId } from "../types/nooki";

export const QUESTIONS_PER_ROUND = 5;
export const DEFAULT_MOST_LIKELY_ROUNDS = 6;

export const AVATAR_COLORS = ["#DCEAF6", "#F4D991", "#E9A69A", "#BED0BD", "#F0DCE8", "#C5D8EF"];
export const BOT_NAMES = ["Mochi", "Pip", "Boba", "Sunny", "Clover", "Pebble", "Nori", "Fig"];

export interface PackQuestionItem {
  q: string;
  options: string[];
}

export interface WhoSaidThatItem {
  q: string;
  botSamples: string[];
}

export interface QuestionPackData {
  id: PackId;
  label: string;
  color: string;
  questions: PackQuestionItem[];
  sameBrain: PackQuestionItem[];
  mostLikely: string[];
  whoSaidThat: WhoSaidThatItem[];
}

export const QUESTION_PACKS: Record<PackId, QuestionPackData> = {
  "food": {
    "id": "food",
    "label": "Food",
    "color": "#F4D991",
    "questions": [
      {
        "q": "Morning caffeine ritual?",
        "options": [
          "Iced Coffee",
          "Hot Matcha"
        ]
      },
      {
        "q": "Midnight hunger rescue?",
        "options": [
          "Spicy Instant Noodles",
          "Sweet Pastry & Milk"
        ]
      },
      {
        "q": "Ideal weekend brunch?",
        "options": [
          "Savory Eggs & Toast",
          "Fluffy Pancakes & Syrup"
        ]
      },
      {
        "q": "Movie night snack?",
        "options": [
          "Buttery Salted Popcorn",
          "Crispy Nachos & Cheese"
        ]
      },
      {
        "q": "Soup broth preference?",
        "options": [
          "Rich & Creamy",
          "Clear & Zesty"
        ]
      },
      {
        "q": "Dessert mood after dinner?",
        "options": [
          "Warm Chocolate Brownie",
          "Fruity Gelato Scoop"
        ]
      },
      {
        "q": "How do you eat fries?",
        "options": [
          "Dipped in Sauce",
          "Plain & Crispy"
        ]
      },
      {
        "q": "Pizza crust choice?",
        "options": [
          "Thin & Crispy",
          "Thick & Cheesy"
        ]
      },
      {
        "q": "Bubble tea order?",
        "options": [
          "Classic Brown Sugar Milk Tea",
          "Refreshing Fruit Tea"
        ]
      },
      {
        "q": "Trying a new restaurant?",
        "options": [
          "Order the Signature Dish",
          "Stick to a Safe Favorite"
        ]
      }
    ],
    "sameBrain": [
      {
        "q": "Ultimate Friday night takeout?",
        "options": [
          "Pizza",
          "Burger",
          "Sushi"
        ]
      },
      {
        "q": "Best potato form of all time?",
        "options": [
          "Crispy French Fries",
          "Creamy Mashed Potatoes",
          "Loaded Baked Potato"
        ]
      },
      {
        "q": "Go-to cafe drink order?",
        "options": [
          "Iced Latte",
          "Matcha Latte",
          "Hot Chocolate"
        ]
      },
      {
        "q": "Best sweet treat after a long day?",
        "options": [
          "Ice Cream Scoop",
          "Warm Chocolate Chip Cookie",
          "Slice of Cheesecake"
        ]
      },
      {
        "q": "Ideal egg style for breakfast?",
        "options": [
          "Scrambled",
          "Sunny-Side Up",
          "Fluffy Omelette"
        ]
      },
      {
        "q": "Pick one noodle dish forever:",
        "options": [
          "Ramen",
          "Pad Thai",
          "Spaghetti Carbonara"
        ]
      },
      {
        "q": "Best movie theater snack?",
        "options": [
          "Buttery Popcorn",
          "Loaded Nachos",
          "Sweet Candy Mix"
        ]
      },
      {
        "q": "Favorite fruit flavor in desserts?",
        "options": [
          "Strawberry",
          "Mango",
          "Lemon"
        ]
      },
      {
        "q": "Best dipping sauce for nuggets?",
        "options": [
          "Honey Mustard",
          "Barbecue Sauce",
          "Sweet Chili"
        ]
      },
      {
        "q": "Sunday morning bakery pick?",
        "options": [
          "Butter Croissant",
          "Cinnamon Roll",
          "Blueberry Muffin"
        ]
      }
    ],
    "mostLikely": [
      "order the exact same meal every single time at a restaurant",
      "eat dessert before touching their actual dinner",
      "spend 20 minutes picking a place to eat and still say \"I do not mind\"",
      "burn instant noodles even with clear instructions on the cup",
      "photograph every plate before letting anyone take a bite",
      "have a secret stash of snacks hidden in their room",
      "order iced coffee even during a freezing rainstorm",
      "try the weirdest item on the menu just out of curiosity",
      "claim they are \"not hungry\" and then eat half of your fries",
      "open a neighborhood cafe just to hang out with friends"
    ],
    "whoSaidThat": [
      {
        "q": "What is your most controversial food opinion?",
        "botSamples": [
          "Pineapple belongs on pizza and I will defend it forever.",
          "Cereal tastes way better when you eat it dry out of a mug.",
          "Cold leftover pizza is superior to fresh hot pizza."
        ]
      },
      {
        "q": "Describe your ultimate 2:00 AM fridge raid creation:",
        "botSamples": [
          "Shredded cheese eaten straight out of the bag by fridge light.",
          "Spicy instant noodles with a slice of cheddar melted on top.",
          "Peanut butter on a tortilla rolled up like a taco."
        ]
      },
      {
        "q": "What snack could you eat a family-sized bag of in one sitting?",
        "botSamples": [
          "Sour cream and onion potato chips without blinking.",
          "Caramel and cheddar popcorn mixed together.",
          "Warm salted pretzel bites with cheese dip."
        ]
      },
      {
        "q": "If you had to eat one meal every day for a month, what is it?",
        "botSamples": [
          "Crispy chicken katsu curry with extra rice.",
          "Fresh salmon poke bowl with spicy mayo.",
          "Homemade grilled cheese and creamy tomato soup."
        ]
      },
      {
        "q": "What food did you hate as a kid that you secretly love now?",
        "botSamples": [
          "Avocado on literally everything.",
          "Roasted brussels sprouts with balsamic glaze.",
          "Dark chocolate and bitter iced americano."
        ]
      },
      {
        "q": "What is your signature dish that you actually know how to cook?",
        "botSamples": [
          "Garlic butter pasta that takes 12 minutes flat.",
          "Fluffy scrambled eggs with way too much butter.",
          "Boxed brownies where I only add the eggs and oil."
        ]
      },
      {
        "q": "What drink order instantly fixes a bad mood?",
        "botSamples": [
          "Brown sugar boba milk tea with extra pearls.",
          "An iced matcha latte with oat milk.",
          "Freshly squeezed mango smoothie on a hot day."
        ]
      },
      {
        "q": "What is the weirdest food combination you genuinely enjoy?",
        "botSamples": [
          "Dipping salty french fries into a vanilla milkshake.",
          "Cream cheese and strawberry jam on a toasted bagel.",
          "Chili oil drizzled over vanilla ice cream."
        ]
      },
      {
        "q": "If you opened a tiny cafe, what would be on the menu?",
        "botSamples": [
          "Only iced lattes, warm croissants, and cozy playlists.",
          "Matcha flights and giant soft-baked cookies.",
          "Late-night toast bar with 20 different toppings."
        ]
      },
      {
        "q": "What restaurant item do you always judge a place by?",
        "botSamples": [
          "How crispy their french fries are.",
          "Whether their iced coffee is watered down.",
          "Their classic Margherita pizza crust."
        ]
      }
    ]
  },
  "lifestyle": {
    "id": "lifestyle",
    "label": "Lifestyle",
    "color": "#BED0BD",
    "questions": [
      {
        "q": "Natural energy peak?",
        "options": [
          "Early Bird",
          "Night Owl"
        ]
      },
      {
        "q": "Ideal Friday night?",
        "options": [
          "Cozy Blanket at Home",
          "Dinner & Hangout Out"
        ]
      },
      {
        "q": "Phone notification style?",
        "options": [
          "Inbox Zero Always",
          "999+ Unread Badges"
        ]
      },
      {
        "q": "Bedroom lighting vibe?",
        "options": [
          "Warm Fairy Lamps",
          "Bright Sunlight"
        ]
      },
      {
        "q": "Morning alarm strategy?",
        "options": [
          "Wake Up on First Ring",
          "5 Snoozes Minimum"
        ]
      },
      {
        "q": "Workspace aesthetic?",
        "options": [
          "Minimal & Tidy Desk",
          "Organized Creative Chaos"
        ]
      },
      {
        "q": "Grocery shopping style?",
        "options": [
          "Strict Checklist Only",
          "Follow Cravings Down Every Aisle"
        ]
      },
      {
        "q": "Rainy Sunday afternoon?",
        "options": [
          "Nap Under a Blanket",
          "Bake or Cook Something New"
        ]
      },
      {
        "q": "Shower temperature?",
        "options": [
          "Steaming Hot",
          "Cool & Refreshing"
        ]
      },
      {
        "q": "Weekend chores?",
        "options": [
          "Finish Everything Saturday Morning",
          "Save It All for Sunday Night"
        ]
      }
    ],
    "sameBrain": [
      {
        "q": "First thing you check when waking up?",
        "options": [
          "Messages & Chats",
          "Time & Weather",
          "Social Media Feed"
        ]
      },
      {
        "q": "Ideal Sunday afternoon recharge?",
        "options": [
          "Long Cozy Nap",
          "Cafe Hopping",
          "Binge-Watching in Bed"
        ]
      },
      {
        "q": "Pick a bedroom vibe:",
        "options": [
          "Minimalist & Clean",
          "Cozy Fairy Lights & Plants",
          "Colorful Posters & Books"
        ]
      },
      {
        "q": "How do you handle a sudden free evening?",
        "options": [
          "Stay Home in Pajamas",
          "Text Friends Last-Minute",
          "Go for a Solo Walk"
        ]
      },
      {
        "q": "Favorite scent for a candle?",
        "options": [
          "Warm Vanilla & Bakery",
          "Fresh Rain & Pine",
          "Lavender & Clean Linen"
        ]
      },
      {
        "q": "Best background noise while working?",
        "options": [
          "Lo-Fi Beats",
          "Rain & Nature Sounds",
          "Complete Silence"
        ]
      },
      {
        "q": "What is always inside your bag?",
        "options": [
          "Lip Balm & Hand Cream",
          "Earbuds & Charger",
          "Emergency Snacks"
        ]
      },
      {
        "q": "Pick your ideal weekend wake-up time:",
        "options": [
          "Before 8:00 AM",
          "Around 10:00 AM",
          "Past Noon"
        ]
      },
      {
        "q": "How do you organize your phone apps?",
        "options": [
          "Color-Coded Folders",
          "Search Bar Only",
          "One Chaotic Home Screen"
        ]
      },
      {
        "q": "Best season to dress for?",
        "options": [
          "Cozy Sweater Autumn",
          "Breezy Spring",
          "Sunny Summer"
        ]
      }
    ],
    "mostLikely": [
      "set 12 morning alarms five minutes apart and still wake up late",
      "say \"on my way\" while still wrapped in a towel at home",
      "buy a dozen houseplants and accidentally turn into a plant parent",
      "fall asleep within 3 minutes of sitting on a comfortable couch",
      "rearrange their entire bedroom furniture at 1:00 AM",
      "keep 75 open browser tabs on their phone without closing any",
      "leave laundry sitting in a clean basket for an entire week",
      "impulse-buy cute stationery they never actually write in",
      "have their phone battery permanently stuck below 10%",
      "become a morning person for three days and immediately quit"
    ],
    "whoSaidThat": [
      {
        "q": "What is a tiny daily habit you refuse to give up?",
        "botSamples": [
          "Listening to music while getting ready every single morning.",
          "Making my bed before I am allowed to check my phone.",
          "Having an iced drink next to me while I work."
        ]
      },
      {
        "q": "What does your ideal lazy Sunday look like?",
        "botSamples": [
          "Sleeping in until noon and ordering takeout in pajamas.",
          "Walking to a cozy bakery and reading at a window seat.",
          "Rewatching my comfort show under three blankets."
        ]
      },
      {
        "q": "What is currently sitting in your online shopping cart?",
        "botSamples": [
          "A cute ceramic mug I definitely do not need.",
          "Cozy oversized loungewear and scented candles.",
          "Tech organizers and random desk gadgets."
        ]
      },
      {
        "q": "What is your biggest pet peeve at home?",
        "botSamples": [
          "People leaving the big overhead lights on at night.",
          "Wet socks touching the bathroom floor.",
          "Dishes left soaking in the sink for three days."
        ]
      },
      {
        "q": "What is the first thing you do when you get home after a long day?",
        "botSamples": [
          "Immediately change into my softest sweatpants.",
          "Throw my bag on the floor and lie flat on my bed.",
          "Wash my face and put on a comfort playlist."
        ]
      },
      {
        "q": "What is one thing you always lose around the house?",
        "botSamples": [
          "My lip balm—I own seven and can never find one.",
          "My phone, usually while it is literally in my hand.",
          "My earbuds case right before I need to leave."
        ]
      },
      {
        "q": "What alarm tone or wake-up routine do you rely on?",
        "botSamples": [
          "Seven alarms spaced two minutes apart.",
          "A gentle harp melody that I now resent deeply.",
          "Sunlight through the window and pure panic."
        ]
      },
      {
        "q": "If you had an unexpected free afternoon with zero chores, what would you do?",
        "botSamples": [
          "Take a two-hour guilt-free afternoon nap.",
          "Go window shopping with an iced drink in hand.",
          "Start a random craft project I will finish next year."
        ]
      },
      {
        "q": "What is on your bedside table right now?",
        "botSamples": [
          "A water bottle, charger, and three half-read books.",
          "Hand cream, lip mask, and a tiny lamp.",
          "Hair ties, receipts, and an empty mug."
        ]
      },
      {
        "q": "What household chore do you secretly enjoy?",
        "botSamples": [
          "Organizing drawers and labeling containers.",
          "Vacuuming because the lines on the rug are satisfying.",
          "Folding warm laundry straight out of the dryer."
        ]
      }
    ]
  },
  "personality": {
    "id": "personality",
    "label": "Personality",
    "color": "#E9A69A",
    "questions": [
      {
        "q": "How do you make big decisions?",
        "options": [
          "Trust Gut Instinct",
          "Make a Pros & Cons List"
        ]
      },
      {
        "q": "In a group chat, you are...",
        "options": [
          "The Meme & Voice Note Sender",
          "The Silent Reader Who Likes Messages"
        ]
      },
      {
        "q": "Battery recharge mode?",
        "options": [
          "Solo Quiet Time",
          "Deep Talks with Friends"
        ]
      },
      {
        "q": "When plans get canceled last minute?",
        "options": [
          "Secretly Relieved",
          "Actually Disappointed"
        ]
      },
      {
        "q": "Compliment reaction?",
        "options": [
          "Say Thank You & Own It",
          "Deflect & Get Shy"
        ]
      },
      {
        "q": "Storytelling style?",
        "options": [
          "Short & Straight to the Point",
          "Full Director’s Cut with Side Quests"
        ]
      },
      {
        "q": "Gift giving style?",
        "options": [
          "Sentimental & Handwritten",
          "Practical & Useful"
        ]
      },
      {
        "q": "Handling stress?",
        "options": [
          "Talk It Out Immediately",
          "Process Quietly Alone First"
        ]
      },
      {
        "q": "Rules & instructions?",
        "options": [
          "Read the Manual First",
          "Figure It Out as You Go"
        ]
      },
      {
        "q": "First impression vibe?",
        "options": [
          "Warm & Chatty Right Away",
          "Observant Until Comfortable"
        ]
      }
    ],
    "sameBrain": [
      {
        "q": "Your role in a group project?",
        "options": [
          "The Planner & Organizer",
          "The Creative Idea Generator",
          "The Last-Minute Finisher"
        ]
      },
      {
        "q": "How do you show someone you care?",
        "options": [
          "Remembering Tiny Details",
          "Sending Funny Memes",
          "Quality Hangout Time"
        ]
      },
      {
        "q": "What motivates you most?",
        "options": [
          "Curiosity & Learning",
          "Making Friends Proud",
          "Personal Peace & Comfort"
        ]
      },
      {
        "q": "When walking into a party, you go straight to...",
        "options": [
          "The Snack Table",
          "The Friend You Know Best",
          "The Household Pet"
        ]
      },
      {
        "q": "Your default text reply speed?",
        "options": [
          "Instant Within Seconds",
          "Within a Few Hours",
          "3 Business Days Later"
        ]
      },
      {
        "q": "Pick a communication superpower:",
        "options": [
          "Always Know What to Say",
          "Read People’s Mood Instantly",
          "Remember Every Name"
        ]
      },
      {
        "q": "How do you celebrate good news?",
        "options": [
          "Call Your Best Friend",
          "Treat Yourself to Good Food",
          "Keep It Quietly Happy Inside"
        ]
      },
      {
        "q": "What makes a conversation unforgettable?",
        "options": [
          "Uncontrollable Laughter",
          "Deep 2 AM Life Talks",
          "Wild Hypothetical Debates"
        ]
      },
      {
        "q": "Your biggest green flag in a friend?",
        "options": [
          "Zero Judgment",
          "Always Shows Up",
          "Great Listener"
        ]
      },
      {
        "q": "When lost in a new place, you...",
        "options": [
          "Check the Map Calmly",
          "Ask a Friendly Local",
          "Keep Walking Confidently"
        ]
      }
    ],
    "mostLikely": [
      "get lost even with Google Maps open right in front of them",
      "reply to a text message in their head and forget to actually send it",
      "befriend every stray cat or dog they pass on the sidewalk",
      "laugh at their own joke before even reaching the punchline",
      "apologize to an inanimate object after bumping into it",
      "accidentally adopt the entire friend group as their personal therapist",
      "start a brand-new hobby every month with full starter gear",
      "remember an embarrassing moment from 6 years ago at 2 AM",
      "turn a 2-minute story into a 25-minute cinematic saga",
      "give the most thoughtful, weirdly accurate birthday gifts"
    ],
    "whoSaidThat": [
      {
        "q": "What is your most irrational fear or tiny phobia?",
        "botSamples": [
          "Calling someone on the phone instead of texting.",
          "Walking past a group of teenagers laughing.",
          "Sending a voice note and accidentally playing it out loud."
        ]
      },
      {
        "q": "What is a compliment you still remember years later?",
        "botSamples": [
          "Someone told me I have the most calming voice.",
          "A friend said hanging out with me feels like a cozy Sunday.",
          "Someone complimented my playlist at a road trip."
        ]
      },
      {
        "q": "How can friends tell when your social battery has hit 0%?",
        "botSamples": [
          "I go completely silent and stare into space with a polite smile.",
          "I start giving one-word replies and looking for the nearest pet.",
          "I suddenly announce I have to wake up early tomorrow."
        ]
      },
      {
        "q": "What hill will you happily die on?",
        "botSamples": [
          "Voice notes longer than 45 seconds should be a podcast.",
          "The book is almost always better than the movie.",
          "Leaving early is the ultimate self-care move."
        ]
      },
      {
        "q": "What is your secret superpower in a friend group?",
        "botSamples": [
          "Remembering everyone’s exact coffee and food order.",
          "Finding the best restaurant within five minutes anywhere.",
          "Giving surprisingly solid advice at 1:00 AM."
        ]
      },
      {
        "q": "What instantly makes you trust someone?",
        "botSamples": [
          "When animals immediately walk up to them.",
          "When they remember a tiny detail I mentioned weeks ago.",
          "When they laugh at my terrible puns."
        ]
      },
      {
        "q": "What is your toxic trait when making plans?",
        "botSamples": [
          "Saying \"let’s hang out soon!\" and disappearing for a month.",
          "Agreeing to plans when energized, regretting it an hour before.",
          "Over-researching the menu three days in advance."
        ]
      },
      {
        "q": "What topic could you give a 20-minute TED Talk on with zero prep?",
        "botSamples": [
          "Why animated movies have the best soundtracks.",
          "The psychology of picking the right seat in a cafe.",
          "Ranking every snack in the convenience store."
        ]
      },
      {
        "q": "What small gesture always brightens your day?",
        "botSamples": [
          "A friend sending a meme saying \"this reminded me of you.\"",
          "Getting a green light right when I am running late.",
          "Someone bringing me a snack without me asking."
        ]
      },
      {
        "q": "If you had a personal warning label, what would it say?",
        "botSamples": [
          "Caution: Needs snacks every three hours to stay friendly.",
          "Warning: Will overthink a three-word text message.",
          "Handle with care before 9:00 AM."
        ]
      }
    ]
  },
  "entertainment": {
    "id": "entertainment",
    "label": "Entertainment",
    "color": "#DCEAF6",
    "questions": [
      {
        "q": "Series watching style?",
        "options": [
          "Binge Whole Season in a Weekend",
          "Savor One Episode a Day"
        ]
      },
      {
        "q": "Comfort rewatch choice?",
        "options": [
          "Sitcom You Know by Heart",
          "Animated Feel-Good Movie"
        ]
      },
      {
        "q": "Music listening habit?",
        "options": [
          "One Song on Repeat 50 Times",
          "Fresh Discovery Playlist Daily"
        ]
      },
      {
        "q": "Movie genre pick?",
        "options": [
          "Mind-Bending Mystery",
          "Heartwarming Rom-Com"
        ]
      },
      {
        "q": "Co-op video game role?",
        "options": [
          "Fearless Frontline Explorer",
          "Support & Resource Collector"
        ]
      },
      {
        "q": "Subtitles when watching?",
        "options": [
          "Always On (Even in English)",
          "Off Unless Foreign Language"
        ]
      },
      {
        "q": "Concert energy?",
        "options": [
          "Front Row Singing Every Lyric",
          "Chill Balcony Vibing"
        ]
      },
      {
        "q": "Book vs. Screen adaptation?",
        "options": [
          "Read the Book First",
          "Watch the Movie First"
        ]
      },
      {
        "q": "Spoiler tolerance?",
        "options": [
          "Zero Spoilers Allowed",
          "Tell Me the Ending Right Now"
        ]
      },
      {
        "q": "Karaoke go-to move?",
        "options": [
          "Dramatic Power Ballad",
          "Upbeat Throwback Pop"
        ]
      }
    ],
    "sameBrain": [
      {
        "q": "Ultimate comfort watch on a rainy day?",
        "options": [
          "Animated Studio Movie",
          "Classic Sitcom Reruns",
          "Cozy Baking Competition"
        ]
      },
      {
        "q": "Best soundtrack vibe for a road trip?",
        "options": [
          "2000s Throwback Hits",
          "Indie Chill Acoustic",
          "High-Energy Pop Anthems"
        ]
      },
      {
        "q": "Pick a game night favorite:",
        "options": [
          "Party Guessing Game",
          "Chaotic Card Game",
          "Co-op Adventure Video Game"
        ]
      },
      {
        "q": "Movie plot twist you love most?",
        "options": [
          "The Secret Mastermind",
          "Time Loop Mystery",
          "Heartwarming Reunion"
        ]
      },
      {
        "q": "What pulls you into a show immediately?",
        "options": [
          "Lovable Found-Family Cast",
          "Stunning Visuals & Art",
          "Fast-Paced Cliffhangers"
        ]
      },
      {
        "q": "Ideal live event night out?",
        "options": [
          "Intimate Acoustic Concert",
          "Comedy Stand-Up Show",
          "Outdoor Night Festival"
        ]
      },
      {
        "q": "Your YouTube rabbit hole at 1 AM?",
        "options": [
          "Miniature Cooking & Crafts",
          "Deep-Dive Video Essays",
          "Funny Animal Compilations"
        ]
      },
      {
        "q": "Pick a fictional world to live in:",
        "options": [
          "Cozy Magic Academy",
          "Peaceful Seaside Town",
          "Futuristic Space Station"
        ]
      },
      {
        "q": "Best era of music?",
        "options": [
          "90s Classics",
          "2000s Nostalgia",
          "Modern Indie & Pop"
        ]
      },
      {
        "q": "How do you discover new favorites?",
        "options": [
          "Friend Recommendations",
          "Algorithm Lucky Finds",
          "Curated Mood Playlists"
        ]
      }
    ],
    "mostLikely": [
      "cry at an animated movie faster than anyone else in the room",
      "guess the entire movie plot twist in the first 10 minutes",
      "listen to the exact same song 80 times in a single week",
      "fall asleep 15 minutes into a movie they insisted on picking",
      "quote obscure sitcom lines in everyday serious conversations",
      "spend an hour scrolling Netflix only to rewatch an old favorite",
      "take karaoke way too seriously like it is a world tour audition",
      "accidentally spoil a show and immediately try to backtrack",
      "create ultra-specific playlists for hyper-specific moods",
      "win a reality TV survival show purely through social charm"
    ],
    "whoSaidThat": [
      {
        "q": "What movie or show have you rewatched an embarrassing number of times?",
        "botSamples": [
          "Spirited Away—it heals my soul every single time.",
          "The Office on loop as background noise while I clean.",
          "Ratatouille, because a rat chef is peak cinema."
        ]
      },
      {
        "q": "What is your ultimate go-to karaoke song?",
        "botSamples": [
          "I Want It That Way with full boy-band choreography.",
          "A dramatic Disney ballad where I hit zero high notes.",
          "Mr. Brightside at maximum volume."
        ]
      },
      {
        "q": "What fictional character do you relate to a little too much?",
        "botSamples": [
          "Any tired character holding an oversized mug of coffee.",
          "The sidekick who just wants to go home and take a nap.",
          "Totoro sleeping peacefully in the middle of the forest."
        ]
      },
      {
        "q": "What song is guaranteed to make you turn the volume all the way up?",
        "botSamples": [
          "Any 2000s pop throwback from middle school.",
          "A cinematic movie score that makes walking feel epic.",
          "Upbeat indie pop that feels like driving at sunset."
        ]
      },
      {
        "q": "What is a popular movie or show you still have not watched?",
        "botSamples": [
          "I have never seen a single episode of Game of Thrones.",
          "Still have not watched Star Wars and at this point I am scared to ask.",
          "I missed the entire Marvel era and just nod along."
        ]
      },
      {
        "q": "What kind of YouTube or TikTok videos dominate your algorithm?",
        "botSamples": [
          "Miniature cooking and cozy room makeovers.",
          "Golden retrievers doing completely normal things.",
          "Two-hour video essays about random mysteries."
        ]
      },
      {
        "q": "If you could live inside any fictional universe, where are you moving?",
        "botSamples": [
          "A peaceful seaside town from a Studio Ghibli film.",
          "A cozy magic school with floating candles and feasts.",
          "Animal Crossing island where paying rent has zero deadline."
        ]
      },
      {
        "q": "What movie ending made you ugly cry?",
        "botSamples": [
          "Coco—every single time without fail.",
          "Toy Story 3 when they hold hands.",
          "Up, within the first ten minutes of the movie."
        ]
      },
      {
        "q": "What game could you beat everyone in this room at?",
        "botSamples": [
          "Mario Kart—watch out for my red shells.",
          "Uno, purely through ruthless strategy.",
          "Trivia night on random pop culture facts."
        ]
      },
      {
        "q": "What is your favorite kind of plot twist?",
        "botSamples": [
          "When the goofy comic-relief character was the mastermind.",
          "A wholesome twist where everyone was secretly helping.",
          "A time-loop reveal that makes the whole movie click."
        ]
      }
    ]
  },
  "travel": {
    "id": "travel",
    "label": "Travel",
    "color": "#C5D8EF",
    "questions": [
      {
        "q": "Dream getaway scenery?",
        "options": [
          "Misty Mountain Cabin",
          "Sunny Coastal Beach"
        ]
      },
      {
        "q": "Trip planning style?",
        "options": [
          "Color-Coded Hour-by-Hour Itinerary",
          "One Pin on Map & Wander"
        ]
      },
      {
        "q": "Airplane seat pick?",
        "options": [
          "Window Seat for Views & Naps",
          "Aisle Seat for Freedom"
        ]
      },
      {
        "q": "Packing philosophy?",
        "options": [
          "Light Carry-On Only",
          "Checked Bag with 5 Backup Outfits"
        ]
      },
      {
        "q": "Airport arrival time?",
        "options": [
          "3 Hours Early Relaxed",
          "Cutting It Close Sprint"
        ]
      },
      {
        "q": "Souvenir preference?",
        "options": [
          "Postcards, Magnets & Trinkets",
          "Local Snacks & Coffee Beans"
        ]
      },
      {
        "q": "City exploration mode?",
        "options": [
          "Walk 20,000 Steps Everywhere",
          "Scenic Train & Cozy Cafes"
        ]
      },
      {
        "q": "Accommodation vibe?",
        "options": [
          "Boutique Local Homestay",
          "Full-Service Resort Hotel"
        ]
      },
      {
        "q": "Vacation mornings?",
        "options": [
          "Sunrise Sightseeing",
          "Sleep In & Late Breakfast"
        ]
      },
      {
        "q": "Camera roll after a trip?",
        "options": [
          "Aesthetic Landscapes & Food",
          "Candid Selfies & Goofy Videos"
        ]
      }
    ],
    "sameBrain": [
      {
        "q": "Dream 4-day getaway destination?",
        "options": [
          "Tokyo Food & Neon Streets",
          "Swiss Alps Cozy Chalet",
          "Bali Beach & Cafes"
        ]
      },
      {
        "q": "Best mode of scenic travel?",
        "options": [
          "Panoramic Window Train",
          "Windows-Down Coastal Drive",
          "Ferry Across Blue Water"
        ]
      },
      {
        "q": "First stop right after hotel check-in?",
        "options": [
          "Local Street Food Market",
          "Cozy Neighborhood Cafe",
          "Scenic Sunset Viewpoint"
        ]
      },
      {
        "q": "What is always #1 in your suitcase?",
        "options": [
          "Comfy Walking Sneakers",
          "Oversized Cozy Hoodie",
          "Instant Film Camera"
        ]
      },
      {
        "q": "Ideal travel companion pace?",
        "options": [
          "See Every Landmark",
          "Slow Cafes & People-Watching",
          "Spontaneous Detours Only"
        ]
      },
      {
        "q": "Best souvenir to bring back for friends?",
        "options": [
          "Unique Local Snacks",
          "Cute Keychains & Magnets",
          "Postcards with Notes"
        ]
      },
      {
        "q": "Pick a dream stay:",
        "options": [
          "Treehouse in the Forest",
          "Overwater Bungalow",
          "Historic City Loft"
        ]
      },
      {
        "q": "Favorite part of flying?",
        "options": [
          "Window Cloud Views",
          "Duty-Free Snack Browse",
          "Landing in a New Place"
        ]
      },
      {
        "q": "Evening activity on vacation?",
        "options": [
          "Night Market Grazing",
          "Stargazing Away from Lights",
          "Live Local Music Spot"
        ]
      },
      {
        "q": "Weather that makes a trip magical?",
        "options": [
          "Crisp Sunny Breeze",
          "Soft Misty Fog",
          "Golden Hour Warmth"
        ]
      }
    ],
    "mostLikely": [
      "pack 14 outfits for a casual 2-day weekend trip",
      "arrive at the airport 4 hours early just to relax at the gate",
      "forget their phone charger or toothbrush on every single trip",
      "make friends with locals despite not speaking the language",
      "get hopelessly lost looking for a \"hidden gem\" cafe",
      "fall asleep before the airplane even finishes taxiing on the runway",
      "fill an entire extra suitcase purely with snacks and souvenirs",
      "build a color-coded spreadsheet itinerary down to the minute",
      "miss a turn on a road trip because they were singing too loud",
      "move to another country spontaneously after one great vacation"
    ],
    "whoSaidThat": [
      {
        "q": "What is #1 on your dream travel bucket list right now?",
        "botSamples": [
          "Eating my way through every convenience store in Tokyo.",
          "Taking a scenic train ride through the Swiss Alps.",
          "Watching the Northern Lights from a warm glass cabin."
        ]
      },
      {
        "q": "What is the funniest or most chaotic thing that happened to you on a trip?",
        "botSamples": [
          "Confidently boarding the wrong train and ending up at the beach.",
          "Packing zero warm clothes for a city that suddenly snowed.",
          "Ordering food by pointing at a picture and getting five plates."
        ]
      },
      {
        "q": "What item do you ALWAYS overpack?",
        "botSamples": [
          "Enough socks and underwear as if emergencies happen twice a day.",
          "Four books when I barely read three pages on the plane.",
          "Five outfits for a two-night weekend trip."
        ]
      },
      {
        "q": "What is your favorite part of staying in a hotel?",
        "botSamples": [
          "Jumping onto the crisp white duvet like a starfish.",
          "Taking the tiny complimentary toiletries home.",
          "Hotel breakfast buffets with miniature jam jars."
        ]
      },
      {
        "q": "What is your airport ritual before boarding a flight?",
        "botSamples": [
          "Buying an overpriced airport snack and iced coffee.",
          "Walking past my gate three times just to make sure it is real.",
          "Downloading five movies and sleeping before takeoff."
        ]
      },
      {
        "q": "What souvenir do you always bring back from a new city?",
        "botSamples": [
          "A cute fridge magnet and local snacks.",
          "Postcards that I write to myself.",
          "A tote bag from a local bookstore or cafe."
        ]
      },
      {
        "q": "Describe your ideal vacation morning:",
        "botSamples": [
          "Waking up slowly and finding the best local bakery nearby.",
          "Sunrise walk while the whole city is still quiet.",
          "Room service coffee on a balcony with a view."
        ]
      },
      {
        "q": "What is a travel rule you never break?",
        "botSamples": [
          "Always keep a portable charger and snacks in my carry-on.",
          "Arrive at the airport at least two hours early.",
          "Never schedule activities before 10:00 AM on vacation."
        ]
      },
      {
        "q": "If you could teleport anywhere for dinner tonight, where are you going?",
        "botSamples": [
          "A tiny ramen shop in a rainy alley in Kyoto.",
          "Fresh pasta by the water in Italy.",
          "A night market in Taipei with endless street food."
        ]
      },
      {
        "q": "What kind of traveler are you when Google Maps gets confused?",
        "botSamples": [
          "Spinning in a circle while staring at the blue dot.",
          "Pretending I meant to take the scenic detour.",
          "Immediately ducking into the nearest cafe to regroup."
        ]
      }
    ]
  },
  "random": {
    "id": "random",
    "label": "Random Little Things",
    "color": "#F0DCE8",
    "questions": [
      {
        "q": "Superpower pick?",
        "options": [
          "Teleportation Anywhere",
          "Time Pause for Extra Naps"
        ]
      },
      {
        "q": "Pen ink color?",
        "options": [
          "Crisp Black Ink",
          "Classic Blue Ink"
        ]
      },
      {
        "q": "Weather you secretly love?",
        "options": [
          "Cool Crisp Autumn Breeze",
          "Warm Golden Sunset"
        ]
      },
      {
        "q": "Socks at home?",
        "options": [
          "Cozy Socks Always On",
          "Barefoot Freedom"
        ]
      },
      {
        "q": "Ice cream container?",
        "options": [
          "Crunchy Waffle Cone",
          "Neat Cup with a Spoon"
        ]
      },
      {
        "q": "Time travel direction?",
        "options": [
          "Visit the Distant Future",
          "Visit a Cozy Past Era"
        ]
      },
      {
        "q": "Pet companion pick?",
        "options": [
          "Playful Loyal Dog",
          "Independent Purring Cat"
        ]
      },
      {
        "q": "Board game night?",
        "options": [
          "Friendly Cooperative Puzzle",
          "Competitive Strategy Showdown"
        ]
      },
      {
        "q": "Toast level?",
        "options": [
          "Light Golden Warm",
          "Extra Crunchy Dark"
        ]
      },
      {
        "q": "If you found a secret door at home?",
        "options": [
          "Open It Immediately",
          "Call a Friend Before Looking"
        ]
      }
    ],
    "sameBrain": [
      {
        "q": "Pick a tiny everyday superpower:",
        "options": [
          "Always Find Front-Row Parking",
          "Never Spill Drinks on Yourself",
          "Instant 8 Hours of Sleep"
        ]
      },
      {
        "q": "Best color for a cozy notebook?",
        "options": [
          "Sage Green",
          "Butter Yellow",
          "Sky Blue"
        ]
      },
      {
        "q": "Which animal has the best life?",
        "options": [
          "Spoiled House Cat",
          "Golden Retriever at the Beach",
          "Capybara in a Hot Spring"
        ]
      },
      {
        "q": "Most satisfying small sound?",
        "options": [
          "Rain Tapping on a Window",
          "Crackling Campfire",
          "Page Turning in a Book"
        ]
      },
      {
        "q": "Pick a classic school supply:",
        "options": [
          "Smooth Gel Pen",
          "Pastel Highlighter Set",
          "Mini Sticky Notes"
        ]
      },
      {
        "q": "Best shape for pasta?",
        "options": [
          "Bowtie Farfalle",
          "Twirly Fusilli",
          "Shell Conchiglie"
        ]
      },
      {
        "q": "If clouds had a flavor, what would it be?",
        "options": [
          "Cotton Candy",
          "Vanilla Whipped Cream",
          "Sweet Coconut Milk"
        ]
      },
      {
        "q": "Pick a lucky charm object:",
        "options": [
          "Smooth River Pebble",
          "Four-Leaf Clover",
          "Vintage Brass Key"
        ]
      },
      {
        "q": "Most elite sandwich cut?",
        "options": [
          "Diagonal Triangles",
          "Straight Halves",
          "Crusts Off Squares"
        ]
      },
      {
        "q": "What belongs in a time capsule?",
        "options": [
          "Polaroid Group Photo",
          "Handwritten Letter",
          "Favorite Playlist Tracklist"
        ]
      }
    ],
    "mostLikely": [
      "survive first in a zombie apocalypse purely by accident",
      "get scammed by a street magician and still tip them enthusiastically",
      "talk to plants and swear they grow faster because of it",
      "win a random radio contest they entered as a joke",
      "have a oddly specific encyclopedic knowledge of useless trivia",
      "trip over completely flat, empty ground",
      "keep a rock or leaf because it had \"good vibes\"",
      "get locked out of their house while taking out the trash",
      "accidentally join the wrong group tour and stay for an hour",
      "become low-key internet famous for a wholesome 5-second clip"
    ],
    "whoSaidThat": [
      {
        "q": "If you could invent a useless superpower, what would it be?",
        "botSamples": [
          "Always knowing the exact second my microwave hits 0:01.",
          "Instantly untangling any pair of wired earbuds.",
          "Making any stray cat walk over for head scratches."
        ]
      },
      {
        "q": "What is the most random object currently within arm’s reach of you?",
        "botSamples": [
          "A half-empty water bottle and a stray receipt.",
          "A cute plushie or stress ball.",
          "Three pens, none of which I have tested recently."
        ]
      },
      {
        "q": "If animals could talk, which one would be the rudest?",
        "botSamples": [
          "Cats—they already judge us silently every day.",
          "Geese, without a single doubt.",
          "Pigeons demanding breadcrumbs like rent money."
        ]
      },
      {
        "q": "What is a childhood belief you held for way too long?",
        "botSamples": [
          "That swallowing a watermelon seed would grow one in my stomach.",
          "That the moon was following our car home.",
          "That adults actually knew what they were doing 100% of the time."
        ]
      },
      {
        "q": "If your life had a theme song whenever you walked into a room, what would it be?",
        "botSamples": [
          "Wii Shop Channel music on a gentle loop.",
          "Soft jazz elevator music.",
          "Dramatic movie trailer drums for no reason."
        ]
      },
      {
        "q": "What is a tiny everyday victory that feels unreasonably good?",
        "botSamples": [
          "Plugging in a USB cable correctly on the first try.",
          "Peeling a sticker off in one clean piece.",
          "Catching something I dropped before it hits the floor."
        ]
      },
      {
        "q": "If you had to survive a zombie apocalypse using only items in your bedroom, what is your weapon?",
        "botSamples": [
          "A heavy hardcover textbook and a metal water bottle.",
          "My desk lamp and pure cardio.",
          "A cozy blanket to hide under until it blows over."
        ]
      },
      {
        "q": "What is the funniest thing you believed or did as a kid?",
        "botSamples": [
          "Trying to balance the light switch right in the middle.",
          "Putting a cape on and thinking I could jump slightly higher.",
          "Saving shiny rocks like they were rare treasure."
        ]
      },
      {
        "q": "If you could rename one color, which color and what is its new name?",
        "botSamples": [
          "Beige should officially be called \"Oat Milk.\"",
          "Sage green should be called \"Cozy Frog.\"",
          "Bright yellow should be called \"Happy Butter.\""
        ]
      },
      {
        "q": "What belongs in the Hall of Fame of cozy things?",
        "botSamples": [
          "Freshly washed bedsheets right after a warm shower.",
          "Rain tapping on the window while you have nowhere to be.",
          "Warm socks straight from the laundry."
        ]
      }
    ]
  }
};

export const LANDING_MODES: {
  id: NookiGameMode;
  title: string;
  subtitle: string;
  tag: string;
  activeBg: string;
}[] = [
  {
    id: "this_or_that",
    title: "This or That",
    subtitle: "2 options · 5 Qs",
    tag: "2 OPTS",
    activeBg: "bg-butter",
  },
  {
    id: "same_brain",
    title: "Same Brain",
    subtitle: "3 options · match",
    tag: "3 OPTS",
    activeBg: "bg-sage",
  },
  {
    id: "most_likely",
    title: "Most Likely To",
    subtitle: "Group vote verdict",
    tag: "VOTE",
    activeBg: "bg-powder",
  },
  {
    id: "who_said_that",
    title: "Who Said That?",
    subtitle: "Write & guess author",
    tag: "QUOTE",
    activeBg: "bg-coral",
  },
];
