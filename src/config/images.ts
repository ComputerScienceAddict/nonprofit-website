/**
 * Image URLs for the site. Uses Unsplash for placeholders; replace with your own when ready.
 */

const unsplash = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80`;

export const images = {
  hero: unsplash("1503676260728-fc7a8016aef8", 1920, 1080),
  mission: unsplash("1488521787991-ed7bbaae773c", 1200, 800),
  programs: unsplash("1588072432836-e10032774350", 1200, 800),
  story: unsplash("1573496359142-b8d87734a5a2", 800, 1000),
  donate: unsplash("1532629345422-7515f3d16bb6", 1200, 600),
  contact: unsplash("1521791055396-9c0cfdc149a5", 800, 600),
  homeMission: unsplash("1523240795612-9a054b0db644", 600, 400),
  homePrograms: unsplash("1588072432836-e10032774350", 600, 400),
  homeStory: unsplash("1573496359142-b8d87734a5a2", 600, 400),
} as const;
