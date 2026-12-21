export const contactEmail = "xiaoyangw.design@gmail.com";

export function mailto(subject?: string) {
  return `mailto:${contactEmail}${subject ? "?subject=" + encodeURIComponent(subject) : ""}`;
}

export const socials = [
  {
    platform: "Email",
    handle: contactEmail,
    href: mailto(),
  },
  {
    platform: "LinkedIn",
    handle: "aspen-w",
    href: "https://www.linkedin.com/in/aspen-w-9486b321a/",
  },
  {
    platform: "GitHub",
    handle: "Aspen-Lab",
    href: "https://github.com/Aspen-Lab",
  },
  {
    platform: "Twitter / X",
    handle: "",
    href: "",
  },
  {
    platform: "Dribbble",
    handle: "",
    href: "",
  },
];

// Legacy — used by any remaining references
export const contactInfo = {
  email: contactEmail,
  phone: "+1 404-663-4284",
  notion: "https://www.notion.so/Aspen-Design-Lab-29106c193aa980b3b791d7d7fe378e89?source=copy_link",
  github: "https://github.com/Aspen-Lab",
  calendly: "",
  linkedin: "",
  resume: "",
};
