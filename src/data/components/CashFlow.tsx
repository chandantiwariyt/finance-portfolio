import { projects } from "../projects";

export default function CashFlow() {
  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold text-purple-400 mb-6">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((proj: any, i: number) => (
          <a
            key={i}
            href={proj.link}
            target="_blank"
            className="card block"
          >
            <h3 className="text-green-400 font-bold">
              {proj.title}
            </h3>
            <p className="text-gray-400 mt-2">
              Click to view live project
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}