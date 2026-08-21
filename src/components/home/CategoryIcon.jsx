import {
  FiBriefcase,
  FiCoffee,
  FiCompass,
  FiFileText,
  FiFlag,
  FiHome,
  FiMap,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";

const iconMap = {
  start: FiFlag,
  planejamento: FiCompass,
  imigracao: FiFileText,
  moradia: FiHome,
  trabalho: FiBriefcase,
  familia: FiUsers,
  cidades: FiMapPin,
  "vida-pratica": FiCoffee,
};

export default function CategoryIcon({ categoryId, size = 24 }) {
  const Icon = iconMap[categoryId] || FiMap;

  return <Icon size={size} aria-hidden="true" />;
}
