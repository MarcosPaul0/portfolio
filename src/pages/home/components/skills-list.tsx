const skills = ['TypeScript', 'React', 'Node.js', 'Tailwind CSS']

export function SkillsList() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">Tecnologias</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-md border px-3 py-1 text-sm">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
