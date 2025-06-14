export interface BookService {
  title: string;
  slug: string;
  description: string;
  price: string;
  duration: string;
  bgColor: string;
  accentColor?: string;
  icon?: React.ReactNode;
}
