import { cn } from "./ui/utils.ts";
import { Simple } from "./icons";

// Stacks actualizados para un perfil híbrido: Ingeniería + UX/Web
const stacks = [
  {
    name: "Figma",
    category: "UX Design",
    icon: Simple.IconFigma,
    url: "https://www.figma.com",
  },
  {
    name: "Adobe CC",
    category: "Visual Design",
    icon: Simple.IconAdobe,
    url: "https://www.adobe.com",
  },
  {
    name: "Tailwind CSS",
    category: "UI Implementation",
    icon: Simple.IconTailwindcss,
    url: "https://tailwindcss.com",
  },
  {
    name: "React",
    category: "Web Framework",
    icon: Simple.IconReact,
    url: "https://react.dev",
  },
  {
    name: "JavaScript",
    category: "Web Logic",
    icon: Simple.IconJavaScript,
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "Android",
    category: "Mobile Dev",
    icon: Simple.IconAndroid,
    url: "https://developer.android.com",
  },
  {
    name: "Python",
    category: "AI & Logic",
    icon: Simple.IconPython,
    url: "https://www.python.org",
  },
  {
    name: "GitHub",
    category: "Version Control",
    icon: Simple.IconGitHub,
    url: "https://github.com",
  },
];

export default () => {
  return (
    <div className="flex items-center justify-center p-4 md:p-5 xl:p-6 w-full h-full">
      <ul className="grid grid-cols-2 gap-3 w-full h-full">
        {stacks.map((stack) => {
          return (
            <li key={stack.name} className="flex items-center">
              <a
                href={stack.url}
                className={cn(
                  "group",
                  "flex items-center justify-between px-4 py-3 w-full",
                  "bg-neutral-2 hover:bg-neutral-3",
                  "outline-none border border-neutral-4 hover:border-neutral-6 rounded-3xl",
                  "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-7 focus-visible:ring-offset-neutral-1"
                )}
                target="_blank"
                aria-label="Open"
              >
                <div className="flex flex-row items-stretch gap-5 pl-2">
                  <div className="flex items-center justify-center">
                    <stack.icon
                      size={24}
                      className="transition duration-300 group-hover:-translate-y-1 text-neutral-10 group-hover:text-neutral-11"
                    />
                  </div>

                  <div>
                    <h3 className="transition duration-300 group-hover:translate-x-1 text-neutral-12 text-sm">{stack.name}</h3>
                    <div className="transition duration-300 group-hover:translate-x-px text-neutral-10 group-hover:text-neutral-11 text-xs">
                      {stack.category}
                    </div>
                  </div>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};