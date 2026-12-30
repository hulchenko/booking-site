interface Service {
  title: string;
  description: string;
}

export interface ServiceGroup extends Service {
  services: Service[];
  link: { href: string; label: string };
}
