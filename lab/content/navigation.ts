export const primaryNav = [
  { label: "Lab Notes", href: "/notes/" },
  { label: "About", href: "/about/" },
  { label: "Trust", href: "/trust/" },
] as const;

export const footerColumns = [
  {
    title: "Products",
    links: [
      { label: "MiniMii", href: "/minimii/" },
      { label: "Seedee app", href: "/#seedee-app" },
    ],
  },
  {
    title: "Lab",
    links: [
      { label: "About", href: "/about/" },
      { label: "Lab Notes", href: "/notes/" },
      { label: "Experiments", href: "/experiments/" },
      { label: "Changelog", href: "/changelog/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/faq/" },
      { label: "Contact", href: "/contact/" },
      { label: "Support", href: "/faq/" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy", href: "/privacy/" },
      { label: "Terms", href: "/terms/" },
      { label: "Security", href: "/security/" },
      { label: "Responsible AI", href: "/responsible-ai/" },
    ],
  },
] as const;

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/HW-DevFiles/seedee",
  },
] as const;
