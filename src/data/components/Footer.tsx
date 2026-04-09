import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border-t border-gray-800 mt-10 p-4 flex justify-between items-center">
      
      <div className="flex gap-6 text-sm">
        <a
          href="https://www.linkedin.com/in/chandantiwari4/"
          target="_blank"
          className="hover:text-blue-400"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/chandantiwariyt"
          target="_blank"
          className="hover:text-gray-400"
        >
          GitHub
        </a>
      </div>

      <p className="text-gray-400 text-sm">
        Last Updated: {time}
      </p>
    </div>
  );
}