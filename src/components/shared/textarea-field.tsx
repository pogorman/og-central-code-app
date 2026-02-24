import { Textarea, Label, Text, makeStyles } from "@fluentui/react-components";

const useStyles = makeStyles({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "16px",
  },
  counter: {
    textAlign: "right",
  },
});

interface TextareaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
}

export function TextareaField({
  label,
  value,
  onChange,
  maxLength,
  required = false,
  disabled = false,
  rows = 4,
}: TextareaFieldProps) {
  const styles = useStyles();
  return (
    <div className={styles.field}>
      <Label required={required}>{label}</Label>
      <Textarea
        value={value}
        onChange={(_, data) => {
          if (data.value.length <= maxLength) {
            onChange(data.value);
          }
        }}
        required={required}
        disabled={disabled}
        rows={rows}
        resize="vertical"
      />
      <Text size={200} className={styles.counter}>
        {value.length} / {maxLength}
      </Text>
    </div>
  );
}
