import PageShell from "@/components/layout/PageShell";
import { ActionLink, Badge, Panel } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import TerminalTabs from "@/components/home/TerminalTabs";
import ScrambleText from "@/components/home/ScrambleText";
import ScrollHint from "@/components/home/ScrollHint";
import { createClient } from "../../utils/supabase/server";
import { getAuthData } from "../../utils/auth/getAuthData";
import { getLiveCtfEvent } from "../../utils/events/ctf";
import { getVisibleEvents } from "../../utils/events/visible";
import { DEFAULT_TIME_ZONE, formatDateTime } from "../../utils/events/format";

export const revalidate = 60;

const discordServerId = process.env.NEXT_PUBLIC_DISCORD_SERVER_ID;
const discordInvite = process.env.NEXT_PUBLIC_DISCORD_INVITE;

const VALUES = ["Security", "Networking", "AI", "Forensics", "RE"];

export default async function Home() {
  const supabase = await createClient();

  const now = new Date().toISOString();
  const [
    { user, profile },
    { data: liveCtfEvent },
    { data: events, error: eventsError },
  ] = await Promise.all([
    getAuthData(),
    getLiveCtfEvent(supabase, now),
    getVisibleEvents(supabase, now),
  ]);

  const featuredEvent = eventsError ? null : (events?.[0] ?? null);
  const nowMs = Date.parse(now);
  const isLive =
    Boolean(featuredEvent?.ends_at) &&
    Date.parse(featuredEvent.starts_at) <= nowMs &&
    nowMs <= Date.parse(featuredEvent.ends_at);
  const ctfHref =
    liveCtfEvent && liveCtfEvent.id === featuredEvent?.id
      ? `/ctf/${liveCtfEvent.ctf_competition_id}`
      : "/ctf";

  const displayName = profile?.username || "hacker";
  const terminalTabs = [
    ...(discordInvite
      ? [
          {
            id: "join",
            label: "Join",
            note: "Discord",
            command: `open ${discordInvite.replace(/^https?:\/\//, "")}`,
            copy: discordInvite,
          },
        ]
      : []),
    {
      id: "meet",
      label: "Meet",
      note: "Fridays · 6:00–7:30 PM",
      command: "cd PFT-1225 && ./meeting --friday 18:00",
      copy: "PFT 1225, Fridays 6:00–7:30 PM",
    },
    {
      id: "hack",
      label: "Hack",
      note: "Live CTFs",
      command: "open cyberclublsu.com/ctf",
      copy: "https://cyberclublsu.com/ctf",
    },
  ];

  return (
    <PageShell user={user} profile={profile} currentPath="/">
      <section className="lab-hero">
        <div className="lab-hero-copy">
          <p
            className="lab-eyebrow lab-eyebrow--workshop"
            data-intro-layer="headline"
          >
            LSU&apos;s cybersecurity club since 2017
          </p>
          <h1 data-intro-layer="headline" data-intro-step="1">
            Stay curious.
            <br />
            <em>
              <ScrambleText text="Stay secure" />
            </em>
            .
            <span className="lab-caret" aria-hidden="true" />
          </h1>
          <p className="lab-hero-sub" data-intro-layer="shell">
            We run hands-on workshops, compete in CTFs, and connect students
            with industry professionals.{" "}
            <strong>Every skill level, every major.</strong>
          </p>
          <p
            className="lab-greeting"
            data-intro-layer="shell"
            data-intro-step="1"
          >
            Hello {displayName}! <span aria-hidden="true">~/welcome.sh</span>
          </p>
          <div data-intro-layer="shell" data-intro-step="2">
            <TerminalTabs tabs={terminalTabs} />
          </div>
          <div className="lab-actions" data-intro-layer="values">
            {discordInvite ? (
              <>
                <ActionLink
                  href={discordInvite}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join Discord <span aria-hidden="true">↗</span>
                </ActionLink>
                <ActionLink href="/ctf" variant="secondary">
                  View CTFs
                </ActionLink>
              </>
            ) : (
              <ActionLink href="/ctf">View CTFs</ActionLink>
            )}
          </div>
          <div
            className="lab-tracks"
            data-intro-layer="values"
            data-intro-step="1"
          >
            <span className="lab-eyebrow">Our Values</span>
            <ul>
              {VALUES.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ScrollHint targetId="meetings" />
      <dl
        className="lab-meeting-strip"
        id="meetings"
        data-intro-layer="footer"
        data-intro-step="1"
      >
        <div>
          <dt className="lab-eyebrow lab-eyebrow--meeting">Weekly meetings</dt>
          <dd>Fridays / 6:00–7:30 PM</dd>
        </div>
        <div>
          <dt className="lab-eyebrow">Find us</dt>
          <dd>PFT 1225</dd>
        </div>
        <div>
          <dt className="lab-eyebrow">Get in touch</dt>
          <dd>
            <a href="mailto:securitysocietylsu@protonmail.com">
              securitysocietylsu@protonmail.com
            </a>
          </dd>
        </div>
      </dl>
      {featuredEvent && (
        <Reveal delay={0.1}>
          <Panel
            as="aside"
            aria-label="Featured event"
            className={isLive ? "lab-featured lab-live" : "lab-featured"}
          >
            <div>
              <Badge tone={isLive ? "active" : "gold"}>
                {isLive ? "Happening now" : "Next event"}
              </Badge>
              <h2>{featuredEvent.title}</h2>
              {isLive ? (
                featuredEvent.location && (
                  <p className="lab-muted">{featuredEvent.location}</p>
                )
              ) : (
                <>
                  <p className="lab-muted">
                    {formatDateTime(
                      featuredEvent.starts_at,
                      featuredEvent.timezone || DEFAULT_TIME_ZONE,
                    )}
                  </p>
                  {featuredEvent.location && (
                    <p className="lab-muted">{featuredEvent.location}</p>
                  )}
                </>
              )}
            </div>
            {isLive ? (
              <ActionLink href={ctfHref}>
                Open CTF <span aria-hidden="true">↗</span>
              </ActionLink>
            ) : (
              <ActionLink href="/events" variant="secondary">
                All events <span aria-hidden="true">→</span>
              </ActionLink>
            )}
          </Panel>
        </Reveal>
      )}
      {discordServerId && (
        <Panel aria-labelledby="discord-heading" className="lab-discord">
          <h2 id="discord-heading">Join our Discord</h2>
          <iframe
            title="Discord server preview"
            src={`https://discord.com/widget?id=${discordServerId}&theme=dark`}
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
            loading="lazy"
          />
        </Panel>
      )}
    </PageShell>
  );
}
