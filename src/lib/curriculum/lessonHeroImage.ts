/**
 * One royalty-free Unsplash hero image per lesson (deterministic rotation).
 * Images are generic education / collaboration / technology scenes suitable for schools.
 */
const UNSPLASH_HERO_IMAGES: readonly string[] = [
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1522202178668-e1251ef7fe6e?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1588072432833-8914e1f64d69?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0773ea?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18dd?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1517245384520-804b21ced519?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1280&q=80",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1280&q=80",
];

export function heroImageUrlForLesson(year: number, lessonNumber: number, slug: string): string {
  const idx = (year * 37 + lessonNumber * 19 + slug.length * 3) % UNSPLASH_HERO_IMAGES.length;
  return UNSPLASH_HERO_IMAGES[idx]!;
}

export function heroImageAltForLesson(title: string): string {
  return `Photograph for this lesson’s theme: ${title} (classroom / technology / collaboration).`;
}
