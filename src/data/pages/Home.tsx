import { useState } from "react";
import { motion } from "framer-motion";

import IncomeStatement from "../components/IncomeStatement";
import BalanceSheet from "../components/BalanceSheet";
import CashFlow from "../components/CashFlow";
import GrowthChart from "../components/GrowthChart";
import ExperienceCard from "../components/ExperienceCard";
import Footer from "../components/Footer";

import { experienceData, skillsData, languages } from "../profileData";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderDashboard = () => {
    return (
      <div className="grid gap-6">

        {/* EXPERIENCE CARDS */}
        <div className="grid md:grid-cols-2 gap-6">
          {experienceData.map((exp: any, i: number) => (
            <ExperienceCard key={i} {...exp} />
          ))}
        </div>

        {/* SKILLS */}
        <div className="card">
          <h3 className="text-green-400 font-bold mb-2">Skills</h3>
          <ul className="text-gray-300 space-y-1">
            {skillsData.map((s: string, i: number) => (
              <li key={i}>• {s}</li>
            ))}
          </ul>
        </div>

        {/* LANGUAGES */}
        <div className="card">
          <h3 className="text-blue-400 font-bold mb-2">Languages</h3>
          <p className="text-gray-300">{languages.join(", ")}</p>
        </div>

        {/* CHART */}
        <GrowthChart />
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "income":
        return <IncomeStatement />;
      case "balance":
        return <BalanceSheet />;
      case "cashflow":
        return <CashFlow />;
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#020617] border-r border-gray-800 p-6">
        <h1 className="text-xl font-bold mb-10 text-green-400">
          CHANDAN ANALYTICS
        </h1>

        <nav className="space-y-4">
          <button onClick={() => setActiveTab("dashboard")} className="nav">
            Dashboard
          </button>

          <button onClick={() => setActiveTab("income")} className="nav">
            Income Statement
          </button>

          <button onClick={() => setActiveTab("balance")} className="nav">
            Balance Sheet
          </button>

          <button onClick={() => setActiveTab("cashflow")} className="nav">
            Cash Flow
          </button>
        </nav>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8 flex flex-col">

        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold">Chandan Tiwari</h2>
          <p className="text-gray-400">
            Assistant Manager – Finance & Accounts
          </p>
        </div>

        {/* CONTENT */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1"
        >
          {renderContent()}
        </motion.div>

        {/* FOOTER */}
        <Footer />
      </div>
    </div>
  );
}