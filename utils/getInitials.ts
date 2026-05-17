export function getInitials(name: string): string {
  // Extrait toutes les lettres majuscules du nom
  return name.match(/[A-Z]/g)?.join('') || '';
}