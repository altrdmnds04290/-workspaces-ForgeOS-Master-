import React, { useEffect, useState } from "react";

export default function ApparitionUI({ message }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className={`transition-opacity duration-1000 ${visible ? "opacity-100" : "opacity-0"}`}>
      <div className="p-4 bg-black bg-opacity-60 text-white rounded shadow-lg border border-purple-500">
        {message}
      </div>
    </div>
  );
}
