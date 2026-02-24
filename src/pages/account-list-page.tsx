import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { makeStyles } from "@fluentui/react-components";
import { PageHeader } from "../components/layout/page-header";
import { EntityDataTable, type ColumnDef } from "../components/shared/entity-data-table";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityList } from "../hooks/use-entity-list";
import { accountService } from "../services/account-service";
import type { Account } from "../types/entities";

const useStyles = makeStyles({
  content: {
    padding: "16px 32px",
  },
});

const columns: ColumnDef<Account>[] = [
  {
    key: "name",
    label: "Account Name",
    width: "300px",
    render: (item) => item.name,
  },
  {
    key: "revenue",
    label: "Annual Revenue",
    render: (item) =>
      item.revenue
        ? new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 0,
          }).format(Number(item.revenue))
        : "",
  },
  {
    key: "employees",
    label: "Employees",
    render: (item) =>
      item.numberofemployees != null ? String(item.numberofemployees) : "",
  },
];

export function AccountListPage() {
  const styles = useStyles();
  const navigate = useNavigate();
  const listFn = useCallback(() => accountService.list(), []);
  const { data, isLoading, error, refetch } = useEntityList(listFn);

  return (
    <>
      <PageHeader
        title="Accounts"
        onNew={() => navigate("/accounts/new")}
        newLabel="New Account"
      />
      <div className={styles.content}>
        {isLoading && <LoadingSpinner />}
        {error && <ErrorBanner message={error} onRetry={refetch} />}
        {!isLoading && !error && (
          <EntityDataTable
            columns={columns}
            items={data}
            getRowKey={(item) => item.accountid}
            onRowClick={(item) => navigate(`/accounts/${item.accountid}`)}
          />
        )}
      </div>
    </>
  );
}
