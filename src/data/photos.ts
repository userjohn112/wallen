// Photos of Morgan Wallen from Wikimedia Commons. Each one is public domain or under a Creative
// Commons license that allows reuse with credit. Credits are shown on the /credits page.
export type Photo = {
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl?: string;
  page: string;
};
const thumb = (path: string, file: string, width: number) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${file}/${width}px-${file}`;
export const photos = {
  freedomFestWide: {
    src: thumb('0/0e', 'Morgan_Wallen_performing_at_Freedom_Fest_2019-original.jpg', 1280),
    alt: 'Morgan Wallen performing "Whiskey Glasses" at Freedom Fest 2019, Fort Carson, Colorado',
    author: 'U.S. Army photo by Spc. Robert Vicens',
    license: 'Public domain',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_at_Freedom_Fest_2019-original.jpg'
  },
  freedomFestPortrait: {
    src: thumb('d/d2', 'Morgan_Wallen_performing_at_Freedom_Fest_2019.jpg', 960),
    alt: 'Morgan Wallen singing on stage at Freedom Fest 2019',
    author: 'U.S. Army photo by Spc. Robert Vicens',
    license: 'Public domain',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_at_Freedom_Fest_2019.jpg'
  },
  mobile2021: {
    src: thumb('3/3f', 'Morgan_Wallen_Concert_November_13.jpg', 960),
    alt: 'Morgan Wallen on stage in Mobile, Alabama, November 2021',
    author: 'Paul to my Linda',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_Concert_November_13.jpg'
  },
  bristol2021: {
    src: thumb('6/66', 'Morgan_Wallen_performing_in_Bristol%2C_Tennessee_at_Country_Thunder%2C_Photo_by_Andrew_Wendowski.jpg', 960),
    alt: 'Morgan Wallen performing at Country Thunder in Bristol, Tennessee, 2021',
    author: 'Andrew Wendowski',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_in_Bristol,_Tennessee_at_Country_Thunder,_Photo_by_Andrew_Wendowski.jpg'
  },
  saltLake2022: {
    src: thumb('c/cc', 'Morgan_Wallen_performing_in_Salt_Lake_City.png', 1280),
    alt: 'Morgan Wallen performing in Salt Lake City, September 2022',
    author: 'Morganwallen8020',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_in_Salt_Lake_City.png'
  },
  charlotteStadium: {
    src: thumb('f/f8', 'Morgan_Wallen_performing_at_Bank_of_America_Stadium.png', 960),
    alt: 'Morgan Wallen performing "You Proof" at Bank of America Stadium',
    author: 'the CwE',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_at_Bank_of_America_Stadium.png'
  },
  charlotteLoveSomebody: {
    src: thumb('9/99', 'Morgan_Wallen_performing_in_Charlotte.png', 960),
    alt: 'Morgan Wallen performing "Love Somebody" in Charlotte',
    author: 'the CwE',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_in_Charlotte.png'
  },
  dubuque2019: {
    src: thumb('f/ff', 'Morgan_Wallen_in_Dubuque.png', 1280),
    alt: 'Morgan Wallen performing at the Five Flags Center in Dubuque, Iowa, 2019',
    author: 'Telegraph Herald',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_in_Dubuque.png'
  },
  connecticut2018: {
    src: thumb('0/09', 'Morgan_Wallen_%28cropped%29.jpg', 1280),
    alt: 'Morgan Wallen performing in Connecticut, 2018',
    author: 'Mpkat2',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_(cropped).jpg'
  },
  oneNightTour: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Morgan_Wallen_performing_on_his_One_Night_at_a_Time_Tour.png',
    alt: 'Morgan Wallen performing "Last Night" on the One Night at a Time Tour',
    author: 'the CwE',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Morgan_Wallen_performing_on_his_One_Night_at_a_Time_Tour.png'
  }
} satisfies Record<string, Photo>;
export const allPhotos: Photo[] = Object.values(photos);
