/**
 * Utility function to generate consistent image URLs for Digimon
 */

/**
 * Generates a complete image URL for a Digimon
 * @param digimonName - The name of the Digimon
 * @returns The complete URL to the Digimon's image
 */
export function generateImageUrl(digimonName: string): string {
  const baseUrl = process.env.URL_APP || 'http://localhost';
  const port = process.env.PORT || '3000';

  // URL_APP já pode incluir a porta em alguns ambientes (ex: http://localhost:3000)
  // Verificar se já tem porta
  const hasPort = baseUrl.includes(':3000') || baseUrl.includes(`:${port}`);

  const fullBaseUrl = hasPort ? baseUrl : `${baseUrl}:${port}`;

  return `${fullBaseUrl}/images/${digimonName}.jpg`;
}

/**
 * Sanitizes a Digimon name for use in URLs
 * Removes special characters and replaces spaces
 * @param name - The Digimon name
 * @returns Sanitized name safe for URLs
 */
export function sanitizeDigimonName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^\w-]/g, '');
}
