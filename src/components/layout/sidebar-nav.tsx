import { useLocation, useNavigate } from "react-router-dom";
import {
  makeStyles,
  tokens,
  Text,
  mergeClasses,
} from "@fluentui/react-components";
import {
  HomeFilled,
  HomeRegular,
  BuildingFilled,
  BuildingRegular,
  PeopleFilled,
  PeopleRegular,
  TaskListSquareLtrFilled,
  TaskListSquareLtrRegular,
  BriefcaseFilled,
  BriefcaseRegular,
  LightbulbFilled,
  LightbulbRegular,
} from "@fluentui/react-icons";

const useStyles = makeStyles({
  sidebar: {
    width: "240px",
    minWidth: "240px",
    backgroundColor: tokens.colorNeutralBackground2,
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    overflowY: "auto",
  },
  brand: {
    padding: "20px 16px",
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  brandText: {
    fontSize: "18px",
    fontWeight: 700,
    color: tokens.colorBrandForeground1,
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    padding: "8px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 12px",
    borderRadius: tokens.borderRadiusMedium,
    cursor: "pointer",
    border: "none",
    backgroundColor: "transparent",
    width: "100%",
    textAlign: "left",
    fontSize: "14px",
    color: tokens.colorNeutralForeground1,
    "&:hover": {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  navItemActive: {
    backgroundColor: tokens.colorNeutralBackground1Selected,
    fontWeight: 600,
    color: tokens.colorBrandForeground1,
  },
});

const NAV_ITEMS = [
  {
    path: "/",
    label: "Home",
    icon: HomeRegular,
    activeIcon: HomeFilled,
  },
  {
    path: "/accounts",
    label: "Accounts",
    icon: BuildingRegular,
    activeIcon: BuildingFilled,
  },
  {
    path: "/contacts",
    label: "Contacts",
    icon: PeopleRegular,
    activeIcon: PeopleFilled,
  },
  {
    path: "/action-items",
    label: "Action Items",
    icon: TaskListSquareLtrRegular,
    activeIcon: TaskListSquareLtrFilled,
  },
  {
    path: "/projects",
    label: "Projects",
    icon: BriefcaseRegular,
    activeIcon: BriefcaseFilled,
  },
  {
    path: "/ideas",
    label: "Ideas",
    icon: LightbulbRegular,
    activeIcon: LightbulbFilled,
  },
];

export function SidebarNav() {
  const styles = useStyles();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={styles.sidebar}>
      <div className={styles.brand}>
        <Text className={styles.brandText}>OG Central</Text>
      </div>
      <div className={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          const Icon = active ? item.activeIcon : item.icon;
          return (
            <button
              key={item.path}
              className={mergeClasses(
                styles.navItem,
                active && styles.navItemActive
              )}
              onClick={() => navigate(item.path)}
            >
              <Icon fontSize={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
