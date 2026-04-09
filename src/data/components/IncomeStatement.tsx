import { incomeData } from "../skills";

type SectionType = {
  title: string;
  items: string[];
};

export default function IncomeStatement() {
  return (
    <section className="p-8">
      <h2 className="text-2xl font-bold mb-6 text-green-400">
        Income Statement
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {incomeData.map((section: SectionType, index: number) => (
          <div
            key={index}
            className="bg-[#111827] border border-gray-800 p-6 rounded-2xl shadow-lg hover:scale-105 transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-4 text-green-400">
              {section.title}
            </h3>

            <ul className="space-y-2 text-gray-300">
              {section.items.map((item: string, i: number) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}