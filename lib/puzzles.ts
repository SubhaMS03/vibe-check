export type Genre = 'spiritual' | 'cartoon' | 'modern' | 'nature';

export interface Puzzle {
  id: string;
  genre: Genre;
  emojis: string;
  answer: string;
  hint: string;
  options: string[]; // always 4, answer is one of them
}

export const GENRES: Record<Genre, { label: string; emoji: string; color: string; bg: string; description: string }> = {
  spiritual: {
    label: 'Spiritual',
    emoji: '🧘',
    color: 'border-purple-800',
    bg: 'bg-purple-50',
    description: 'Mantras, deities & sacred wisdom',
  },
  cartoon: {
    label: 'Cartoon',
    emoji: '🎠',
    color: 'border-yellow-500',
    bg: 'bg-yellow-50',
    description: 'Characters, movies & shows',
  },
  modern: {
    label: 'Modern',
    emoji: '✨',
    color: 'border-blue-600',
    bg: 'bg-blue-50',
    description: 'Apps, trends & pop culture',
  },
  nature: {
    label: 'Nature',
    emoji: '🌿',
    color: 'border-green-600',
    bg: 'bg-green-50',
    description: 'Animals, plants & the earth',
  },
};

const ALL_PUZZLES: Puzzle[] = [
  // SPIRITUAL
  { id: 's1', genre: 'spiritual', emojis: '🙏 ☀️ 🌸 🔔', answer: 'Morning Prayer', hint: 'A daily ritual at sunrise', options: ['Morning Prayer', 'Sunset Meditation', 'Evening Ceremony', 'Midnight Chant'] },
  { id: 's2', genre: 'spiritual', emojis: '🕉️ 🌀 ☮️ ✨', answer: 'Om Shanti', hint: 'A universal peace mantra', options: ['Om Shanti', 'Hare Krishna', 'Namaste', 'Jai Hind'] },
  { id: 's3', genre: 'spiritual', emojis: '🪷 💧 🧘 🌊', answer: 'Lotus Meditation', hint: 'Finding peace in the stillness of water', options: ['Lotus Meditation', 'Fire Breathing', 'Mountain Pose', 'Desert Walk'] },
  { id: 's4', genre: 'spiritual', emojis: '🌙 ⭐ 🤲 📿', answer: 'Night Prayers', hint: 'Rosary beads under the stars', options: ['Night Prayers', 'Star Gazing', 'Moon Ritual', 'Midnight Yoga'] },
  { id: 's5', genre: 'spiritual', emojis: '🔥 🪔 🌺 🙏', answer: 'Diwali', hint: 'Festival of lights', options: ['Diwali', 'Holi', 'Navratri', 'Pongal'] },
  { id: 's6', genre: 'spiritual', emojis: '💚 🌿 🕊️ 🌍', answer: 'Inner Peace', hint: 'What every soul seeks', options: ['Inner Peace', 'World Hunger', 'Green Energy', 'Forest Bathing'] },
  { id: 's7', genre: 'spiritual', emojis: '🌅 🧎 📖 ✝️', answer: 'Sunday Church', hint: 'Weekly gathering of faith', options: ['Sunday Church', 'Morning Yoga', 'Book Club', 'Sunset Walk'] },
  { id: 's8', genre: 'spiritual', emojis: '🕌 🌙 ⭐ 📿', answer: 'Ramadan', hint: 'Month of fasting and reflection', options: ['Ramadan', 'Eid Al-Adha', 'Hajj Pilgrimage', 'Friday Prayer'] },
  { id: 's9', genre: 'spiritual', emojis: '🏔️ 🌬️ 🧘 🌤️', answer: 'Mountain Retreat', hint: 'Where yogis find clarity', options: ['Mountain Retreat', 'Beach Holiday', 'City Break', 'Desert Trek'] },
  { id: 's10', genre: 'spiritual', emojis: '🌈 🕊️ 💛 🌻', answer: 'Gratitude', hint: 'The highest frequency emotion', options: ['Gratitude', 'Sadness', 'Excitement', 'Courage'] },
  { id: 's11', genre: 'spiritual', emojis: '🪷 🧡 💫 🙌', answer: 'Awakening', hint: 'A spiritual breakthrough moment', options: ['Awakening', 'Sleeping', 'Dancing', 'Crying'] },
  { id: 's12', genre: 'spiritual', emojis: '🌿 🫁 😌 💨', answer: 'Deep Breathing', hint: 'The simplest stress relief', options: ['Deep Breathing', 'Running Fast', 'Loud Singing', 'Cold Shower'] },
  { id: 's13', genre: 'spiritual', emojis: '🌊 🧘 🌬️ 🌏', answer: 'Flow State', hint: 'When you\'re fully present', options: ['Flow State', 'Panic Attack', 'Brain Fog', 'Power Nap'] },
  { id: 's14', genre: 'spiritual', emojis: '🪔 🌸 🤍 📿', answer: 'Buddha', hint: 'The enlightened one', options: ['Buddha', 'Vishnu', 'Allah', 'Jesus'] },
  { id: 's15', genre: 'spiritual', emojis: '💫 🌠 🙏 💜', answer: 'Manifestation', hint: 'Think it, believe it, receive it', options: ['Manifestation', 'Meditation', 'Frustration', 'Imagination'] },

  // CARTOON
  { id: 'c1', genre: 'cartoon', emojis: '🍍 🐠 🌊 🦀', answer: 'SpongeBob', hint: 'Lives under the sea in a pineapple', options: ['SpongeBob', 'Finding Nemo', 'The Little Mermaid', 'Moana'] },
  { id: 'c2', genre: 'cartoon', emojis: '🦁 👑 🌅 🌍', answer: 'The Lion King', hint: 'Simba\'s journey to reclaim his throne', options: ['The Lion King', 'Madagascar', 'Zootopia', 'The Jungle Book'] },
  { id: 'c3', genre: 'cartoon', emojis: '❄️ ⛄ 👸 🏔️', answer: 'Frozen', hint: 'Let it go!', options: ['Frozen', 'Snow White', 'Cinderella', 'Brave'] },
  { id: 'c4', genre: 'cartoon', emojis: '🤖 🌌 🚀 👦', answer: 'Wall-E', hint: 'A robot who falls in love in space', options: ['Wall-E', 'Interstellar', 'Treasure Planet', 'Buzz Lightyear'] },
  { id: 'c5', genre: 'cartoon', emojis: '🐟 🌊 👨 🔍', answer: 'Finding Nemo', hint: 'A father\'s desperate ocean search', options: ['Finding Nemo', 'The Little Mermaid', 'Moana', 'SpongeBob'] },
  { id: 'c6', genre: 'cartoon', emojis: '🐀 👨‍🍳 🇫🇷 🍽️', answer: 'Ratatouille', hint: 'Anyone can cook — even a rat', options: ['Ratatouille', 'Chef', 'Coco', 'Luca'] },
  { id: 'c7', genre: 'cartoon', emojis: '🧸 🌈 🍯 🐝', answer: 'Winnie the Pooh', hint: 'A bear of very little brain', options: ['Winnie the Pooh', 'Paddington', 'Baloo', 'Yogi Bear'] },
  { id: 'c8', genre: 'cartoon', emojis: '🚗 👀 ❤️ 🏎️', answer: 'Cars', hint: 'Ka-chow!', options: ['Cars', 'Fast & Furious', 'Herbie', 'Speed Racer'] },
  { id: 'c9', genre: 'cartoon', emojis: '👧 🌀 🏠 🐕', answer: 'Wizard of Oz', hint: 'There\'s no place like home', options: ['Wizard of Oz', 'Alice in Wonderland', 'Peter Pan', 'Coraline'] },
  { id: 'c10', genre: 'cartoon', emojis: '🦸 👧 💪 🌆', answer: 'The Incredibles', hint: 'A superhero family in disguise', options: ['The Incredibles', 'Big Hero 6', 'Megamind', 'Shazam'] },
  { id: 'c11', genre: 'cartoon', emojis: '🧒 🎪 🤥 🪵', answer: 'Pinocchio', hint: 'His nose grows when he lies', options: ['Pinocchio', 'Gepetto', 'Jiminy Cricket', 'Dumbo'] },
  { id: 'c12', genre: 'cartoon', emojis: '🐘 🎩 🦋 🎪', answer: 'Dumbo', hint: 'The flying elephant', options: ['Dumbo', 'Bambi', 'Fantasia', 'Jungle Book'] },
  { id: 'c13', genre: 'cartoon', emojis: '🧙 🪄 ⚡ 🦉', answer: 'Harry Potter', hint: 'The boy who lived', options: ['Harry Potter', 'Merlin', 'Gandalf', 'Doctor Strange'] },
  { id: 'c14', genre: 'cartoon', emojis: '🐻 🐼 🥋 🍜', answer: 'Kung Fu Panda', hint: 'Skadoosh!', options: ['Kung Fu Panda', 'Mulan', 'Moana', 'Shrek'] },
  { id: 'c15', genre: 'cartoon', emojis: '👧 🍄 🐛 🃏', answer: 'Alice in Wonderland', hint: 'Down the rabbit hole', options: ['Alice in Wonderland', 'Coraline', 'Labyrinth', 'Matilda'] },

  // MODERN
  { id: 'm1', genre: 'modern', emojis: '📱 ❤️ 🔥 👆', answer: 'Tinder', hint: 'Swipe right to match', options: ['Tinder', 'Bumble', 'Hinge', 'Instagram'] },
  { id: 'm2', genre: 'modern', emojis: '🎵 👻 📸 ⏱️', answer: 'TikTok', hint: '15 seconds of fame for everyone', options: ['TikTok', 'Snapchat', 'Instagram Reels', 'YouTube Shorts'] },
  { id: 'm3', genre: 'modern', emojis: '🛍️ 📦 🚚 ⚡', answer: 'Amazon Prime', hint: 'Two-day delivery changed everything', options: ['Amazon Prime', 'DoorDash', 'Instacart', 'Shopify'] },
  { id: 'm4', genre: 'modern', emojis: '🎮 👥 🏝️ 🪂', answer: 'Fortnite', hint: 'Battle royale on an island', options: ['Fortnite', 'Minecraft', 'Roblox', 'PUBG'] },
  { id: 'm5', genre: 'modern', emojis: '🎵 🟢 🎧 📱', answer: 'Spotify', hint: 'Green circles and playlists', options: ['Spotify', 'Apple Music', 'SoundCloud', 'Pandora'] },
  { id: 'm6', genre: 'modern', emojis: '🚗 📍 💳 ⭐', answer: 'Uber', hint: 'Rate your driver out of 5', options: ['Uber', 'Lyft', 'Tesla', 'Google Maps'] },
  { id: 'm7', genre: 'modern', emojis: '🏠 🗓️ 🌍 🛏️', answer: 'Airbnb', hint: 'Sleep in a stranger\'s home worldwide', options: ['Airbnb', 'Booking.com', 'Vrbo', 'Hotels.com'] },
  { id: 'm8', genre: 'modern', emojis: '💬 🔵 👍 📰', answer: 'Facebook', hint: 'The original social network', options: ['Facebook', 'Twitter', 'LinkedIn', 'MySpace'] },
  { id: 'm9', genre: 'modern', emojis: '🤖 💬 🧠 ✨', answer: 'ChatGPT', hint: 'The AI that changed everything in 2022', options: ['ChatGPT', 'Google', 'Siri', 'Alexa'] },
  { id: 'm10', genre: 'modern', emojis: '🎬 ❤️ 📺 🍿', answer: 'Netflix', hint: 'Are you still watching?', options: ['Netflix', 'HBO Max', 'Disney+', 'Hulu'] },
  { id: 'm11', genre: 'modern', emojis: '🐦 💬 # 🌐', answer: 'Twitter/X', hint: 'The bird app that became X', options: ['Twitter/X', 'Reddit', 'Mastodon', 'Threads'] },
  { id: 'm12', genre: 'modern', emojis: '📸 🔲 📷 💜', answer: 'Instagram', hint: 'Filters changed photography forever', options: ['Instagram', 'Pinterest', 'VSCO', 'Flickr'] },
  { id: 'm13', genre: 'modern', emojis: '🎮 🟪 💬 🕹️', answer: 'Twitch', hint: 'Watch people play video games live', options: ['Twitch', 'YouTube Gaming', 'Discord', 'Steam'] },
  { id: 'm14', genre: 'modern', emojis: '🛵 🍕 📍 ⏱️', answer: 'DoorDash', hint: 'Food delivered to your door in 30 min', options: ['DoorDash', 'Uber Eats', 'Grubhub', 'Postmates'] },
  { id: 'm15', genre: 'modern', emojis: '💻 🐙 👨‍💻 🔀', answer: 'GitHub', hint: 'Where developers store their code', options: ['GitHub', 'GitLab', 'Jira', 'Slack'] },

  // NATURE
  { id: 'n1', genre: 'nature', emojis: '🦋 🌺 🌿 ☀️', answer: 'Spring Garden', hint: 'When flowers bloom after winter', options: ['Spring Garden', 'Summer Beach', 'Autumn Forest', 'Winter Snow'] },
  { id: 'n2', genre: 'nature', emojis: '🌊 🐋 🧊 ❄️', answer: 'Arctic Ocean', hint: 'The coldest and most remote sea', options: ['Arctic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Dead Sea'] },
  { id: 'n3', genre: 'nature', emojis: '🦁 🌿 🌅 🐘', answer: 'African Safari', hint: 'Where the Big Five roam free', options: ['African Safari', 'Amazon Jungle', 'Australian Outback', 'Indian Forest'] },
  { id: 'n4', genre: 'nature', emojis: '🌋 🔥 💨 🪨', answer: 'Volcano', hint: 'Earth\'s most dramatic eruption', options: ['Volcano', 'Earthquake', 'Tsunami', 'Tornado'] },
  { id: 'n5', genre: 'nature', emojis: '🐝 🌻 🍯 🌸', answer: 'Pollination', hint: 'How bees keep our food growing', options: ['Pollination', 'Hibernation', 'Migration', 'Photosynthesis'] },
  { id: 'n6', genre: 'nature', emojis: '🌈 🌧️ ☀️ 💧', answer: 'Rainbow', hint: 'After every storm', options: ['Rainbow', 'Thunderstorm', 'Sunrise', 'Waterfall'] },
  { id: 'n7', genre: 'nature', emojis: '🦅 🏔️ 🌬️ 🌤️', answer: 'Eagle in the Mountains', hint: 'King of the sky, ruler of peaks', options: ['Eagle in the Mountains', 'Penguin in Antarctica', 'Dolphin in the Sea', 'Tiger in the Jungle'] },
  { id: 'n8', genre: 'nature', emojis: '🐢 🌊 🥚 🏖️', answer: 'Sea Turtle Nesting', hint: 'They return to the same beach every year', options: ['Sea Turtle Nesting', 'Whale Migration', 'Crab Walk', 'Dolphin Birth'] },
  { id: 'n9', genre: 'nature', emojis: '🍂 🍁 🌳 🌬️', answer: 'Autumn', hint: 'Leaves change color before they fall', options: ['Autumn', 'Spring', 'Monsoon', 'Winter'] },
  { id: 'n10', genre: 'nature', emojis: '🌙 🦉 🌿 🐛', answer: 'Night Forest', hint: 'When nocturnal creatures wake up', options: ['Night Forest', 'Deep Ocean', 'Desert Dawn', 'Mountain Top'] },
  { id: 'n11', genre: 'nature', emojis: '🐬 🌊 💙 🎵', answer: 'Dolphin Song', hint: 'They communicate through clicks and whistles', options: ['Dolphin Song', 'Whale Call', 'Shark Hunt', 'Mermaid Tale'] },
  { id: 'n12', genre: 'nature', emojis: '🌿 ☔ 🐸 🌺', answer: 'Rainforest', hint: '50% of Earth\'s species live here', options: ['Rainforest', 'Mangrove', 'Wetland', 'Swamp'] },
  { id: 'n13', genre: 'nature', emojis: '⭐ 🌌 🔭 🌙', answer: 'Stargazing', hint: 'Best done far from city lights', options: ['Stargazing', 'Solar Eclipse', 'Moonwalk', 'Comet Watch'] },
  { id: 'n14', genre: 'nature', emojis: '🐺 🌕 🌲 ❄️', answer: 'Wolf Howling at the Moon', hint: 'A symbol of wild freedom', options: ['Wolf Howling at the Moon', 'Bear Hibernating', 'Fox Running', 'Deer Grazing'] },
  { id: 'n15', genre: 'nature', emojis: '🌊 🐠 🪸 🤿', answer: 'Coral Reef', hint: 'The rainforests of the sea', options: ['Coral Reef', 'Deep Sea Trench', 'Kelp Forest', 'Tidal Pool'] },
];

export function getDailyPuzzle(genre: Genre): Puzzle {
  const genrePuzzles = ALL_PUZZLES.filter(p => p.genre === genre);
  const start = new Date('2024-01-01');
  const today = new Date();
  const diffDays = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return genrePuzzles[diffDays % genrePuzzles.length];
}

export function getPuzzleDay(): number {
  const start = new Date('2024-01-01');
  const today = new Date();
  return Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}
