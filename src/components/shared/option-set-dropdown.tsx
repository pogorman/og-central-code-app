import {
  Dropdown,
  Option,
  Label,
  makeStyles,
} from "@fluentui/react-components";

const useStyles = makeStyles({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "16px",
  },
});

interface OptionSetDropdownProps {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  options: Record<number, string>;
  required?: boolean;
  disabled?: boolean;
}

export function OptionSetDropdown({
  label,
  value,
  onChange,
  options,
  required = false,
  disabled = false,
}: OptionSetDropdownProps) {
  const styles = useStyles();
  const entries = Object.entries(options).map(([k, v]) => ({
    key: Number(k),
    text: v,
  }));

  const selectedText = value !== null ? options[value] ?? "" : "";

  return (
    <div className={styles.field}>
      <Label required={required}>{label}</Label>
      <Dropdown
        value={selectedText}
        selectedOptions={value !== null ? [String(value)] : []}
        onOptionSelect={(_, data) => {
          const selected = data.optionValue;
          onChange(selected ? Number(selected) : null);
        }}
        disabled={disabled}
        clearable
      >
        {entries.map((opt) => (
          <Option key={opt.key} value={String(opt.key)}>
            {opt.text}
          </Option>
        ))}
      </Dropdown>
    </div>
  );
}
