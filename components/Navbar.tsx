
// Import navigation data from another file.
import { navItems } from "@/data/navigation";

// Create and export our Navbar component.
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <nav className="flex flex-wrap items-center justify-between p-4 gap-4">

        {/* Clicking the name takes us to the top */}
        <a href="#home">Samin Chowdhury</a>

        <ul className="flex flex-wrap gap-6">

          {/* Convert each navigation object into an HTML link */}
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>
                {item.label}
              </a>
            </li>
          ))}

        </ul>
      </nav>
    </header>
  );
}
