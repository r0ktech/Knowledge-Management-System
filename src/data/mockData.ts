import type { Leader, HistoricalEvent, Project, Document, ArchiveMedia } from '../types';

export const leaders: Leader[] = [
  {
    id: '1',
    name: 'Dr. Alistair Vance',
    position: 'First Governor of Veridian',
    tenure: '1960 - 1968',
    party: 'Progressive Unity Party',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&h=500&auto=format&fit=crop',
    bio: 'A visionary leader who oversaw the transition from colonial administration to independent statehood. Known for establishing the first state university and the Veridian Industrial Zone.',
    achievements: ['Veridian Independence Act 1960', 'Education Reform Bill', 'Industrial Zone Development'],
    era: 'Independence Era',
  },
  {
    id: '2',
    name: 'Hon. Margaret Sterling',
    position: 'Chief Justice',
    tenure: '1975 - 1985',
    party: 'Non-partisan',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=500&auto=format&fit=crop',
    bio: 'The first female Chief Justice of the state, pioneer in judicial reforms and human rights advocacy.',
    achievements: ['Judicial Modernization Program', 'Legal Aid Foundation Establishment'],
    era: 'Reform Era',
  },
  {
    id: '3',
    name: 'Gen. Silas Thorne',
    position: 'Military Administrator',
    tenure: '1985 - 1992',
    party: 'Military Council',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=500&auto=format&fit=crop',
    bio: 'Oversaw the state during a period of infrastructure expansion and regional reorganization.',
    achievements: ['State Highway Network', 'Regional Capital Infrastructure'],
    era: 'Transition Era',
  },
];

export const events: HistoricalEvent[] = [
  {
    id: '1',
    title: 'The Great Convergence',
    date: 'July 14, 1960',
    description: 'The unification of regional leaders to form the Veridian State Assembly.',
    category: 'Political',
    relatedLeaders: ['1'],
  },
  {
    id: '2',
    title: 'Discovery of Veridite Minerals',
    date: 'May 2, 1972',
    description: 'The discovery of rich mineral deposits that transformed the state economy.',
    category: 'Economic',
    relatedLeaders: [],
  },
];

export const projects: Project[] = [
  {
    id: '1',
    name: 'Veridian Coastal Expressway',
    status: 'Completed',
    category: 'Infrastructure',
    administration: 'Thorne Administration',
    description: 'A 250km highway connecting the coastal regions to the capital.',
    image: 'https://images.unsplash.com/photo-1545143333-636a661f184e?q=80&w=800&auto=format&fit=crop',
    startDate: '1988',
    completionDate: '1992',
  },
];

export const documents: Document[] = [
  {
    id: '1',
    title: 'Independence Day Proclamation',
    type: 'PDF',
    category: 'Legal',
    date: '1960-07-14',
    size: '2.4 MB',
    url: '#',
  },
  {
    id: '2',
    title: 'Annual Economic Report 1975',
    type: 'Report',
    category: 'Finance',
    date: '1975-12-31',
    size: '5.1 MB',
    url: '#',
  },
];

export const mediaItems: ArchiveMedia[] = [
  {
    id: '1',
    title: 'Independence Ceremony 1960',
    type: 'Photograph',
    url: 'https://images.unsplash.com/photo-1540317580114-ed684c15ffcc?q=80&w=800&auto=format&fit=crop',
    date: '1960-07-14',
    description: 'Governor Alistair Vance giving the inaugural speech.',
  },
];
