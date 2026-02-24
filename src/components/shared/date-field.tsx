import { Input, Label, makeStyles } from "@fluentui/react-components";

const useStyles = makeStyles({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "16px",
  },
});

interface DateFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
}

export function DateField({
  label,
  value,
  onChange,
  required = false,
  disabled = false,
}: DateFieldProps) {
  const styles = useStyles();
  return (
    <div className={styles.field}>
      <Label required={required}>{label}</Label>
      <Input
        type="date"
        value={value}
        onChange={(_, data) => onChange(data.value)}
        required={required}
        disabled={disabled}
      />
    </div>
  );
}
