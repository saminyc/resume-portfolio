
// An interface defines the data this component expects.
interface HeroProps {
  name: string;
  role: string;
  description: string;
}

// Receive data from the parent component.
export default function Hero({
  name,
  role,
  description,
}: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center p-8 gap-4"
    >
      <p>Hello, I am</p>

      <h1 className="text-4xl font-bold">{name}</h1>

      <h2 className="text-2xl">{role}</h2>

      <p>{description}</p>

      <div className="flex gap-6">
        <a href="#projects">View Projects</a>
        <a href="#contact">Get in Touch</a>
      </div>
    </section>
  );
}
