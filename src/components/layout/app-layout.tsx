import { Outlet } from "react-router-dom";
import { makeStyles, tokens } from "@fluentui/react-components";
import { SidebarNav } from "./sidebar-nav";

const useStyles = makeStyles({
  layout: {
    display: "flex",
    height: "100vh",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
  },
  content: {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
  },
});

export function AppLayout() {
  const styles = useStyles();
  return (
    <div className={styles.layout}>
      <SidebarNav />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
