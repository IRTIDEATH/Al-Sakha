interface InternshipInterface {
  company: string;
  position: string;
  date: string;
  datetime: string;
  link: string;
  slug: string;
  description: string;
  note: string;
  type: string;
}

export const internships: InternshipInterface[] = [
  {
    company: "INDI Technology",
    position: "fullstack web developer",
    date: "sep - nov [2024]",
    datetime: "2024-09",
    link: "https://www.linkedin.com/company/inditechno/",
    slug: "indi-technology",
    type: "internship",
    description: "no description yet...",
    note: "certificate and projects are only available on my curriculum vitae.",
  },
  {
    company: "Blause Tech",
    position: "software engineer",
    date: "may - nov [2026]",
    datetime: "2026-05",
    link: "https://www.linkedin.com/company/blause-tech/",
    slug: "blause-tech",
    type: "internship",
    description: "no description yet...",
    note: "certificate and projects are only available on my curriculum vitae.",
  },
];
