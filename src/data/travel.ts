import { tour2027, TourShow } from './tour';
import marriottExterior from '../assets/hotels/marriott-tampa-westshore-exterior.jpg';
import marriottKing from '../assets/hotels/marriott-tampa-westshore-king.jpg';
import marriottQueens from '../assets/hotels/marriott-tampa-westshore-queens.jpg';

// Hotel and room options listed on the official Travel VIP pages in December 2026. They can change,
// so every page links to the official listing. This fan site takes no bookings.
export type Hotel = {
  name: string;
  king: string; // Diamond package room
  double?: string; // Emerald package room, when offered
  photos?: { src: string; alt: string }[]; // The hotel's own photos. City photos are shown when missing.
};
export const hotelsByCity: Record<string, Hotel[]> = {
  tampa: [
    {
      name: 'Marriott Tampa Westshore',
      king: 'Standard room, 1 king bed',
      double: 'Standard room, 2 queen beds',
      photos: [
        { src: marriottExterior, alt: 'Marriott Tampa Westshore, outside view' },
        { src: marriottKing, alt: 'Marriott Tampa Westshore, king room' },
        { src: marriottQueens, alt: 'Marriott Tampa Westshore, room with two beds' }
      ]
    },
    { name: 'Hilton Tampa Airport Westshore', king: '1 king bed', double: '2 double beds' },
    { name: 'The Westin Tampa Bay', king: '1 king bed, partial or full water view', double: '2 queen beds, partial or full water view' },
    { name: 'The Westshore Grand, Tampa, a Tribute Portfolio Hotel', king: 'Traditional room, 1 king bed', double: 'Traditional room, 2 double beds' }
  ],
  foxborough: [
    { name: 'Comfort Inn Foxboro - Mansfield', king: '1 king bed', double: '2 double beds' },
    { name: 'Homewood Suites by Hilton Boston/Canton', king: '1-bedroom suite, 1 king bed', double: '1-bedroom suite, 2 queen beds' },
    { name: 'enVision Hotel & Conference Center Mansfield-Foxboro', king: 'Boutique room, 1 king bed', double: 'Boutique room, 2 queen beds' },
    { name: 'Hampton Inn & Suites Foxborough', king: '1 king bed, mini fridge', double: '2 queen beds' },
    { name: 'Courtyard by Marriott Boston Dedham/Westwood', king: '1 king bed, sofa bed', double: '2 queen beds' },
    { name: 'Hampton Inn Boston-Norwood', king: '1 king bed', double: '2 queen beds' }
  ],
  athens: [
    { name: 'Candlewood Suites Athens by IHG', king: 'Studio suite, 1 king bed', double: 'Studio suite, 2 queen beds' },
    { name: 'Hampton Inn Athens', king: '1 king bed', double: '2 queen beds' },
    { name: 'Rivet House', king: 'Standard room, 1 king bed', double: 'Standard room, 2 queen beds' }
  ],
  buffalo: [
    { name: 'M Hotel', king: 'Classic king room', double: 'Classic double room' },
    { name: 'Courtyard by Marriott Buffalo Downtown/Canalside', king: 'Standard king room', double: 'Standard queen room' },
    { name: 'Residence Inn by Marriott Buffalo Downtown', king: 'Studio, 1 king bed, sofa bed', double: '1-bedroom suite, 2 queen beds, sofa bed' },
    { name: 'Hampton Inn & Suites Buffalo Downtown', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hilton Garden Inn Buffalo Airport', king: '1 king bed', double: '2 queen beds' },
    { name: 'Courtyard by Marriott Buffalo Airport', king: '1 king bed, sofa bed', double: '2 queen beds' },
    { name: 'Country Inn & Suites by Radisson, Buffalo South I-90', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hampton Inn Buffalo-South/I-90', king: '1 king bed', double: '2 queen beds' }
  ],
  columbus: [
    { name: 'SpringHill Suites by Marriott Columbus OSU', king: 'Suite, 1 king bed, trundle sofa', double: 'Suite, 2 queen beds, trundle sofa' },
    { name: 'Hyatt House Columbus OSU / Short North', king: 'Den room, 1 king bed', double: 'Den room, 2 queen beds' },
    { name: 'Hilton Columbus Downtown', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hyatt Place Columbus/OSU', king: '1 king bed, sofa bed' },
    { name: 'Marriott Columbus OSU', king: '1 king bed', double: '2 queen beds' }
  ],
  arlington: [
    { name: 'Four Points by Sheraton Dallas Arlington Entertainment District', king: 'Suite, 1 king bed', double: '2 queen beds' },
    { name: 'Doubletree by Hilton Hotel Arlington DFW South', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hilton Garden Inn Dallas/Arlington', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hyatt Place Dallas/Arlington', king: '1 king bed', double: '2 double beds' }
  ],
  nashville: [
    { name: 'Hyatt Place Nashville Downtown', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hilton Garden Inn Nashville Downtown/Convention Center', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hotel Indigo Nashville - the Countrypolitan by IHG', king: '1 king bed', double: '2 queen beds' },
    { name: 'Hotel Fraye Nashville, Curio Collection by Hilton', king: '1 king bed', double: '2 queen beds' },
    { name: 'Holiday Inn Nashville Downtown - by Nissan Stadium', king: 'Standard room, 1 king bed', double: 'Standard room, 2 queen beds' }
  ]
};

export const cityKey = (show: TourShow) => show.city.toLowerCase();
export const showSlug = (show: TourShow) => `${cityKey(show)}-${show.date}`;
export const travelPath = (show: TourShow) => `/travel/${showSlug(show)}`;
export const showBySlug = (slug?: string) => tour2027.find(s => showSlug(s) === slug);
// One entry per city, holding both nights.
export const tourCities = Array.from(new Set(tour2027.map(cityKey))).map(key => ({
  key,
  shows: tour2027.filter(s => cityKey(s) === key)
}));
