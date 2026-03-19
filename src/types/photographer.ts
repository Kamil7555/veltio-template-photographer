export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Album {
  slug: string;
  title: string;
  description?: string;
  cover: Photo;
  photos: Photo[];
}

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  event?: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  website?: string;
  email: string;
  phone?: string;
}

export interface PhotographerData {
  name: string;
  tagline: string;
  siteUrl: string;

  heroImage: Photo;

  about: {
    image: Photo;
    bio: string;
    experience?: string;
    eventsCount?: string;
  };

  albums: Album[];
  selectedWorks: Photo[];
  testimonials: Testimonial[];
  contact: SocialLinks;

  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
