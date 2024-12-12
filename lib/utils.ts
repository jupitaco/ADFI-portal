import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// the fixed header is affecting the a tag when clicked to jumpt to each section
export const handleScroll = (
  e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
  id: string,
) => {
  e.preventDefault();
  const target = document.querySelector(id);
  const headerHeight = 100; // Adjust based on your header's height

  if (target) {
    const elementPosition = target.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
};
