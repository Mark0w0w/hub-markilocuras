/** Canales oficiales de MARKILOCURAS. */
const SOCIALS = [
  { name: "TikTok", href: "https://www.tiktok.com/@markilocurasfc" },
  { name: "YouTube", href: "https://www.youtube.com/@markilocurasfc" },
  { name: "Instagram", href: "https://www.instagram.com/markilocurasfc" },
];

export function SocialLinks() {
  return (
    <div className="flex items-center gap-5 text-sm font-semibold">
      {SOCIALS.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
          {s.name}
        </a>
      ))}
    </div>
  );
}
