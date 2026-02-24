import { Input, Label, makeStyles } from "@fluentui/react-components";

const useStyles = makeStyles({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "16px",
  },
});

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  type?: "text" | "email" | "tel" | "number";
  placeholder?: string;
}

export function TextField({
  label,
  value,
  onChange,
  required = false,
  disabled = false,
  type = "text",
  placeholder,
}: TextFieldProps) {
  const styles = useStyles();
  return (
    <div className={styles.field}>
      <Label required={required}>{label}</Label>
      <Input
        value={value}
        onChange={(_, data) => onChange(data.value)}
        required={required}
        disabled={disabled}
        type={type}
        placeholder={placeholder}
      />
    </div>
  );
}
