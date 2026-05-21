const modules = import.meta.glob(
  './assets/sprites/*.{png,svg,webp,jpg,jpeg,gif,avif}',
  { eager: true, query: '?url', import: 'default' },
);

export async function loadSprites() {
  const pairs = await Promise.all(
    Object.entries(modules).map(async ([path, url]) => {
      const file = path.split('/').pop();
      const name = file.replace(/\.[^.]+$/, '');
      const img = new Image();
      img.src = url;
      try {
        await img.decode();
      } catch (err) {
        console.warn(`[sprites] failed to decode ${file}:`, err);
        return null;
      }
      return [name, img];
    }),
  );
  return new Map(pairs.filter(Boolean));
}
