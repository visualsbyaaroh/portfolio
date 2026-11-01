export const siteConfig = {
  name: 'Aaroh Jha',
  title: 'Aaroh Jha — Independent Graphic Designer',
  description:
    'Independent graphic designer in Delhi working across image-making, typography, posters and visual storytelling.',
  location: 'Delhi, India',
  availability: 'Available for selected commissions and collaborations',
  contactEmail: 'visualsbyaaroh@gmail.com',
  instagramHandle: '@44roh_',
  instagramUrl: 'https://www.instagram.com/44roh_/',
  archiveUrl: 'https://visualsbyaaroh.github.io/paradise-terminal/',
  siteUrl: '',
  areas:
    'Poster & key art · Image-making · Typography · Editorial design · Creative campaigns',
} as const;

export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${base}${cleanPath}` : base;
}
