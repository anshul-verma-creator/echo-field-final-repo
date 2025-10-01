import { Link, useNavigate } from "react-router-dom";
import { useStore } from "@/state/store";

export default function Menu() {
  const navigate = useNavigate();
  const { resetData } = useStore();

  const items = [
    { label: "STATS", to: "/stats" },
    { label: "NOTES", to: "/notes" },
    { label: "HISTORY", to: "/history" },
    { label: "SETTINGS", to: "/settings" },
  ];

  function handleReset() {
    if (!confirm("Are you sure you want to reset all data? This cannot be undone.")) return;
    resetData();
    navigate("/");
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-2xl border bg-white p-6">
        <ul className="flex flex-col gap-4">
          {items.map((it) => (
            <li key={it.label}>
              <Link to={it.to} className="block text-black font-extrabold text-lg">
                {it.label}
              </Link>
            </li>
          ))}

          <li>
            <button onClick={handleReset} className="block text-red-600 font-extrabold text-lg">
              RESET DATA
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
