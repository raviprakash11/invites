// ALL wedding content lives here. Edit this one file to change names, dates, text.

export const music = '/audio/invitation_bgm.mp3'
export const hashtag = '#AanyaWedsVihaan'

export interface Person {
  first: string
  full: string
  parents: [string, string]
  photo: string
}

export const bride: Person = { first: 'Aanya', full: 'Aanya Sharma', parents: ['Shri Rajesh Sharma', 'Smt. Meera Sharma'], photo: 'bride' }
export const groom: Person = { first: 'Vihaan', full: 'Vihaan Malhotra', parents: ['Shri Sanjay Malhotra', 'Smt. Kavita Malhotra'], photo: 'groom' }
export const grandparents: string[] = [
  'Late Shri Ramnarayan Sharma & Smt. Shanti Devi Sharma',
  'Shri Harbans Lal Malhotra & Smt. Sumitra Devi Malhotra',
]

export const wedding = {
  dateISO: '2027-02-12T19:00:00+05:30',
  dateText: '12 FEBRUARY 2027 · JAIPUR',
  longDate: 'Friday, 12 February 2027',
  tiles: [['12', 'DAY'], ['FEB', 'MONTH'], ['2027', 'YEAR'], ['FRI', 'WEEKDAY']] as [string, string][],
}

export const venue = {
  name: 'Rajmahal Palace',
  address: 'Sawai Ram Singh Road, Jaipur, Rajasthan 302004',
  mapQuery: 'Rajmahal Palace Jaipur', // exact name searched on Google Maps
}

export interface WeddingFunction {
  icon: string
  name: string
  date: string
  time: string
  place: string
  dress: string
  color: string
}

export const functions: WeddingFunction[] = [
  { icon: '🙏', name: 'Ganesh Puja', date: '10 Feb 2027', time: '10:00 AM', place: 'Sharma Residence, C-Scheme', dress: 'Traditional ethnic', color: '#d9770f' },
  { icon: '🌼', name: 'Haldi', date: '10 Feb 2027', time: '4:00 PM', place: 'Palace Lawns', dress: 'Yellow & floral', color: '#e0a800' },
  { icon: '🎨', name: 'Mehendi', date: '10 Feb 2027', time: '7:00 PM', place: 'Courtyard, Rajmahal Palace', dress: 'Green & pastels', color: '#2f7d32' },
  { icon: '🎶', name: 'Sangeet', date: '11 Feb 2027', time: '8:00 PM', place: 'Durbar Hall', dress: 'Glam Indo-western', color: '#8a1c32' },
  { icon: '🐎', name: 'Baraat & Pheras', date: '12 Feb 2027', time: '6:00 PM', place: 'Rajmahal Palace', dress: 'Royal traditional', color: '#b8892b' },
  { icon: '🥂', name: 'Reception', date: '13 Feb 2027', time: '8:00 PM', place: 'Grand Ballroom', dress: 'Cocktail formal', color: '#5E0F1F' },
]

export interface StoryItem {
  icon: string
  when: string
  title: string
  text: string
  /** name of a file in public/images/story/ (e.g. story-1.jpg -> 'story-1') */
  photo: string
}

export const story: StoryItem[] = [
  { icon: '🌸', when: 'Winter 2019', title: 'First hello', text: 'A friend’s rooftop dinner in Delhi, and a conversation that ran well past midnight.', photo: 'story-1' },
  { icon: '☕', when: 'Spring 2020', title: 'The first coffee', text: 'Our first real date, one chai that turned into a whole evening.', photo: 'story-2' },
  { icon: '🏔️', when: 'Autumn 2021', title: 'First trip together', text: 'Mountains, missed trains and a promise to keep exploring side by side.', photo: 'story-3' },
  { icon: '💍', when: 'Winter 2024', title: 'The proposal', text: 'Under a sky of lanterns, one question and the easiest yes.', photo: 'story-4' },
  { icon: '🪔', when: 'Spring 2026', title: 'The roka', text: 'Our families met, blessed us and filled the house with sweets and joy.', photo: 'story-5' },
  { icon: '✨', when: 'Autumn 2026', title: 'The engagement', text: 'Rings exchanged, hearts full, and the countdown began.', photo: 'story-6' },
]

export interface PlaceholderMedia { type: 'placeholder'; label: string; gradient: string }

// Shown only until you add real files to public/images/gallery or public/videos
export const galleryPlaceholders: PlaceholderMedia[] = ([
  ['Our first coffee', '#8a1c32,#5E0F1F'], ['Hills & hand in hand', '#b8892b,#7a5a14'], ['The proposal', '#a02840,#5E0F1F'],
  ['Roka day', '#d9770f,#8a4a0a'], ['Engagement', '#5E0F1F,#2b0610'], ['Together always', '#c9982f,#8a1c32'],
] as [string, string][]).map(([label, g]) => ({ type: 'placeholder' as const, label, gradient: `linear-gradient(145deg,${g})` }))

export const families = [
  { name: 'Sharma Parivar', members: ['Rajesh & Meera Sharma', 'Mahesh & Sunita Sharma', 'Rohan Sharma (brother)', 'Ishita & Karan (cousins)'] },
  { name: 'Malhotra Parivar', members: ['Sanjay & Kavita Malhotra', 'Anil & Rekha Malhotra', 'Kabir Malhotra (brother)', 'Riya & Dev (cousins)'] },
]
export const baalManuhar = 'Aarav, Myra, Zoya & Kian'
