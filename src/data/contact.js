export const EMAIL = "ajineo3@gmail.com";

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aji-bayu-permadi-11a5a9214/" },
  { label: "GitHub", href: "https://github.com/MrFunnyide" },
  { label: "Instagram", href: "https://www.instagram.com/ajibayuper/" },
];

export const whatsapp = (text) =>
  `https://wa.me/6282369417898${text ? `?text=${encodeURIComponent(text)}` : ""}`;
