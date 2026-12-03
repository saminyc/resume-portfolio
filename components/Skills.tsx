
import Section from "./Section";

// An array that can only contain strings.
const skills: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Git",
];

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <ul className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </Section>
  );
}
