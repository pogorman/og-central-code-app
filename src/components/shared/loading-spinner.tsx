import { Spinner, makeStyles } from "@fluentui/react-components";

const useStyles = makeStyles({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    width: "100%",
  },
});

export function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  const styles = useStyles();
  return (
    <div className={styles.container}>
      <Spinner size="medium" label={label} />
    </div>
  );
}
