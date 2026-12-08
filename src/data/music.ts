import { photos } from './photos';

export type Album = {
  id: string;
  title: string;
  released: string;
  year: number;
  image: string;
  description: string;
  highlight: string;
};

export type Song = {
  title: string;
  albumId: string;
  year: number;
  featuring?: string;
  hit?: boolean; // charted No. 1 or was a major single
};

export const albums: Album[] = [{
  id: 'problem',
  title: "I'm the Problem",
  released: 'May 16, 2025',
  year: 2025,
  image: photos.charlotteLoveSomebody.src,
  description: 'His fourth studio album and longest yet at 37 songs. It debuted at No. 1 on the Billboard 200 with about 493,000 units, the biggest week for any album in 2025. Its singles kept topping country radio well into 2026.',
  highlight: '#1 debut · 37 songs'
}, {
  id: 'otaat',
  title: 'One Thing at a Time',
  released: 'March 3, 2023',
  year: 2023,
  image: photos.charlotteStadium.src,
  description: 'A 36-song set that spent 19 non-consecutive weeks at No. 1 on the Billboard 200. It produced "Last Night", which ruled the Hot 100 for 16 weeks.',
  highlight: '19 weeks at #1'
}, {
  id: 'dangerous',
  title: 'Dangerous: The Double Album',
  released: 'January 8, 2021',
  year: 2021,
  image: photos.mobile2021.src,
  description: 'The 30-song double album that made him a household name. It debuted at No. 1 on the Billboard 200 and the Canadian Albums Chart.',
  highlight: '#1 debut · 30 songs'
}, {
  id: 'iikm',
  title: 'If I Know Me',
  released: 'April 27, 2018',
  year: 2018,
  image: photos.freedomFestPortrait.src,
  description: 'The debut album that started it all. It climbed to No. 1 on Top Country Albums after a record-breaking 114 weeks on the chart.',
  highlight: '#1 after 114 weeks'
}, {
  id: 'collabs',
  title: 'Collaborations & Singles',
  released: 'Various',
  year: 2024,
  image: photos.saltLake2022.src,
  description: 'Hits he recorded with other artists, released outside his own studio albums.',
  highlight: 'Features'
}];

export const albumById = (id: string) => albums.find(a => a.id === id)!;

// A selection of popular tracks. Full track lists are on each streaming service.
export const songs: Song[] = [
// I'm the Problem (2025)
{ title: "I'm the Problem", albumId: 'problem', year: 2025, hit: true },
{ title: 'Love Somebody', albumId: 'problem', year: 2025, hit: true },
{ title: 'What I Want', albumId: 'problem', year: 2025, featuring: 'Tate McRae', hit: true },
{ title: 'Lies Lies Lies', albumId: 'problem', year: 2025, hit: true },
{ title: 'Just in Case', albumId: 'problem', year: 2025, hit: true },
{ title: "Don't We", albumId: 'problem', year: 2025, hit: true },
{ title: '20 Cigarettes', albumId: 'problem', year: 2025, hit: true },
{ title: 'Smile', albumId: 'problem', year: 2025 },
{ title: 'Superman', albumId: 'problem', year: 2025 },
{ title: 'I Got Better', albumId: 'problem', year: 2025 },
{ title: 'Falling Apart', albumId: 'problem', year: 2025 },
{ title: "I Ain't Coming Back", albumId: 'problem', year: 2025, featuring: 'Post Malone' },
{ title: 'Miami', albumId: 'problem', year: 2025, featuring: 'Lil Wayne & Rick Ross' },
{ title: 'Number 3 and Number 7', albumId: 'problem', year: 2025 },
{ title: 'Kick Myself', albumId: 'problem', year: 2025 },
{ title: 'Genesis', albumId: 'problem', year: 2025 },
// One Thing at a Time (2023)
{ title: 'Last Night', albumId: 'otaat', year: 2023, hit: true },
{ title: 'You Proof', albumId: 'otaat', year: 2023, hit: true },
{ title: 'Thought You Should Know', albumId: 'otaat', year: 2023, hit: true },
{ title: "Thinkin' Bout Me", albumId: 'otaat', year: 2023, hit: true },
{ title: 'Everything I Love', albumId: 'otaat', year: 2023, hit: true },
{ title: 'One Thing at a Time', albumId: 'otaat', year: 2023 },
{ title: 'Man Made a Bar', albumId: 'otaat', year: 2023, featuring: 'Eric Church' },
{ title: 'Born with a Beer in My Hand', albumId: 'otaat', year: 2023 },
{ title: "Ain't That Some", albumId: 'otaat', year: 2023 },
{ title: 'I Wrote the Book', albumId: 'otaat', year: 2023 },
{ title: 'Tennessee Fan', albumId: 'otaat', year: 2023 },
{ title: 'Last Drive Down Main', albumId: 'otaat', year: 2023 },
{ title: 'Days That End in Why', albumId: 'otaat', year: 2023 },
{ title: 'Devil Don\'t Know', albumId: 'otaat', year: 2023 },
{ title: 'Me to Me', albumId: 'otaat', year: 2023 },
{ title: 'Single Than She Was', albumId: 'otaat', year: 2023 },
{ title: 'In the Bible', albumId: 'otaat', year: 2023 },
{ title: 'Dying Man', albumId: 'otaat', year: 2023 },
{ title: 'Keith Whitley', albumId: 'otaat', year: 2023 },
{ title: 'Whiskey Friends', albumId: 'otaat', year: 2023 },
{ title: "'98 Braves", albumId: 'otaat', year: 2023 },
{ title: "Don't Think Jesus", albumId: 'otaat', year: 2023 },
{ title: 'Sunrise', albumId: 'otaat', year: 2023 },
// Dangerous: The Double Album (2021)
{ title: 'More Than My Hometown', albumId: 'dangerous', year: 2021, hit: true },
{ title: '7 Summers', albumId: 'dangerous', year: 2021, hit: true },
{ title: 'Wasted on You', albumId: 'dangerous', year: 2021, hit: true },
{ title: 'Sand in My Boots', albumId: 'dangerous', year: 2021, hit: true },
{ title: 'Cover Me Up', albumId: 'dangerous', year: 2021 },
{ title: "Somebody's Problem", albumId: 'dangerous', year: 2021 },
{ title: 'Dangerous', albumId: 'dangerous', year: 2021 },
{ title: 'Warning', albumId: 'dangerous', year: 2021 },
{ title: 'Neon Eyes', albumId: 'dangerous', year: 2021 },
{ title: "Beer Don't", albumId: 'dangerous', year: 2021 },
{ title: "Livin' the Dream", albumId: 'dangerous', year: 2021 },
{ title: 'Your Bartender', albumId: 'dangerous', year: 2021 },
{ title: '865', albumId: 'dangerous', year: 2021 },
{ title: 'Need a Boat', albumId: 'dangerous', year: 2021 },
{ title: "Quittin' Time", albumId: 'dangerous', year: 2021 },
{ title: "Wonderin' Bout the Wind", albumId: 'dangerous', year: 2021 },
{ title: "Whiskey'd My Way", albumId: 'dangerous', year: 2021 },
{ title: 'Outlaw', albumId: 'dangerous', year: 2021, featuring: 'Ben Burgess' },
{ title: "Only Thing That's Gone", albumId: 'dangerous', year: 2021, featuring: 'Chris Stapleton' },
{ title: 'This Bar', albumId: 'dangerous', year: 2021 },
{ title: 'Still Goin Down', albumId: 'dangerous', year: 2021 },
// If I Know Me (2018)
{ title: 'Whiskey Glasses', albumId: 'iikm', year: 2018, hit: true },
{ title: 'Up Down', albumId: 'iikm', year: 2018, featuring: 'Florida Georgia Line', hit: true },
{ title: "Chasin' You", albumId: 'iikm', year: 2018, hit: true },
{ title: 'The Way I Talk', albumId: 'iikm', year: 2018 },
{ title: 'More Surprised Than Me', albumId: 'iikm', year: 2018 },
{ title: 'If I Know Me', albumId: 'iikm', year: 2018 },
{ title: 'Redneck Love Song', albumId: 'iikm', year: 2018 },
{ title: 'Happy Hour', albumId: 'iikm', year: 2018 },
{ title: 'Talkin\' Tennessee', albumId: 'iikm', year: 2018 },
{ title: 'Had Me by Halftime', albumId: 'iikm', year: 2018 },
// Collaborations
{ title: 'I Had Some Help', albumId: 'collabs', year: 2024, featuring: 'Post Malone', hit: true },
{ title: 'Broadway Girls', albumId: 'collabs', year: 2022, featuring: 'Lil Durk' },
{ title: 'Heartless', albumId: 'collabs', year: 2019, featuring: 'Diplo' }];

