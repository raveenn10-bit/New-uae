/**
 * Project record from the PETROCON Technical Works LLC company profile.
 * Edit here to add or correct projects; the /projects page and llms.txt update automatically.
 */
export interface ProjectRecord {
  no: number;
  client: string;
  location: string;
  mainClient?: string;
  scope: string;
  category: 'Chilled Water & HVAC' | 'Fabrication & Welding' | 'Manpower Supply' | 'Installation & Commissioning' | 'Maintenance & Civil';
}

export const projects: ProjectRecord[] = [
  { no: 1, client: 'Ghumman Electromechanical LLC', location: 'Fujairah', mainClient: 'Jaleel Cash and Carry', scope: 'Chiller installation & ducting works', category: 'Chilled Water & HVAC' },
  { no: 2, client: 'Ghumman Electromechanical LLC', location: 'Abu Dhabi', mainClient: 'Jaleel Cash and Carry', scope: 'Chiller installation, steel structure fabrication & installation works', category: 'Chilled Water & HVAC' },
  { no: 3, client: 'Ghumman Electromechanical LLC', location: 'Dubai', mainClient: 'Al Barsha', scope: 'Pump room & ETS room installation works', category: 'Installation & Commissioning' },
  { no: 4, client: 'Ascor Engineering', location: 'Abu Dhabi', mainClient: 'Gulf Oil Field', scope: 'Overhead crane 10-ton with foundation, installation & commissioning works', category: 'Installation & Commissioning' },
  { no: 5, client: 'United Company for Engineering Commerce Contracts', location: 'Al Ain', mainClient: 'Arabtech Construction LLC', scope: 'Chilled water piping, pipe fabrication & installation, hydro testing', category: 'Chilled Water & HVAC' },
  { no: 6, client: 'Al Wathba National Insurance Co. P.S.C', location: 'Abu Dhabi', scope: 'Property damage (accident) insurance contract for 3 years', category: 'Maintenance & Civil' },
  { no: 7, client: 'Significant Painting Works & General Contracting', location: 'Abu Dhabi', mainClient: 'Significant Painting Works & General Contracting', scope: 'Technical support for fabrication work', category: 'Fabrication & Welding' },
  { no: 8, client: 'Stecon Electromechanical Contracting LLC', location: 'Abu Dhabi', mainClient: 'Tabreed – Abu Dhabi', scope: 'Al Raha ETS room, chamber to ETS room, heat exchanger installation & piping works, hydro testing & flushing', category: 'Chilled Water & HVAC' },
  { no: 9, client: 'Dee Fabricom LLC', location: 'Hameem Free Zone, Abu Dhabi', mainClient: 'Dee Fabricom LLC', scope: 'Foundation of pipe cutting & bevelling machine, overhead crane installation, crane rail track installation', category: 'Installation & Commissioning' },
  { no: 10, client: 'Al Fouhood Contracting LLC', location: 'Abu Dhabi', mainClient: 'Al Fouhood Contracting LLC', scope: 'Supply of mechanical helpers', category: 'Manpower Supply' },
  { no: 11, client: 'Al Thqalan Gen. & Maint. LLC', location: 'Abu Dhabi', mainClient: 'Al Taiba General Hospital', scope: 'Chilled water piping works, FCU installation piping work', category: 'Chilled Water & HVAC' },
  { no: 12, client: 'Middle East Marketing Service LLC', location: 'Abu Dhabi', mainClient: 'Hilong Petroleum Pipe Company LLC', scope: 'Fabrication of elbow works in Hilong workshop – ICAD', category: 'Fabrication & Welding' },
  { no: 13, client: 'Platinum Steel Fabrication LLC', location: 'Abu Dhabi', mainClient: 'Workshop', scope: 'Valve maintenance & pressure testing works', category: 'Maintenance & Civil' },
  { no: 14, client: 'Fanar Al Khaleej Tr. – Sharjah', location: 'Abu Dhabi', mainClient: 'Lacnor (NFPC)', scope: 'Chilled water piping works', category: 'Chilled Water & HVAC' },
  { no: 15, client: 'Al Madan Al Baraaq Metallic Const. Ind. LLC', location: 'Abu Dhabi', scope: 'Glass fitting internal & external works', category: 'Maintenance & Civil' },
  { no: 16, client: 'Al Wathba National Insurance Company', location: 'Abu Dhabi', mainClient: 'Al Wathba National Insurance Company', scope: 'Shutter door, boundary wall works & railing works for vehicle parking', category: 'Maintenance & Civil' },
  { no: 17, client: 'Burj Al Qudrah Plaster & Tiles Cont.', location: 'Sharjah', mainClient: 'Burj Al Qudrah Plaster & Tiles Cont.', scope: 'Technical support for welding work', category: 'Fabrication & Welding' },
  { no: 18, client: 'Fix Shine General Contracting LLC', location: 'Abu Dhabi', mainClient: 'Megamec Mechanical and Electrical LLC', scope: 'Fabrication & welding works', category: 'Fabrication & Welding' },
  { no: 19, client: 'Stecon Electromechanical Contracting LLC', location: 'Abu Dhabi', mainClient: 'Arabian Construction Co.', scope: 'Fabrication, welding & painting works', category: 'Fabrication & Welding' },
  { no: 20, client: 'Aspire Mechanical Contracting', location: 'Abu Dhabi', mainClient: 'Aspire Mechanical Contracting', scope: 'Skilled manpower supply of 6G arc welders', category: 'Manpower Supply' },
  { no: 21, client: 'Sea Rose Electromechanical Contracting L.L.C', location: 'Dubai', scope: 'Pipe fabrication in works shop – Jebel Ali', category: 'Fabrication & Welding' },
  { no: 22, client: 'Sea Rose Electromechanical Contracting L.L.C', location: 'Abu Dhabi', mainClient: 'CB&I – ICAD Abu Dhabi', scope: 'Pipe fabrication in works shop', category: 'Fabrication & Welding' },
  { no: 23, client: 'Fix Shine General Contracting LLC', location: 'Sharjah', mainClient: 'El Sewedy Electric', scope: 'Pipe erection and welding work on El Sewedy power plant SAE', category: 'Fabrication & Welding' },
  { no: 24, client: 'Chenoth General Contracting LLC', location: 'Drydocks, Dubai', mainClient: 'Chenoth General Contracting LLC', scope: 'Manpower supply of pipe fabricators, multi welders & riggers', category: 'Manpower Supply' },
  { no: 25, client: 'Fix Shine General Contracting LLC', location: 'Abu Dhabi', mainClient: 'Petrofac', scope: 'Pipe erection and welding work on EP Qusahwira Field Development Phase II', category: 'Fabrication & Welding' },
  { no: 26, client: 'Fix Shine Technical Services SP LLC', location: 'Abu Dhabi', mainClient: 'Fix Shine Technical Services SP LLC', scope: 'Fabrication and testing of chilled water system, ducting work for main villa and ancillary building', category: 'Chilled Water & HVAC' },
  { no: 27, client: 'Fix Shine Technical Services SP LLC', location: 'Abu Dhabi', mainClient: 'Fix Shine Technical Services SP LLC', scope: 'SS painting and graveling work in ICAD II', category: 'Maintenance & Civil' },
  { no: 28, client: 'York General Contracting LLC', location: 'Mussafah, Abu Dhabi', mainClient: 'York General Contracting LLC', scope: 'Manpower supply of pipe fabricators, multi welders & riggers', category: 'Manpower Supply' },
  { no: 29, client: 'Fix Shine General Contracting LLC', location: 'Abu Dhabi', mainClient: 'Denholam Yam Contracting Company LLC', scope: 'Manpower supply of pipe fabricators, multi welders, pipe fitters, riggers & helpers', category: 'Manpower Supply' },
];

export const projectCategories = [
  'Chilled Water & HVAC',
  'Fabrication & Welding',
  'Manpower Supply',
  'Installation & Commissioning',
  'Maintenance & Civil',
] as const;
