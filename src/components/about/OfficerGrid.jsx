"use client";
import Image from "next/image";
import { useState } from "react";
import { useStorageImage } from "@/hooks/useStorageImage";
import Reveal from "@/components/ui/Reveal";
const OFFICER_BUCKET = process.env.NEXT_PUBLIC_OFFICER_BUCKET || "officers";
function OfficerCard({ officer, index }) {
  const { url, loading } = useStorageImage({
    bucket: OFFICER_BUCKET,
    path: officer.photoPath,
    // The officers bucket is public; skip signing to avoid 400s for visitors.
    signed: false,
  });
  const [failedUrl, setFailedUrl] = useState(null);
  const initials = officer.name
    .split(" ")
    .map((p) => p.match(/\p{L}/u)?.[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const showImage = url && url !== failedUrl;
  return (
    <Reveal interactive delay={(index % 4) * 0.06}>
      <article className="lab-panel lab-officer">
        <div className="lab-portrait">
          {showImage ? (
            <Image
              src={url}
              alt={`${officer.name} headshot`}
              fill
              sizes="(min-width: 1280px) 300px, (min-width: 1000px) 33vw, (min-width: 460px) 50vw, 100vw"
              className="object-cover"
              unoptimized
              onError={() => setFailedUrl(url)}
            />
          ) : (
            <>
              <div className="lab-initials" aria-hidden="true">
                {initials}
              </div>
              <span className="lab-photo-fallback">
                {loading ? "Loading portrait…" : "Photo coming soon"}
              </span>
            </>
          )}
        </div>
        <div className="lab-officer-info">
          <h3>
            {officer.link ? (
              // Stretched link: its ::before covers the whole card, so the
              // card is one click target while only the name is announced.
              <a
                href={officer.link}
                className="lab-officer-link"
                target="_blank"
                rel="noreferrer"
              >
                {officer.name}
                <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                <span className="lab-officer-link-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            ) : (
              officer.name
            )}
          </h3>
          <p className="lab-officer-role">{officer.role}</p>
          {officer.description && (
            <p className="lab-officer-bio">{officer.description}</p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
export default function OfficerGrid({ officers }) {
  return (
    <div className="lab-officers">
      {officers.map((officer, index) => (
        <OfficerCard key={officer.name} officer={officer} index={index} />
      ))}
    </div>
  );
}
