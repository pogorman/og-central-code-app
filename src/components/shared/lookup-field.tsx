import { useState, useCallback } from "react";
import {
  Combobox,
  Option,
  Label,
  makeStyles,
} from "@fluentui/react-components";
import type { LookupOption } from "../../types/entities";

const useStyles = makeStyles({
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    marginBottom: "16px",
  },
});

interface LookupFieldProps {
  label: string;
  value: LookupOption | null;
  onChange: (value: LookupOption | null) => void;
  searchFn: (query: string) => Promise<LookupOption[]>;
  required?: boolean;
  disabled?: boolean;
}

export function LookupField({
  label,
  value,
  onChange,
  searchFn,
  required = false,
  disabled = false,
}: LookupFieldProps) {
  const styles = useStyles();
  const [options, setOptions] = useState<LookupOption[]>([]);
  const [inputValue, setInputValue] = useState(value?.name ?? "");

  const handleInput = useCallback(
    async (query: string) => {
      setInputValue(query);
      if (query.length < 2) {
        setOptions([]);
        return;
      }
      try {
        const results = await searchFn(query);
        setOptions(results);
      } catch {
        setOptions([]);
      }
    },
    [searchFn]
  );

  return (
    <div className={styles.field}>
      <Label required={required}>{label}</Label>
      <Combobox
        value={inputValue}
        selectedOptions={value ? [value.id] : []}
        onInput={(e) => handleInput((e.target as HTMLInputElement).value)}
        onOptionSelect={(_, data) => {
          if (!data.optionValue) {
            onChange(null);
            setInputValue("");
            return;
          }
          const selected = options.find((o) => o.id === data.optionValue);
          if (selected) {
            onChange(selected);
            setInputValue(selected.name);
          }
        }}
        disabled={disabled}
        freeform
        clearable
      >
        {options.map((opt) => (
          <Option key={opt.id} value={opt.id}>
            {opt.name}
          </Option>
        ))}
      </Combobox>
    </div>
  );
}
