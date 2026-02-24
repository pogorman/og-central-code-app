import { useNavigate } from "react-router-dom";
import {
  Card,
  CardHeader,
  Text,
  Title1,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import {
  BuildingRegular,
  PeopleRegular,
  TaskListSquareLtrRegular,
  BriefcaseRegular,
  LightbulbRegular,
} from "@fluentui/react-icons";

const useStyles = makeStyles({
  page: {
    padding: "32px",
  },
  subtitle: {
    marginTop: "8px",
    marginBottom: "32px",
    color: tokens.colorNeutralForeground3,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "16px",
  },
  card: {
    cursor: "pointer",
    "&:hover": {
      boxShadow: tokens.shadow8,
    },
  },
  icon: {
    fontSize: "28px",
    color: tokens.colorBrandForeground1,
  },
});

const ENTITIES = [
  {
    path: "/accounts",
    label: "Accounts",
    description: "Manage customer and partner accounts",
    icon: BuildingRegular,
  },
  {
    path: "/contacts",
    label: "Contacts",
    description: "People associated with your accounts",
    icon: PeopleRegular,
  },
  {
    path: "/action-items",
    label: "Action Items",
    description: "Track tasks, to-dos, and follow-ups",
    icon: TaskListSquareLtrRegular,
  },
  {
    path: "/projects",
    label: "Projects",
    description: "Organize work into projects",
    icon: BriefcaseRegular,
  },
  {
    path: "/ideas",
    label: "Ideas",
    description: "Capture ideas and innovation concepts",
    icon: LightbulbRegular,
  },
];

export function HomePage() {
  const styles = useStyles();
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <Title1>Welcome to OG Central</Title1>
      <Text className={styles.subtitle} block>
        Your hub for accounts, contacts, action items, projects, and ideas.
      </Text>
      <div className={styles.grid}>
        {ENTITIES.map((entity) => {
          const Icon = entity.icon;
          return (
            <Card
              key={entity.path}
              className={styles.card}
              onClick={() => navigate(entity.path)}
            >
              <CardHeader
                image={<Icon className={styles.icon} />}
                header={<Text weight="semibold" size={400}>{entity.label}</Text>}
                description={<Text size={200}>{entity.description}</Text>}
              />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
