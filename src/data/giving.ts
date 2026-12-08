// Giving record compiled from morganwallenfoundation.org (press page and feed) and news coverage.
// Amounts are shown only where a source states them.
export type GivingCategory = 'Music' | 'Sports' | 'Relief' | 'Community' | 'Wishes';
export type Gift = {
  date: string; // display date
  year: number;
  recipient: string;
  location: string;
  amount?: string;
  what: string;
  category: GivingCategory;
  source: string;
};

export const FOUNDATION_URL = 'https://morganwallenfoundation.org/';
export const FOUNDATION_DONATE_URL = 'https://themorganwallenfoundation.networkforgood.com/';

export const foundationFacts = [{
  value: '2021',
  label: 'Year founded'
}, {
  value: '$3',
  label: 'From every concert ticket'
}, {
  value: '$1M+',
  label: 'In instruments to 26 schools on the 2026 tour'
}, {
  value: '~10',
  label: 'Baseball fields restored'
}];

export const programs = [{
  name: 'Tour Give Back',
  text: 'Leaves something lasting in every state Morgan plays. The 2024 and 2025 tours delivered over $1 million to schools in need, and the 2026 stadium run gave over $1 million in instruments to 26 schools in tour cities.'
}, {
  name: 'One Instrument at a Time',
  text: 'Started in 2024 with Mr. Holland\'s Opus Foundation, which helps pick deserving schools. The first round sent $500,000 in instruments to schools in 14 tour cities.'
}, {
  name: 'One Field at a Time',
  text: 'Launched in 2023 with MLB clubs including the Boston Red Sox, Chicago Cubs and Atlanta Braves to refurbish youth baseball fields in tour states. About ten fields restored so far.'
}, {
  name: 'Disaster & Community Relief',
  text: 'Helps communities in crisis with food, critical supplies, meals for first responders and groceries, from Tennessee floods to Hurricane Helene.'
}];

export const partners = ['Mr. Holland\'s Opus Foundation', 'American Red Cross', 'Second Harvest Food Bank of East Tennessee', 'Habitat for Humanity of Greater Nashville', 'MLB-MLBPA Youth Development Foundation', 'Cubs Charities', 'Red Sox Foundation', 'Atlanta Braves Foundation', 'The Salvation Army', 'Make-A-Wish', 'Greater Good Music', 'Music for All (London)', 'Ethan\'s Smile', 'Covenant School Community Fund', 'Chicago Park District', 'Knox County Schools'];

