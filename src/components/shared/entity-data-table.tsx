import {
  Table,
  TableHeader,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  TableCellLayout,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import type { ReactNode } from "react";

const useStyles = makeStyles({
  table: {
    width: "100%",
  },
  clickableRow: {
    cursor: "pointer",
    "&:hover": {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
});

export interface ColumnDef<T> {
  key: string;
  label: string;
  render: (item: T) => ReactNode;
  width?: string;
}

interface EntityDataTableProps<T> {
  columns: ColumnDef<T>[];
  items: T[];
  getRowKey: (item: T) => string;
  onRowClick?: (item: T) => void;
}

export function EntityDataTable<T>({
  columns,
  items,
  getRowKey,
  onRowClick,
}: EntityDataTableProps<T>) {
  const styles = useStyles();

  return (
    <Table className={styles.table} size="medium">
      <TableHeader>
        <TableRow>
          {columns.map((col) => (
            <TableHeaderCell key={col.key} style={col.width ? { width: col.width } : undefined}>
              {col.label}
            </TableHeaderCell>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow
            key={getRowKey(item)}
            className={onRowClick ? styles.clickableRow : undefined}
            onClick={() => onRowClick?.(item)}
          >
            {columns.map((col) => (
              <TableCell key={col.key}>
                <TableCellLayout>{col.render(item)}</TableCellLayout>
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
