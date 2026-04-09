import { useState } from "react";

type Props = {
  company: string;
  role: string;
  points: string[];
};

export default function ExperienceCard({ company, role, points }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card cursor-pointer" onClick={() => setOpen(!open)}>
      <h3 className="text-lg font-bold text-green-400">{company}</h3>
      <p className="text-gray-400 text-sm">{role}</p>

      {open && (
        <ul className="mt-3 space-y-1 text-gray-300">
          {points.map((p, i) => (
            <li key={i}>• {p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}