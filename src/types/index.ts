export interface Leader {
  id: string;
  name: string;
  position: string;
  tenure: string;
  party: string;
  photo: string;
  bio: string;
  achievements: string[];
  era: string;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  category: 'Political' | 'Economic' | 'Social' | 'Cultural';
  relatedLeaders: string[];
  media?: string;
}

export interface Project {
  id: string;
  name: string;
  status: 'Completed' | 'Ongoing' | 'Planned';
  category: string;
  administration: string;
  description: string;
  image: string;
  startDate: string;
  completionDate?: string;
}

export interface Document {
  id: string;
  title: string;
  type: 'PDF' | 'Report' | 'Speech' | 'Publication';
  category: string;
  date: string;
  size: string;
  url: string;
}

export interface ArchiveMedia {
  id: string;
  title: string;
  type: 'Photograph' | 'Video' | 'Audio';
  url: string;
  date: string;
  description: string;
}

export interface Stat {
  label: string;
  value: string | number;
  icon: string;
}
