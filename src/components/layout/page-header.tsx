import {
  Title2,
  Button,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { AddRegular } from "@fluentui/react-icons";

const useStyles = makeStyles({
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px 32px 16px",
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});

interface PageHeaderProps {
  title: string;
  onNew?: () => void;
  newLabel?: string;
}

export function PageHeader({ title, onNew, newLabel = "New" }: PageHeaderProps) {
  const styles = useStyles();
  return (
    <div className={styles.header}>
      <Title2>{title}</Title2>
      {onNew && (
        <Button
          appearance="primary"
          icon={<AddRegular />}
          onClick={onNew}
        >
          {newLabel}
        </Button>
      )}
    </div>
  );
}
