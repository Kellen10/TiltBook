// Open Library Covers API
// https://openlibrary.org/dev/docs/api/covers
//
// Covers are addressed as:
//   https://covers.openlibrary.org/b/$key/$value-$size.jpg
//
// $key   ➝ id (Open Library cover id), olid, isbn, oclc, lccn
// $size  ➝ S (~ 45px wide), M (~ 180px wide), L (~ 500px tall)
//
// Lookups by `id` and `olid` are not rate limited. The other keys are capped at
// 100 requests per IP every 5 minutes, so prefer a cover id when you know it.

export const COVERS_HOST = 'https://covers.openlibrary.org';

export type CoverKey = 'id' | 'olid' | 'isbn' | 'oclc' | 'lccn';
export type CoverSize = 'S' | 'M' | 'L';

export function getCoverURL(key: CoverKey, value: string | number, size: CoverSize = 'L'): string {
  return `${COVERS_HOST}/b/${key}/${value}-${size}.jpg`;
}

// The Singularity Is Near — Ray Kurzweil (Viking, 2005)
// Work:    https://openlibrary.org/works/OL1958850W
// Edition: https://openlibrary.org/books/OL7641290M
// Cover id 400518 resolves to a 330 × 500 JPEG at size L.
export const SINGULARITY_IS_NEAR = {
  title: 'The Singularity Is Near',
  subtitle: 'When Humans Transcend Biology',
  author: 'Ray Kurzweil',
  year: 2005,
  coverId: 400518,
  olid: 'OL7641290M',
  isbn: '0670033847',
  workURL: 'https://openlibrary.org/works/OL1958850W',
};
