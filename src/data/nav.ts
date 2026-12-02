/**
 * The menu, in order. It is the same list in the top bar, the phone menu and the footer. A link like "/#faq" goes to the section with
 * that id on the home page, so keep each one pointing at a section that exists. The leading "/" makes the links work from other
 * pages too (the policy pages use the same nav).
 */
export const nav = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "Specs", href: "/#specs" },
  { label: "Carrier", href: "/#carrier" },
  { label: "FAQ", href: "/#faq" },
];
