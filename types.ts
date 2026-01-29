
export interface Project {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  link?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceCluster {
  id: number;
  title: string;
  icon: string;
  items: ServiceItem[];
}

export interface Package {
  id: number;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}
