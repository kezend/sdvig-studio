import type { ReactNode } from "react";
import type { Author } from "@/lib/studio";
import s from "./AuthorBanner.module.css";

// Author colours can be any saved RGB value, including very light custom colours.
function foreground(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i+2), 16) / 255;
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  });
  return (.2126 * r + .7152 * g + .0722 * b) > .179 ? "#000" : "#fff";
}

export default function AuthorBanner({profile, preview, children}: {
  profile: Author;
  preview?: boolean;
  children?: ReactNode;
}) {
  const Title = preview ? "h2" : "h1";
  return <section className={s.banner} aria-label={preview ? "Предпросмотр профиля" : "Об авторе"}
    style={{backgroundColor: profile.color, color: foreground(profile.color)}}>
    <div className={s.body}>
      <div>
        <Title>{profile.name.trim() || "Имя автора"}</Title>
        <p>@{profile.handle || "author"}</p>
      </div>
      <div>
        {profile.bio && <p>{profile.bio}</p>}
        {children}
      </div>
    </div>
  </section>;
}
