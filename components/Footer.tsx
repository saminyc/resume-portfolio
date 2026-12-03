"use cache"
export default async function Footer() {
  // JavaScript calculates the current year dynamically.
  const year: number = new Date().getFullYear();

  return (
    <footer className="border-t p-6 text-center">
      <p>© {year} Your Name. All rights reserved.</p>
    </footer>
  );
}
