import type { IconType } from "react-icons";
import {
  SiFastapi, SiFigma, SiFirebase, SiHtml5, SiJavascript, SiLaravel, SiMediapipe, SiMysql, SiNextdotjs,
  SiOpenjdk, SiPostman, SiPython, SiReact, SiTailwindcss, SiTensorflow, SiVuedotjs,
} from "react-icons/si";

export const tools: [string, IconType][] = [
  ["React", SiReact], ["Next.js", SiNextdotjs], ["JavaScript", SiJavascript], ["Tailwind CSS", SiTailwindcss],
  ["Vue.js", SiVuedotjs], ["HTML5", SiHtml5], ["Figma", SiFigma], ["Python", SiPython],
  ["FastAPI", SiFastapi], ["Laravel", SiLaravel], ["MySQL", SiMysql], ["Firebase", SiFirebase],
  ["Postman", SiPostman], ["Java", SiOpenjdk], ["MediaPipe", SiMediapipe], ["TensorFlow", SiTensorflow],
];

/** A wall of tool logos. Stage lights random tiles; hovering leaves a fading trail. */
export default function TechWall() {
  return (
    <ul data-wall className="grid grid-cols-4 md:grid-cols-8 border-l border-t border-line">
      {tools.map(([name, Icon]) => (
        <li key={name} className="tile flex aspect-square flex-col items-center justify-center gap-2 md:gap-4 border-b border-r border-line">
          <Icon aria-hidden="true" className="size-[38%]" />
          <span className="text-[0.7rem] md:text-sm">{name}</span>
        </li>
      ))}
    </ul>
  );
}
