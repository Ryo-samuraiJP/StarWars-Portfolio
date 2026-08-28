import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../../lib/utils";
import { useTranslation } from "react-i18next";

interface TabProps {
  text: string;
  selected: boolean;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
}

interface ProjectTabsProps {
  tabs: string[];
  renderContent: (selectedTab: string) => React.ReactNode;
}

// Tab component to render each tab
const Tab = ({ text, selected, setSelected }: TabProps) => {
  const { t } = useTranslation();
  return (
    <button
      onClick={() => setSelected(text)}
      className={cn(
        "relative rounded-xl px-4 py-2 transition-colors duration-200 ease-out",
        selected
          ? "text-slate-100"
          : "text-slate-400 hover:text-slate-100"
      )}
    >
      <p className="relative z-10 min-w-20">{t(`projects.categories.${text}`)}</p>
      {selected && (
        <motion.span
          layoutId="tabs"
          transition={{ type: "spring", duration: 0.5 }}
          className="absolute inset-0 rounded-xl border border-[var(--color-project-tab-border)] bg-[var(--color-project-tab-active)]"
        />
      )}
    </button>
  );
};

const ProjectTabs = ({ tabs, renderContent }: ProjectTabsProps) => {
  // State to keep track of the selected tab
  const [selected, setSelected] = useState<string>(tabs[0]);

  return (
    <>
      <div className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-[var(--color-project-border)] bg-[var(--color-project-tabs-surface)] p-1 text-xs shadow-[0_10px_32px_var(--color-project-shadow)] backdrop-blur-md sm:text-sm">
        {/* Map through the tabs and render each tab component with the props */}
        {tabs.map((tab) => (
          <Tab
            text={tab}
            selected={selected === tab}
            setSelected={setSelected}
            key={tab}
          />
        ))}
      </div>
      <div className="mt-8">{renderContent(selected)}</div>
    </>
  );
};

export default ProjectTabs;
