
// Define the structure of a navigation item.
export type NavItem = {
  label: string;
  href: string;
};

// Create an array containing navigation items.
// Every object must follow the NavItem structure.
export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Get in Touch", href: "#contact" },
];
