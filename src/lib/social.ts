export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/centreforlasik/" },
  { name: "Instagram", href: "https://www.instagram.com/centre4lasik/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UClxoPrSc-IjfPbVU8lu7zng/videos" },
] as const;

export type SocialName = (typeof socialLinks)[number]["name"];
