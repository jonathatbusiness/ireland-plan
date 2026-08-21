import { FiBriefcase, FiFileText, FiHome, FiInfo, FiUsers } from "react-icons/fi";

const icons = {
  file: FiFileText,
  family: FiUsers,
  work: FiBriefcase,
  home: FiHome,
  info: FiInfo,
};

export default function ArticleHighlightItem({ icon = "info", children }) {
  const Icon = icons[icon] || icons.info;

  return (
    <div className="article-highlight-item">
      <span className="article-highlight-icon">
        <Icon size={22} aria-hidden="true" />
      </span>
      <div className="article-nested">{children}</div>
    </div>
  );
}
