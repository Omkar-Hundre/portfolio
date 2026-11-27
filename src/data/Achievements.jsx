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
    id: "ieee-invited-speaker",
    title: "Invited Speaker — IEEE Day Celebration",
    position: "Keynote Speaker",
    organization: "IEEE Day Celebration",
    logoUrl: ieee1,
    images: [ieee1, ieee2, ieee3, ieee4, ieee5, ieee6, ieee7],
    href: "https://drive.google.com/file/d/1_DunM2wIl6IiGb3puZSpXyyPJ3AxlJWk/view?usp=sharing",
    date: "2026",
    category: "Speaking & Recognition",
    description:
      "Invited speaker at IEEE Day Celebration, delivering a technical keynote session on \"The Upcoming AGI Era\" discussing the architecture, evolution, and future of Artificial General Intelligence.",
    highlight: "Session on \"The Upcoming AGI Era\"",
  },
  {
    id: "technical-trainer",
    title: "Invited Technical Trainer",
    position: "Web Security & AI",
    organization: "Tejomarg Foundation / KLS GIT",
    logoUrl: speaker1,
    images: [
      speaker1,
      speaker2,
      speaker3,
      speaker4,
      speaker5,
      speaker6,
      speaker7,
      speaker8,
    ],
    href: "https://drive.google.com/file/d/1nWTg1lW4GekKouRDHn7QjtcUNzXZ0YS6/view?usp=sharing",
    additionalLinks: [
      {
        name: "Security",
        href: "https://drive.google.com/file/d/1nWTg1lW4GekKouRDHn7QjtcUNzXZ0YS6/view?usp=sharing",
      },
      {
        name: "AI",
        href: "https://drive.google.com/file/d/1BSWWK-3AjpBTrAL_rRmZegn4wfdSkXfR/view?usp=sharing",
      },
    ],
    date: "2026",
    category: "Technical Training",
    description:
      "Invited Technical Trainer for Tejomarg Foundation / KLS GIT, training 100+ engineering students in Web Security fundamentals, ethical testing, and practical AI implementations.",
    highlight: "Trained 100+ Students in Web Security & AI",
  },
  {
    id: "cosem-government-recognition",
    title: "Government Recognition — Enterprise ERP",
    position: "State Presentation",
    organization: "Karnataka State Govt",
    logoUrl: COSEMMinister,
    images: [COSEMMinister],
    href: "https://www.linkedin.com/posts/hundreomkar_innovation-comedkare-hubli-ugcPost-7347593491104833536-jkqs/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAETAzsABhJ1diIFVakSSc5PDXDNNi0DjotI",
    date: "2025",
    category: "Government Recognition",
    description:
      "Received Government Recognition for enterprise ERP and AI automation (COSEM Industrial Quotation System), presented live to Karnataka State Health Education Minister and state MLAs.",
    highlight: "Presented to State Ministers & MLAs",
  },
  {
    id: "innovatex-2024",
    title: "InnovateX 2024 Finalist (4th Place)",
    position: "National Rank 4",
    organization: "IIT Bombay E-Summit",
    logoUrl: InnovateX,
    images: [InnovateX],
    href: "https://www.linkedin.com/posts/hundreomkar_innovatex-iitbombay-esummit2024-activity-7347590890628050944-KYUA?utm_source=share&utm_medium=member_desktop&rcm=ACoAAETAzsABhJ1diIFVakSSc5PDXDNNi0DjotI",
    date: "Mar. 2024",
    category: "National Competition",
    description:
      "Finalist securing 4th Place out of 2,250+ teams nationally at InnovateX 2024 during the flagship IIT Bombay E-Summit, architecting an intelligent supply-chain logistics solution.",
    highlight: "4th Place out of 2,250+ Teams Nationally",
  },
  {
    id: "jce-ideathon-winner",
    title: "JCE Ideathon 2K25 Winner",
    position: "1st Place",
    organization: "Jain College of Engineering",
    logoUrl: IdeathonJCE,
    images: [IdeathonJCE],
    href: "https://www.linkedin.com/posts/jain-college-of-engineering-jce-491b4a334_jce-ideathon-2k25-jain-college-of-engineering-activity-7309793252038139904-_-qG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAETAzsABhJ1diIFVakSSc5PDXDNNi0DjotI",
    date: "2025",
    category: "Ideathon",
    description:
      "Winner securing 1st Place among 50+ competing teams at JCE Ideathon 2K25 for designing and demonstrating a real-time full-stack solution evaluated by an expert industry panel.",
    highlight: "1st Place among 50+ Competing Teams",
  },
];

export default ACHIEVEMENTS;
