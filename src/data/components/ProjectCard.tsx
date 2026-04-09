type Props = {
  title: string;
  problem: string;
  solution: string;
  tech: string[];
  impact: string;
};

export default function ProjectCard({
  title,
  problem,
  solution,
  tech,
  impact,
}: Props) {
  return (
    <div className="bg-[#111827] border border-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300">
      <h3 className="text-xl font-bold text-green-400 mb-3">{title}</h3>

      <p><strong>Problem:</strong> {problem}</p>
      <p><strong>Solution:</strong> {solution}</p>

      <p className="mt-2">
        <strong>Tech:</strong> {tech.join(", ")}
      </p>

      <p className="mt-2 text-gray-300">
        <strong>Impact:</strong> {impact}
      </p>
    </div>
  );
}