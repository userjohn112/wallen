import { GivingCategory } from './giving';
import { photos } from './photos';

// Content for the foundation guide pages. Facts come from morganwallenfoundation.org (December 2026),
// retold in our own words. Photos and partner logos are from the same site and belong to their owners.
const SITE = 'https://morganwallenfoundation.org/';
export const FOUNDATION_CONTACT_URL = `${SITE}contact-us/`;
export const FOUNDATION_INSTAGRAM = 'https://instagram.com/morganwallenfoundation';
export const FOUNDATION_FACEBOOK = 'https://facebook.com/morganwallenfoundation';

const files = import.meta.glob<string>('../assets/foundation/**/*.jpg', { eager: true, import: 'default' });
export const foundationImage = (name: string): string | undefined => files[`../assets/foundation/${name}.jpg`];

export const foundationNav = [
  { label: 'Home', path: '/giving' },
  { label: 'Our Story', path: '/giving/our-story' },
  { label: 'Impact', path: '/giving/impact' },
  { label: 'Press', path: '/giving/press' },
  { label: 'FAQs', path: '/giving/faqs' },
  { label: 'Contact Us', path: '/giving/contact' }
];

export type Milestone = {
  year: string;
  kind: 'music' | 'sports' | 'community';
  text: string;
  images?: [file: string, alt: string][];
};
export const milestones: Milestone[] = [
  { year: '1996', kind: 'music', text: "Three-year-old Morgan begins singing at his father's church in Sneedville, Tennessee. He and his two younger sisters learn three-part harmony.", images: [['story-1', 'Morgan as a small boy in a cowboy hat with a toy guitar'], ['story-2', 'Morgan singing in church with his two sisters']] },
  { year: '1997', kind: 'sports', text: 'He picks up baseball at four and goes on to play for 13 years.' },
  { year: '1998', kind: 'music', text: 'He asks for a violin for Christmas at age five, and gets one along with lessons.', images: [['story-3', 'Young Morgan playing the violin']] },
  { year: '2000', kind: 'music', text: 'Piano lessons start when he is seven.', images: [['story-4', 'Young Morgan at the piano']] },
  { year: '2008', kind: 'sports', text: 'Baseball comes first. He stands out as a shortstop and pitcher for Gibbs High School in Knoxville.', images: [['story-6', 'Morgan in his Eagles baseball uniform, number 7']] },
  { year: '2009', kind: 'sports', text: 'College scouts are watching, but a serious elbow injury after his junior year ends his baseball plans.' },
  { year: '2010', kind: 'music', text: 'He goes back to music and teaches himself guitar from music charts taped to his bedroom wall. He writes his first song at 18.' },
  { year: '2014', kind: 'music', text: 'His mom signs him up for The Voice when he is 20.' },
  { year: '2015', kind: 'music', text: 'He lands a record deal with Big Loud Records.', images: [['story-7', 'Morgan on stage with a guitar, facing a full stadium']] },
  { year: '2021', kind: 'community', text: 'He starts the Morgan Wallen Foundation to open up sports and music to more kids and to help communities in need.', images: [['story-8', 'Morgan and a group holding a $100,000 check for the Chicago Park District, June 2023']] }
];

