import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { makeStyles } from "@fluentui/react-components";
import { PageHeader } from "../components/layout/page-header";
import { EntityDataTable, type ColumnDef } from "../components/shared/entity-data-table";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityList } from "../hooks/use-entity-list";
import { ideaService } from "../services/idea-service";
import { IDEA_CATEGORY_LABELS } from "../types/option-sets";
import type { Ideas as Idea } from "../generated/models/IdeasModel";
import type { IdeaCategoryValue } from "../types/option-sets";

const useStyles = makeStyles({
  content: {
    padding: "16px 32px",
  },
});

const columns: ColumnDef<Idea>[] = [
  {
    key: "name",
    label: "Name",
    width: "300px",
    render: (item) => item.tdvsp_name,
  },
  {
    key: "category",
    label: "Category",
    render: (item) =>
      item.tdvsp_category != null
        ? IDEA_CATEGORY_LABELS[item.tdvsp_category as IdeaCategoryValue] ?? ""
        : "",
  },
  {
    key: "account",
    label: "Account",
    render: (item) => item.tdvsp_accountname ?? "",
  },
  {
    key: "contact",
    label: "Contact",
    render: (item) => item.tdvsp_contactname ?? "",
  },
];

export function IdeaListPage() {
  const styles = useStyles();
  const navigate = useNavigate();
  const listFn = useCallback(() => ideaService.list(), []);
  const { data, isLoading, error, refetch } = useEntityList(listFn);

  return (
    <>
      <PageHeader
        title="Ideas"
        onNew={() => navigate("/ideas/new")}
        newLabel="New Idea"
      />
      <div className={styles.content}>
        {isLoading && <LoadingSpinner />}
        {error && <ErrorBanner message={error} onRetry={refetch} />}
        {!isLoading && !error && (
          <EntityDataTable
            columns={columns}
            items={data}
            getRowKey={(item) => item.tdvsp_ideaid}
            onRowClick={(item) => navigate(`/ideas/${item.tdvsp_ideaid}`)}
          />
        )}
      </div>
    </>
  );
}
