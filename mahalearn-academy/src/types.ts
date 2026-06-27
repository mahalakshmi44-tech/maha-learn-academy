export interface Course {
  id: string;
  title: string;
  category: 'Development' | 'Design' | 'Data Science' | 'Enterprise';
  description: string;
  price: number;
  image: string;
  rating: number;
  studentsCount: number;
  duration: string;
  lessonsCount: number;
  skills: string[];
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  experience: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  role: string;
  content: string;
  rating: number;
  category: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface CampusPhoto {
  id: string;
  image: string;
  alt: string;
  caption: string;
}