export type PressItem = {
  date: string; // ISO date, also the photo's file name unless `image` is set
  image?: string;
  title: string;
  category: GivingCategory;
  slug: string;
};
export const pressUrl = (item: PressItem) => `${SITE}${item.slug}/`;
// Stories about children with illnesses show a concert photo instead of the child.
const wishPhotos: Record<string, string> = {
  '2024-08-05': photos.charlotteStadium.src,
  '2024-05-21': photos.charlotteLoveSomebody.src,
  '2024-04-18': photos.mobile2021.src
};
export const pressImage = (item: PressItem) => wishPhotos[item.date] ?? foundationImage(`press/${item.image ?? item.date}`);
export const press: PressItem[] = [
  { date: '2026-08-04', category: 'Music', title: 'Stadium tour ends with $1 million in instruments given to schools', slug: 'morgan-wallen-wraps-his-stadium-tour-after-donating-1-million-worth-of-instruments-to-schools' },
  { date: '2026-07-30', category: 'Music', title: 'Nearly $40,000 in new instruments for a North Las Vegas high school', slug: 'morgan-wallen-donates-nearly-40000-for-new-instruments-to-north-las-vegas-high-school-music-program' },
  { date: '2026-03-29', category: 'Community', title: 'Inside the give back: instruments, fields and communities', slug: 'the-give-back-how-wallen-is-leveling-the-playing-field-one-instrument-one-field-and-one-community-at-a-time' },
  { date: '2026-03-28', category: 'Sports', title: '$1.2 million to update his old high school baseball field', slug: 'wallen-donates-1-2-million-to-update-his-old-high-school-baseball-field' },
  { date: '2025-07-21', category: 'Music', title: 'Music grant for Mill Creek Middle School in Kent, Washington', slug: 'morgan-wallen-foundation-provides-grant-to-kent-middle-school' },
  { date: '2025-07-09', category: 'Music', title: 'Gulf Shores High School band gets new percussion', slug: 'gulf-shores-high-school-band-receives-new-percussion-equipment-from-mwf' },
  { date: '2025-07-01', category: 'Community', title: 'Grant sends 35 children to music and art camp', slug: 'morgan-wallen-foundation-grant-to-send-35-children-to-music-and-art-camp' },
  { date: '2025-06-25', category: 'Music', title: 'Two Houston schools receive instruments as the tour opens', slug: 'morgan-wallen-celebrates-the-start-of-his-im-the-problem-tour-by-donating-musical-instruments-to-two-houston-schools' },
  { date: '2025-05-12', category: 'Community', title: 'Why Morgan gives back in Tennessee', slug: 'why-morgan-wallen-gives-back-in-tennessee-so-many-folks-at-ut-have-embraced-me-and-my-music' },
  { date: '2024-10-29', category: 'Music', title: '$500,000 in instruments through One Instrument at a Time', slug: 'morgan-wallen-foundation-donates-500000-worth-of-musical-instruments-to-schools-through-one-instrument-at-a-time' },
  { date: '2024-10-10', category: 'Relief', title: 'Over 140,000 pounds of food for hurricane relief', slug: 'morgan-wallen-foundation-donates-over-140000-pounds-of-food-to-hurricane-relief-efforts' },
  { date: '2024-09-19', category: 'Sports', title: '$140,000 to renovate Gibbs Ruritan Park', slug: 'gibbs-ruritan-park-to-be-renovated-after-140000-donation-by-morgan-wallen-foundation' },
  { date: '2024-08-05', category: 'Wishes', title: 'A dream come true for a young fan with a heart condition', slug: 'morgan-wallen-makes-a-dream-come-true-for-young-fan-battling-heart-condition' },
  { date: '2024-07-17', category: 'Community', title: 'Coming home to Neyland Stadium, and giving back', slug: 'for-morgan-wallen-performing-at-neyland-stadium-is-the-ultimate-dream-why-hes-coming-home-to-knoxville-and-giving-back' },
  { date: '2024-06-20', category: 'Music', title: 'Help buying new drums for the Powell High band', slug: 'how-the-morgan-wallen-foundation-is-helping-to-buy-drums-for-the-powell-high-band' },
  { date: '2024-06-13', category: 'Sports', title: '$100,000 for baseball fields in Jefferson City, Tennessee', slug: 'morgan-wallen-foundation-donates-100000-for-baseball-field-revitalization-efforts-in-jefferson-city-tennessee' },
  { date: '2024-05-29', category: 'Sports', title: 'A Cincinnati youth team heads to Cooperstown', slug: 'good-vibes-morgan-wallen-is-sending-this-local-baseball-team-to-cooperstown' },
  { date: '2024-05-21', category: 'Wishes', title: "Morgan's mom surprises a young fan at school", slug: 'morgan-wallens-mom-surprises-young-fan-with-cerebral-palsy-at-school-with-meet-greet-tickets-to-charlotte-show' },
  { date: '2024-04-18', category: 'Wishes', title: 'A Make-A-Wish for a girl from Richton, Mississippi', slug: 'richton-girls-make-a-wish-coming-true' },
  { date: '2024-02-07', category: 'Music', title: 'Donation to Music for All in London', slug: 'morgan-wallen-foundation-donates-to-music-for-all-london-uk' },
  { date: '2023-11-14', category: 'Sports', title: 'Donation to the Atlanta Braves RBI program', slug: 'morgan-wallen-foundation-presents-donation-to-atlanta-braves-rbi-program' },
  { date: '2023-09-29', category: 'Music', title: 'Knoxville music teacher surprised with $20,000', slug: 'morgan-wallen-makes-knoxville-music-teachers-day-with-surprise-20000-gift' },
  { date: '2023-08-21', category: 'Sports', title: 'Red Sox Foundation grant for local field repairs', slug: 'morgan-wallen-foundation-presents-grant-to-red-sox-foundation-for-local-field-renovations' },
  { date: '2023-08-19', category: 'Community', title: "A benefit night for Nashville's Covenant School", slug: 'a-night-of-support-for-nashvilles-covenant-school-feat-morgan-wallen-jason-aldean-and-more-livestreaming-tonight' },
  { date: '2023-08-11', category: 'Sports', title: 'With MLB, $1 million pledged to Parkwood Community Club', slug: 'morgan-wallen-foundation-mlb-team-up-to-pledge-1-million-to-transform-parkwood-community-club-in-north-nashville' },
  { date: '2023-07-15', category: 'Community', title: "Morgan and his mom meet Ethan Chapin's family", slug: 'morgan-wallen-and-mom-meet-with-idaho-murder-victims-family-in-full-circle-mama-moment-backstage' },
  { date: '2023-06-23', category: 'Sports', title: "With Cubs Charities, $250,000 for Chicago's Bessemer Park", slug: 'morgan-wallen-foundation-and-cubs-charities-unite-pledging-250k-to-transform-chicagos-bessemer-park-baseball-field' },
  { date: '2023-06-23', image: '2023-06-23b', category: 'Sports', title: '$100,000 to help Chicago youth', slug: 'morgan-wallen-gives-back-donating-100k-to-help-chicago-youth' },
  { date: '2023-03-16', category: 'Music', title: 'What he left behind after the Gibbs High surprise concert', slug: 'what-morgan-wallen-left-behind-after-his-surprise-concert-for-gibbs-high-school-seniors' },
  { date: '2023-03-06', category: 'Music', title: 'A major gift to his high school on a hometown visit', slug: 'morgan-wallen-makes-major-donation-to-his-high-school-during-hometown-visit' },
  { date: '2023-03-03', category: 'Music', title: 'New album, hometown show and a big donation', slug: 'morgan-wallen-celebrates-new-album-with-special-hometown-show-and-big-donation' },
  { date: '2022-11-21', category: 'Relief', title: 'Thanksgiving meals for 2,000 families', slug: 'morgan-wallen-partners-with-greater-good-music-to-donate-thanksgiving-meals-to-2000-families-in-need' },
  { date: '2022-07-27', category: 'Sports', title: 'Humphreys County team gets help reaching the World Series', slug: 'morgan-wallen-helps-send-a-humphreys-county-baseball-team-to-the-world-series' },
  { date: '2021-09-09', category: 'Relief', title: 'Benefit show raises $725,000 for flood relief', slug: 'morgan-wallen-friends-benefit-raises-725000-for-humphreys-county-flood-relief' }
];

