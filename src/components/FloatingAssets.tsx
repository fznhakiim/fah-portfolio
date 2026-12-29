import { FaReact, FaPython, FaLaravel, FaJs, FaVuejs } from "react-icons/fa6";
import { SiNextdotjs, SiTailwindcss, SiFastapi } from "react-icons/si";

const icons = [
  { Icon: FaReact, color: "text-sky-400", top: "25%", left: "20%" },
  { Icon: SiNextdotjs, color: "text-slate-900", top: "25%", left: "85%" },
  { Icon: FaPython, color: "text-blue-500", top: "45%", left: "5%" },
  { Icon: FaLaravel, color: "text-red-500", top: "65%", left: "90%" },
  { Icon: SiTailwindcss, color: "text-sky-500", top: "85%", left: "15%" },
  { Icon: FaJs, color: "text-yellow-400", top: "35%", left: "75%" },
  { Icon: FaVuejs, color: "text-emerald-500", top: "55%", left: "80%" },
  { Icon: SiFastapi, color: "text-emerald-400", top: "75%", left: "8%" },
];

export default function FloatingAssets() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden hidden md:block">
      {icons.map(({ Icon, color, top, left }, i) => (
        <div
          key={i}
          className={`animate-float absolute ${color} opacity-20 text-7xl`}
          style={{ top, left, animationDuration: `${5 + i}s` }}
        >
          <Icon />
        </div>
      ))}
    </div>
  );
}
