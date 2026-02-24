import { Input, Label, makeStyles } from "@fluentui/react-components";

const useStyles = makeStyles({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "16px",
  },
});

interface OwnerFieldProps {
  ownerName: string | undefined;
}

export function OwnerField({ ownerName }: OwnerFieldProps) {
  const styles = useStyles();
  if (!ownerName) return null;
  return (
    <div className={styles.field}>
      <Label>Owner</Label>
      <Input value={ownerName} disabled readOnly />
    </div>
  );
}
