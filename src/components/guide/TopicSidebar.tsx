import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

export interface Topic {
  title: string;
  path: string;
}

interface TopicSidebarProps {
  topics: Topic[];
  guideTitle: string;
  guidePath: string;
}

const TopicSidebar = ({ topics, guideTitle, guidePath }: TopicSidebarProps) => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-24">
        <div className="bg-card rounded-xl border border-border p-4">
          <Link 
            to={guidePath}
            className="text-lg font-bold mb-4 block hover:text-primary transition-colors"
          >
            {guideTitle}
          </Link>
          <nav className="space-y-1">
            {topics.map((topic, index) => (
              <Link
                key={index}
                to={topic.path}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                  currentPath === topic.path
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <span className="w-5 h-5 flex items-center justify-center text-xs font-medium">
                  {index + 1}.
                </span>
                {topic.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default TopicSidebar;
