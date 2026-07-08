export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  features: string[];
  popular?: boolean;
  icon: string; // Icon name from lucide-react
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  demoUrl?: string;
  tags: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  service: string;
  details: string;
}
