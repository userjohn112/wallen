// 2027 Last Time I Checked Tour. Dates and official purchase links taken from the official
// VIP site (vip.lasttimeicheckedtour.com) in December 2026. This fan site sells nothing.
export const TOUR_SITE = 'https://lasttimeicheckedtour.com';
export const VIP_SITE = 'https://vip.lasttimeicheckedtour.com/';

export type TourShow = {
  date: string; // ISO
  city: string;
  state: string;
  venue: string;
  support: string;
  tickets: string; // official seller page for VIP packages and tickets
  seller: 'Ticketmaster' | 'AXS' | 'SeatGeek';
  travel: string; // official Travel VIP page
};
const ALL = 'Cole Swindell & Stella Lefty';
const travel = (slug: string) => `${VIP_SITE}travel/${slug}.html`;
export const tour2027: TourShow[] = [{
  date: '2027-06-11', city: 'Tampa', state: 'FL', venue: 'Raymond James Stadium', support: `HARDY · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/0D00656914023091', seller: 'Ticketmaster', travel: travel('tampa-2027-06-11')
}, {
  date: '2027-06-12', city: 'Tampa', state: 'FL', venue: 'Raymond James Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/0D00656AD703433C', seller: 'Ticketmaster', travel: travel('tampa-2027-06-12')
}, {
  date: '2027-06-25', city: 'Foxborough', state: 'MA', venue: 'Gillette Stadium', support: `Thomas Rhett · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/0100655FDB331C8E', seller: 'Ticketmaster', travel: travel('foxborough-2027-06-25')
}, {
  date: '2027-06-26', city: 'Foxborough', state: 'MA', venue: 'Gillette Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/0100656A1708D141', seller: 'Ticketmaster', travel: travel('foxborough-2027-06-26')
}, {
  date: '2027-07-16', city: 'Athens', state: 'GA', venue: 'Dooley Field at Sanford Stadium', support: `Thomas Rhett · ${ALL}`,
  tickets: 'https://www.axs.com/events/1694435/morgan-wallen-tickets', seller: 'AXS', travel: travel('athens-2027-07-16')
}, {
  date: '2027-07-17', city: 'Athens', state: 'GA', venue: 'Dooley Field at Sanford Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://www.axs.com/events/1694437/morgan-wallen-tickets', seller: 'AXS', travel: travel('athens-2027-07-17')
}, {
  date: '2027-07-23', city: 'Buffalo', state: 'NY', venue: 'Highmark Stadium', support: `Thomas Rhett · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/0300656989390C6E', seller: 'Ticketmaster', travel: travel('buffalo-2027-07-23')
}, {
  date: '2027-07-24', city: 'Buffalo', state: 'NY', venue: 'Highmark Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/03006569893E0C70', seller: 'Ticketmaster', travel: travel('buffalo-2027-07-24')
}, {
  date: '2027-08-06', city: 'Columbus', state: 'OH', venue: 'Ohio Stadium', support: `Thomas Rhett · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/05006569C16D69D0', seller: 'Ticketmaster', travel: travel('columbus-2027-08-06')
}, {
  date: '2027-08-07', city: 'Columbus', state: 'OH', venue: 'Ohio Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://www.ticketmaster.com/event/0500656A82E72921', seller: 'Ticketmaster', travel: travel('columbus-2027-08-07')
}, {
  date: '2027-08-13', city: 'Arlington', state: 'TX', venue: 'AT&T Stadium', support: `HARDY · ${ALL}`,
  tickets: 'https://seatgeek.com/morgan-wallen-tickets/arlington-texas-at-t-stadium-2027-08-13-5-30-pm/concert/18537611', seller: 'SeatGeek', travel: travel('arlington-2027-08-13')
}, {
  date: '2027-08-14', city: 'Arlington', state: 'TX', venue: 'AT&T Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://seatgeek.com/morgan-wallen-tickets/arlington-texas-at-t-stadium-2027-08-14-5-30-pm/concert/18758293', seller: 'SeatGeek', travel: travel('arlington-2027-08-14')
}, {
  date: '2027-08-27', city: 'Nashville', state: 'TN', venue: 'Nissan Stadium', support: `HARDY · ${ALL}`,
  tickets: 'https://seatgeek.com/morgan-wallen-tickets/nashville-tennessee-nissan-stadium-2027-08-27-5-30-pm/concert/18729276', seller: 'SeatGeek', travel: travel('nashville-2027-08-27')
}, {
  date: '2027-08-28', city: 'Nashville', state: 'TN', venue: 'Nissan Stadium', support: `Brooks & Dunn · ${ALL}`,
  tickets: 'https://seatgeek.com/morgan-wallen-tickets/nashville-tennessee-nissan-stadium-2027-08-28-5-30-pm/concert/18755669', seller: 'SeatGeek', travel: travel('nashville-2027-08-28')
}];

export const formatShowDate = (iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', opts);

// Summaries of the official packages, in our own words. Buy only on the official site.
export const travelPackages = [{
  name: 'Diamond Travel VIP',
  room: '1 king bed',
  perks: ['Two reserved show tickets (sold in pairs)', 'One hotel night for two, check-in on show day', 'VIP tour pack with commemorative laminate & lanyard']
}, {
  name: 'Emerald Travel VIP',
  room: '2 queens or 2 doubles',
  perks: ['Two reserved show tickets (sold in pairs)', 'One hotel night for two, check-in on show day', 'VIP tour pack with commemorative laminate & lanyard']
}];

export const vipPackages = [{
  name: 'Ultimate VIP Experience',
  ticket: 'GA ticket in the VIP section of the Pit',
  perks: ['Guided backstage production tour', 'On-stage group photo', 'Preshow VIP lounge with themed cocktail & snacks', 'Preferred parking & custom merch'],
  top: true
}, {
  name: 'Last Time I Checked VIP',
  ticket: 'Reserved floor or lower-level seat',
  perks: ['Preshow VIP lounge & exhibit', 'Two drink tokens & appetizers', 'VIP entrance & merch fast lane']
}, {
  name: 'Pit (Early-Entry) VIP',
  ticket: 'GA floor ticket in the Pit',
  perks: ['Early entry before standard ticket holders', 'VIP check-in & entrance', 'Exclusive merch']
}, {
  name: 'Gold VIP',
  ticket: 'Reserved seat',
  perks: ['VIP check-in & entrance', 'Merch fast lane', 'Exclusive merch & tour pack']
}, {
  name: 'Silver VIP',
  ticket: 'Reserved seat',
  perks: ['VIP check-in & entrance', 'Exclusive merch', 'VIP tour pack']
}];

export const VIP_FINE_PRINT = 'Per the official VIP site, Morgan Wallen does not take part in any VIP activities. No package includes a meet & greet or a photo with him.';
