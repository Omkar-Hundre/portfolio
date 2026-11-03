import InnovateX from "../assets/Achievements/InnovateX.jpeg";
import IdeathonJCE from "../assets/Achievements/IdeathonJCE.jpeg";
import COSEMMinister from "../assets/Achievements/COSEMMinister.jpeg";

// IEEE Day Celebration images
import ieee1 from "../assets/Achievements/ieee/1.jpeg";
import ieee2 from "../assets/Achievements/ieee/2.jpeg";
import ieee3 from "../assets/Achievements/ieee/3.jpeg";
import ieee4 from "../assets/Achievements/ieee/4.jpeg";
import ieee5 from "../assets/Achievements/ieee/5.jpeg";
import ieee6 from "../assets/Achievements/ieee/6.jpeg";
import ieee7 from "../assets/Achievements/ieee/7.jpeg";

// Technical Trainer / Speaker images
import speaker1 from "../assets/Achievements/speaker/1.jpeg";
import speaker2 from "../assets/Achievements/speaker/2.jpg";
import speaker3 from "../assets/Achievements/speaker/3.jpg";
import speaker4 from "../assets/Achievements/speaker/4.jpg";
import speaker5 from "../assets/Achievements/speaker/5.jpg";
import speaker6 from "../assets/Achievements/speaker/6.jpeg";
import speaker7 from "../assets/Achievements/speaker/7.jpeg";
import speaker8 from "../assets/Achievements/speaker/8.jpeg";

const ACHIEVEMENTS = [
  {
    id: "innovatex-2024",
    title: "InnovateX 2024 Finalist (4th Place)",
    position: "National Rank 4",
    organization: "IIT Bombay E-Summit",
    logoUrl: InnovateX,
    images: [InnovateX],
    href: "https://lnkd.in/p/g8hB8mYV",
    date: "Mar 2024",
    category: "National Competition",
    description: "Ranked 4th out of 2,250+ teams nationwide for architecting an intelligent supply-chain logistics solution. Presented live at IIT Bombay.",
    highlight: "Top 4 of 2,250+ Teams Nationally"
  },
  {
    id: "cosem-government-recognition",
    title: "COSEM Government Recognition",
    position: "State Presentation",
    organization: "Karnataka State Govt",
    logoUrl: COSEMMinister,
    images: [COSEMMinister],
    href: "https://lnkd.in/p/gxWy36-q",
    date: "2025",
    category: "Government Recognition",
    description: "Invited to present COSEM Industrial Quotation System to Karnataka Health Education Minister and state MLAs. Deployed across 3 manufacturing units.",
    highlight: "Presented to State Minister & MLAs"
  },
  {
    id: "technical-trainer",
    title: "Invited Technical Trainer",
    position: "Web Security & AI",
    organization: "Tejomarg Foundation / KLS GIT",
    logoUrl: speaker1,
    images: [speaker1, speaker2, speaker3, speaker4, speaker5, speaker6, speaker7, speaker8],
    href: "https://drive.google.com/file/d/1YdIYvT4tp12LNdTYgO_fnY7TXQfbXUy-/view?usp=sharing",
    date: "2026",
    category: "Technical Training",
    description:
      "Invited to conduct technical training sessions on Web Security and Artificial Intelligence, sharing practical concepts with 100+ students.",
    highlight: "Trained 100+ Students"
  },
  {
    id: "ieee-invited-speaker",
    title: "Invited Speaker - IEEE Day",
    position: "Technical Speaker",
    organization: "IEEE Day Celebration",
    logoUrl: ieee1,
    images: [ieee1, ieee2, ieee3, ieee4, ieee5, ieee6, ieee7],
    href: "https://drive.google.com/file/d/1_DunM2wIl6IiGb3puZSpXyyPJ3AxlJWk/view?usp=drive_link",
    date: "2026",
    category: "Speaking & Recognition",
    description:
      "Invited to deliver a technical session on The Upcoming AGI Era, discussing the evolution and future of Artificial General Intelligence.",
    highlight: "Invited IEEE Day Speaker"
  },
  {
    id: "jce-ideathon-winner",
    title: "JCE Ideathon 2K25 Winner",
    position: "1st Place",
    organization: "Jain College of Engineering",
    logoUrl: IdeathonJCE,
    images: [IdeathonJCE],
    href: "https://lnkd.in/p/g4eF3Nvj",
    date: "2025",
    category: "Ideathon",
    description: "Secured 1st position for designing and demonstrating a real-time full-stack solution evaluated by an expert industry panel.",
    highlight: "1st Place • Industry Judged"
  }
];

export default ACHIEVEMENTS;