const P = 'https://morganwallenfoundation.org/';
export const gifts: Gift[] = [{
  date: 'Aug 2026',
  year: 2026,
  recipient: 'Sto-Rox Junior/Senior High School',
  location: 'Pittsburgh, PA',
  amount: '$40,000',
  what: 'Instruments, part of over $1M given to 26 schools on the Still The Problem Tour.',
  category: 'Music',
  source: `${P}morgan-wallen-wraps-his-stadium-tour-after-donating-1-million-worth-of-instruments-to-schools/`
}, {
  date: 'Jul 2026',
  year: 2026,
  recipient: 'Legacy High School',
  location: 'North Las Vegas, NV',
  amount: '$38,000+',
  what: 'New string and brass instruments for the music program.',
  category: 'Music',
  source: `${P}morgan-wallen-donates-nearly-40000-for-new-instruments-to-north-las-vegas-high-school-music-program/`
}, {
  date: 'Jun 2026',
  year: 2026,
  recipient: 'Eastwood Middle, Oakdale Elementary & Alberta School of Performing Arts',
  location: 'Tuscaloosa, AL',
  amount: '$65,000+',
  what: 'Band and percussion instruments through the 2026 Tour Give Back Program.',
  category: 'Music',
  source: 'https://995qyk.com/2026/06/04/morgan-wallen-foundation-gives-65000-in-instruments-to-three-tuscaloosa-schools/'
}, {
  date: 'Mar 2026',
  year: 2026,
  recipient: 'Gibbs High School (his alma mater)',
  location: 'Corryton, TN',
  amount: '$1.2 million',
  what: 'Upgrades to the baseball field, renamed Morgan Wallen Field in 2025. Accepted by Knox County Schools in April 2026.',
  category: 'Sports',
  source: `${P}wallen-donates-1-2-million-to-update-his-old-high-school-baseball-field/`
}, {
  date: 'Jan 2026',
  year: 2026,
  recipient: 'West High School orchestra',
  location: 'Knoxville, TN',
  amount: '$38,717',
  what: 'String instruments for a newly created orchestra program.',
  category: 'Music',
  source: 'https://www.yahoo.com/entertainment/music/articles/morgan-wallen-foundation-funds-instruments-020800120.html'
}, {
  date: 'Jul 2025',
  year: 2025,
  recipient: 'Mill Creek Middle School',
  location: 'Kent, WA',
  amount: '$42,231',
  what: 'Instruments and equipment, including a digital piano.',
  category: 'Music',
  source: `${P}morgan-wallen-foundation-provides-grant-to-kent-middle-school/`
}, {
  date: 'Jul 2025',
  year: 2025,
  recipient: 'Gulf Shores High School band',
  location: 'Gulf Shores, AL',
  amount: '$38,920',
  what: 'Marimbas, vibraphones and xylophones via Mr. Holland\'s Opus Foundation.',
  category: 'Music',
  source: `${P}gulf-shores-high-school-band-receives-new-percussion-equipment-from-mwf/`
}, {
  date: 'Jul 2025',
  year: 2025,
  recipient: 'Camp Paradise Valley (The Salvation Army)',
  location: 'East Tennessee',
  amount: '$15,000',
  what: 'Sent 35 children from underserved communities to music and art camp.',
  category: 'Community',
  source: `${P}morgan-wallen-foundation-grant-to-send-35-children-to-music-and-art-camp/`
}, {
  date: 'Jun 2025',
  year: 2025,
  recipient: 'James Madison & S.P. Waltrip High Schools',
  location: 'Houston, TX',
  what: 'Musical instruments to kick off the I\'m The Problem Tour.',
  category: 'Music',
  source: `${P}morgan-wallen-celebrates-the-start-of-his-im-the-problem-tour-by-donating-musical-instruments-to-two-houston-schools/`
}, {
  date: 'Oct 2024',
  year: 2024,
  recipient: 'One Instrument at a Time',
  location: '14 tour cities',
  amount: '$500,000',
  what: 'Instruments for school music programs, including Donelson Middle School in Nashville.',
  category: 'Music',
  source: `${P}morgan-wallen-foundation-donates-500000-worth-of-musical-instruments-to-schools-through-one-instrument-at-a-time/`
}, {
  date: 'Oct 2024',
  year: 2024,
  recipient: 'Second Harvest Food Bank of East Tennessee',
  location: 'East Tennessee',
  what: 'Over 140,000 pounds of food and 106,000+ meals for Hurricane Helene relief.',
  category: 'Relief',
  source: `${P}morgan-wallen-foundation-donates-over-140000-pounds-of-food-to-hurricane-relief-efforts/`
}, {
  date: 'Sep 2024',
  year: 2024,
  recipient: 'American Red Cross',
  location: 'Southeast U.S.',
  amount: '$500,000',
  what: 'Hurricane Helene disaster relief.',
  category: 'Relief',
  source: 'https://www.billboard.com/music/country/morgan-wallen-donates-red-cross-hurricane-helene-relief-efforts-1235789228/'
}, {
  date: 'Sep 2024',
  year: 2024,
  recipient: 'Gibbs Ruritan Park (Gibbs Youth Sports)',
  location: 'Knox County, TN',
  amount: '$140,000',
  what: 'Field renovation, new field house, indoor batting cages and seating repairs.',
  category: 'Sports',
  source: `${P}gibbs-ruritan-park-to-be-renovated-after-140000-donation-by-morgan-wallen-foundation/`
}, {
  date: 'Aug 2024',
  year: 2024,
  recipient: 'Make-A-Wish',
  location: 'Kansas City, MO',
  what: 'Granted a wish for a 6-year-old fan with a heart condition to meet Morgan backstage.',
  category: 'Wishes',
  source: `${P}morgan-wallen-makes-a-dream-come-true-for-young-fan-battling-heart-condition/`
}, {
  date: 'Jun 2024',
  year: 2024,
  recipient: 'Powell High School band',
  location: 'Knoxville, TN',
  amount: '$7,500',
  what: 'Toward a new drum line.',
  category: 'Music',
  source: `${P}how-the-morgan-wallen-foundation-is-helping-to-buy-drums-for-the-powell-high-band/`
}, {
  date: 'Jun 2024',
  year: 2024,
  recipient: 'Roy Harmon Field & New Market Field',
  location: 'Jefferson City, TN',
  amount: '$100,000',
  what: 'Baseball field revitalization through the city parks department and Little League.',
  category: 'Sports',
  source: `${P}morgan-wallen-foundation-donates-100000-for-baseball-field-revitalization-efforts-in-jefferson-city-tennessee/`
}, {
  date: 'May 2024',
  year: 2024,
  recipient: 'Cincinnati U12 youth baseball team',
  location: 'Cincinnati, OH',
  what: 'Sponsored the team\'s trip to the Cooperstown Dreams Park tournament.',
  category: 'Sports',
  source: `${P}good-vibes-morgan-wallen-is-sending-this-local-baseball-team-to-cooperstown/`
}, {
  date: 'Apr 2024',
  year: 2024,
  recipient: 'Make-A-Wish Mississippi',
  location: 'Oxford, MS',
  what: 'A 12-year-old fan met Morgan at his Oxford concert.',
  category: 'Wishes',
  source: `${P}richton-girls-make-a-wish-coming-true/`
}, {
  date: 'Feb 2024',
  year: 2024,
  recipient: 'Music for All',
  location: 'London, UK',
  what: 'Donation to the UK music charity.',
  category: 'Music',
  source: `${P}morgan-wallen-foundation-donates-to-music-for-all-london-uk/`
}, {
  date: 'Nov 2023',
  year: 2023,
  recipient: 'Atlanta Braves Foundation RBI Program',
  location: 'Atlanta, GA',
  amount: '$100,000',
  what: 'Youth baseball and softball.',
  category: 'Sports',
  source: `${P}morgan-wallen-foundation-presents-donation-to-atlanta-braves-rbi-program/`
}, {
  date: 'Sep 2023',
  year: 2023,
  recipient: 'Adrian Burnett Elementary School',
  location: 'Knoxville, TN',
  amount: '$20,000',
  what: 'Surprise grant for music teacher Tom Walsh.',
  category: 'Music',
  source: `${P}morgan-wallen-makes-knoxville-music-teachers-day-with-surprise-20000-gift/`
}, {
  date: 'Aug 2023',
  year: 2023,
  recipient: 'Red Sox Foundation RBI Program',
  location: 'Lawrence, MA',
  what: 'Renovation of the Howard Playstead Fields.',
  category: 'Sports',
  source: `${P}morgan-wallen-foundation-presents-grant-to-red-sox-foundation-for-local-field-renovations/`
}, {
  date: 'Aug 2023',
  year: 2023,
  recipient: 'Covenant School Community Fund',
  location: 'Nashville, TN',
  what: 'Performed at "A Covenant Knight" benefit concert at the Grand Ole Opry.',
  category: 'Community',
  source: `${P}a-night-of-support-for-nashvilles-covenant-school-feat-morgan-wallen-jason-aldean-and-more-livestreaming-tonight/`
}, {
  date: 'Aug 2023',
  year: 2023,
  recipient: 'Parkwood Community Club (with Habitat for Humanity)',
  location: 'North Nashville, TN',
  amount: '$500,000',
  what: 'Restoring historic ballfields, matched by the MLB-MLBPA Youth Development Foundation for $1M+ total.',
  category: 'Sports',
  source: `${P}morgan-wallen-foundation-mlb-team-up-to-pledge-1-million-to-transform-parkwood-community-club-in-north-nashville/`
}, {
  date: 'Jul 2023',
  year: 2023,
  recipient: 'Ethan\'s Smile',
  location: 'San Diego, CA',
  what: 'Donation to the foundation honoring Ethan Chapin.',
  category: 'Community',
  source: `${P}morgan-wallen-and-mom-meet-with-idaho-murder-victims-family-in-full-circle-mama-moment-backstage/`
}, {
  date: 'Jun 2023',
  year: 2023,
  recipient: 'Bessemer Park (with Cubs Charities)',
  location: 'Chicago, IL',
  amount: '$100,000',
  what: 'Full baseball field renovation, $250,000 total with Cubs Charities.',
  category: 'Sports',
  source: `${P}morgan-wallen-foundation-and-cubs-charities-unite-pledging-250k-to-transform-chicagos-bessemer-park-baseball-field/`
}, {
  date: 'Mar 2023',
  year: 2023,
  recipient: 'Gibbs High School',
  location: 'Corryton, TN',
  amount: '$35,000',
  what: 'Band, chorus and baseball programs, given at a surprise concert for seniors.',
  category: 'Music',
  source: `${P}morgan-wallen-makes-major-donation-to-his-high-school-during-hometown-visit/`
}, {
  date: 'Nov 2022',
  year: 2022,
  recipient: 'Greater Good Music',
  location: 'Nationwide',
  what: 'Thanksgiving meals for 2,000 families in need.',
  category: 'Relief',
  source: `${P}press/`
}, {
  date: 'Jul 2022',
  year: 2022,
  recipient: 'Humphreys County youth baseball',
  location: 'Humphreys County, TN',
  what: 'Helped send a local team to the World Series.',
  category: 'Sports',
  source: `${P}press/`
}, {
  date: 'Sep 2021',
  year: 2021,
  recipient: '"Morgan Wallen & Friends" benefit',
  location: 'Humphreys County, TN',
  amount: '$725,000 raised',
  what: 'Flood relief after deadly flash flooding in Middle Tennessee.',
  category: 'Relief',
  source: `${P}press/`
}];