// ---------- Streaming services ----------
export type ServiceId = 'spotify' | 'apple' | 'amazon' | 'youtube';
export type Service = {
  id: ServiceId;
  name: string;
  color: string;
  textColor: string;
  search: (query: string) => string;
  artist: string;
};
export const services: Service[] = [{
  id: 'spotify',
  name: 'Spotify',
  color: '#1DB954',
  textColor: '#000000',
  search: q => `https://open.spotify.com/search/${encodeURIComponent(q)}`,
  artist: 'https://open.spotify.com/artist/4oUHIQIBe0LHzYfvXNW4QM'
}, {
  id: 'apple',
  name: 'Apple Music',
  color: '#FA243C',
  textColor: '#ffffff',
  search: q => `https://music.apple.com/us/search?term=${encodeURIComponent(q)}`,
  artist: 'https://music.apple.com/us/artist/morgan-wallen/829142092'
}, {
  id: 'amazon',
  name: 'Amazon Music',
  color: '#25D1DA',
  textColor: '#0b0b0c',
  search: q => `https://music.amazon.com/search/${encodeURIComponent(q)}`,
  artist: 'https://music.amazon.com/artists/B00QNUADXK/morgan-wallen'
}, {
  id: 'youtube',
  name: 'YouTube Music',
  color: '#FF0000',
  textColor: '#ffffff',
  search: q => `https://music.youtube.com/search?q=${encodeURIComponent(q)}`,
  artist: 'https://music.youtube.com/search?q=Morgan%20Wallen'
}];
export const serviceById = (id: ServiceId) => services.find(s => s.id === id)!;
export const songQuery = (song: Song) => `${song.title} Morgan Wallen${song.featuring ? ` ${song.featuring}` : ''}`;

const STORAGE_KEY = 'preferredMusicService';
// Default guess: Apple devices lean Apple Music, everyone else Spotify. A saved choice always wins.
export function getPreferredService(): ServiceId {
  const saved = localStorage.getItem(STORAGE_KEY) as ServiceId | null;
  if (saved && services.some(s => s.id === saved)) return saved;
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod|Macintosh/.test(ua) ? 'apple' : 'spotify';
}
export function setPreferredService(id: ServiceId) {
  localStorage.setItem(STORAGE_KEY, id);
}
