// Videos on Morgan Wallen's own YouTube channel. The first one is shown large.
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/channel/UCzIyoPv6j1MAZpDHKLGP_eA';
export type Video = {
  id: string;
  title: string;
  kind: string;
  length: string;
};
export const videos: Video[] = [
  { id: 'bUjPPBxbQrQ', title: 'Last Night', kind: 'One Record At A Time Sessions', length: '2:46' },
  { id: 'FjBp30kjzTc', title: 'Whiskey Glasses', kind: 'Official video', length: '4:20' },
  { id: 'iBduQb1S-4s', title: "Chasin' You", kind: 'Dream video', length: '3:36' },
  { id: 'uKmg4UbnDLo', title: 'Wasted on You', kind: 'The Dangerous Sessions', length: '3:00' },
  { id: 'hwUixddbmrQ', title: 'I Got Better', kind: 'Official music video', length: '3:33' },
  { id: 'MS82JAkBkDY', title: 'More Than My Hometown', kind: 'Official music video', length: '3:46' },
  { id: 'F7KdQ8CTe5E', title: 'Smile', kind: 'Official music video', length: '5:18' }
];
export const videoUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const videoImage = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