// In the order of the foundation's Impact page. Logo files are numbered 01, 02, ... in this order.
const partnerList: [name: string, url: string][] = [
  ["Mr. Holland's Opus Foundation", 'https://mhopus.org/'],
  ['Little League', 'https://www.littleleague.org/'],
  ['American Red Cross', 'https://www.redcross.org/local/tennessee/about-us.html'],
  ['Habitat for Humanity of Greater Nashville', 'https://www.habitat.org/'],
  ['MusiCares', 'https://www.musicares.org/'],
  ['National Museum of African American Music', 'https://www.nmaam.org/'],
  ['Atlanta Braves', 'https://www.mlb.com/braves'],
  ['Second Harvest Food Bank of Middle Tennessee', 'https://www.secondharvestmidtn.org/'],
  ['Nashville Police Christmas Charities', 'https://www.facebook.com/metropolicechristmascharities/'],
  ['Red Sox Foundation', 'https://www.redsoxfoundation.org/'],
  ['Make-A-Wish', 'https://wish.org/'],
  ['Tunnel to Towers Foundation', 'https://t2t.org/'],
  ['The Salvation Army', 'https://www.salvationarmyusa.org/'],
  ['Cubs Charities', 'https://www.mlb.com/cubs/community/cubs-charities'],
  ['Music for All', 'https://www.musicforall.org.uk/'],
  // This group's own website has expired, so it has no link.
  ['Children Are People', ''],
  ['Greater Good Music', 'https://www.greatergoodmusic.org/'],
  ['Mercy Chefs', 'https://mercychefs.com/'],
  ['The Covenant School', 'https://www.facebook.com/thecovenantschool/'],
  ['Notes for Notes', 'https://www.notesfornotes.org/'],
  ['Dream Foundation', 'https://www.dreamfoundation.org/'],
  ['The Smith Family', 'https://www.thesmithfamily.com.au/'],
  ['Second Harvest Food Bank of East Tennessee', 'https://secondharvestetn.org/'],
  ['Dream Factory', 'https://www.dreamfactoryinc.org/'],
  ['Kids Wish Network', 'https://www.kidswishnetwork.org/'],
  ['Nikolas Ritschel Foundation', 'https://nikolasritschelfoundation.org/'],
  ['Chicago Park District', 'https://www.chicagoparkdistrict.com/'],
  ["Ethan's Smile", 'https://www.ethanssmile.org/'],
  ['New Zealand Red Cross', 'https://www.redcross.org.nz/'],
  ['Adrian Burnett Elementary School', 'https://www.knoxschools.org/domain/9'],
  ['Gibbs High School', 'https://www.knoxschools.org/gibbshs'],
  ['Hancock County Schools', 'https://hancockcountyschools.com/'],
  ['Mission of Hope', 'https://missionofhope.org/'],
  ['Second Harvest Food Bank of Northeast Tennessee', 'https://netfoodbank.org/'],
  ['Vardy Community Historical Society', 'https://www.facebook.com/Vardymuseum.org/'],
  ['Powell High School', 'https://www.knoxschools.org/powellhs'],
  ['Jefferson City Little League', 'https://www.jeffersoncitylittleleague.com/'],
  ['Babe Ruth League', 'https://www.baberuthleague.org/'],
  ['But God Ministries', 'https://www.butgodministries.com/'],
  ['Creative Girls Rock', 'https://www.creativegirlsrock.org/'],
  ['Diamond Baseball', 'https://diamondbaseballtn.com/'],
  ['Emerald Youth Foundation', 'https://www.emeraldyouth.org/'],
  ['Feeding Tampa Bay', 'https://feedingtampabay.org/'],
  ['Gibbs Youth Sports', 'https://tshq.bluesombrero.com/Default.aspx?tabid=1515661'],
  ['London Youth Choirs', 'https://www.londonyouthchoirs.com/'],
  ['MANNA FoodBank', 'https://www.mannafoodbank.org/'],
  ['Metro Nashville Public Schools', 'https://www.mnps.org/'],
  ['MuttNation Foundation', 'https://muttnation.com/'],
  ["Samaritan's Purse", 'https://www.samaritanspurse.org/'],
  ['Second Harvest Food Bank of Metrolina', 'https://www.secondharvestmetrolina.org/']
];
export const partners = partnerList.map(([name, url], i) => ({ name, url: url || undefined, logo: foundationImage(`partners/${String(i + 1).padStart(2, '0')}`) }));
