import PageShell from "@/components/layout/PageShell";
import { ActionLink, PageHeading } from "@/components/ui/primitives";
import Reveal from "@/components/ui/Reveal";
import OfficerGrid from "@/components/about/OfficerGrid";
import { getAuthData } from "../../../utils/auth/getAuthData";

const officers = [
  {
    name: "Peyton 'Tai' Tran",
    role: "God Emperor (President)",
    team: "Officer",
    photoPath: "tai.png",
    description:
      "Responsible for role and task delegation as well as overall management of club. Any uncertainty, ask me",
    link: "https://www.linkedin.com/in/peyton-tran",
  },
  {
    name: "Adam Zumwalt",
    role: "Vice President",
    team: "Officer",
    photoPath: "zed.png",
    description:
      "Responsible for communication between LSU, board, and members. This includes maintenance of newsletter and calendar. True president.",
    link: "https://www.linkedin.com/in/adam-zumwalt",
  },
  {
    name: "Bennett Marceaux",
    role: "Invincible Under the Sun (Senior Advisor)",
    team: "Officer",
    photoPath: "bennett.jpg",
    description:
      "Responsible for communication between LSU, board, and members. This includes maintenance of newsletter and calendar. True president.",
    link: "https://www.linkedin.com/in/bmarceaux",
  },
  {
    name: "Carter Hendricks",
    role: "Digital Infrastructure Lead and The Grand Regent of Destruction and Order",
    team: "Officer",
    photoPath: "cartergood.png",
    description:
      "Responsible for maintaining the club's website and ensuring that all information is up to date. Also assists with any technical issues that may arise. ",
    link: "https://www.linkedin.com/in/carter-dell-hendricks",
  },
  {
    name: "Simeon Orji",
    role: "Secretary",
    team: "Officer",
    photoPath: "CJ.png",
    description:
      "Responsible for assisting other members of the SSL board when they have tasks that require extra hands. I'm open to helping with any and all aspects of the club.",
    link: "https://www.linkedin.com/in/simeon-or",
  },
  {
    name: "Benito Mendoza",
    role: "Treasurer",
    team: "Officer",
    photoPath: "benito.png",
    description: "Responsible for SSL funds and fundraising",
    link: "https://www.linkedin.com/in/benito-mendoza",
  },
  {
    name: "Taylor Graham",
    role: "Outreach Chair",
    team: "Officer",
    photoPath: "taylor.jpg",
    description:
      "Works heavily with other officers to ensure all the communications being done are benefiting some part of the club. Outside parties can include companies for talks/sponsorships, potential speakers, and more.",
    link: "https://www.linkedin.com/in/taylor-alex-graham",
  },
  {
    name: "Alyvia Whitney",
    role: "Social Media Chair",
    team: "Officer",
    photoPath: "liv.png",
    description:
      "Responsible for managing the club's social media accounts and creating engaging content.",
    link: "https://www.linkedin.com/in/alyvia-whitney-72a8a5380",
  },
  {
    name: "Cole Cadarette",
    role: "Ambassador on Hiatus",
    team: "Ambassadors",
    photoPath: "cole.jpg",
    description:
      "Ambassador for the club, responsible for representing the club at events and promoting the club to potential members.",
    link: "https://www.linkedin.com/in/cole-cadarette-195957429",
  },
  {
    name: "Hunter Scarborough",
    role: "Ambassador",
    team: "Ambassadors",
    photoPath: "hunter.jpg",
    description:
      "Ambassador for the club, responsible for representing the club at events and promoting the club to potential members.",
    link: "https://www.linkedin.com/in/hunter-scarborough-0a157b402",
  },
  {
    name: "brianna McCleary",
    role: "Ambassador",
    team: "Ambassadors",
    photoPath: "brianna.jpg",
    description:
      "Ambassador for the club, responsible for representing the club at events and promoting the club to potential members.",
    link: "https://www.linkedin.com/in/brianna-mccleary-a0b0a72b1",
  },
  // {
  //   name: "Ronald Gibson, III",
  //   role: "Senior Advisor",
  //   team: "just a guy",
  //   photoPath: "ronald.png",
  //   description:
  //     "Secret leader of LSU's secret Cybersecurity cult and facilitator of communications between SSL and outside parties.",
  // },
];

const TEAM_LABELS = { Officer: "Officers" };

export default async function AboutPage() {
  const { user, profile } = await getAuthData();
  const teams = [...new Set(officers.map((officer) => officer.team))].map(
    (team) => ({
      team,
      label: TEAM_LABELS[team] ?? team,
      members: officers.filter((officer) => officer.team === team),
    }),
  );

  return (
    <PageShell user={user} profile={profile} currentPath="/about">
      <Reveal className="lab-about-hero">
        <PageHeading title="Meet our officers">
          <ActionLink
            href="mailto:securitysocietylsu@protonmail.com"
            variant="secondary"
          >
            Contact us ↗
          </ActionLink>
        </PageHeading>
      </Reveal>
      {teams.map(({ team, label, members }) => {
        const headingId = `team-${team.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section key={team} className="lab-team" aria-labelledby={headingId}>
            <header className="lab-team-head">
              <h2 id={headingId}>{label}</h2>
              <span className="lab-team-count" aria-hidden="true">
                {String(members.length).padStart(2, "0")}
              </span>
            </header>
            <OfficerGrid officers={members} />
          </section>
        );
      })}
    </PageShell>
  );
}
