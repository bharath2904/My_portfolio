export const cn = (...classes: (string | undefined | false | null)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const scrollToSection = (id: string): void => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const formatDate = (date: string): string => date;

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);
