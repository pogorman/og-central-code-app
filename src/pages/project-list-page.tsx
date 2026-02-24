import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { makeStyles } from "@fluentui/react-components";
import { PageHeader } from "../components/layout/page-header";
import { EntityDataTable, type ColumnDef } from "../components/shared/entity-data-table";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityList } from "../hooks/use-entity-list";
import { projectService } from "../services/project-service";
import type { Project } from "../types/entities";

const useStyles = makeStyles({
  content: {
    padding: "16px 32px",
  },
});

const columns: ColumnDef<Project>[] = [
  {
    key: "name",
    label: "Name",
    width: "300px",
    render: (item) => item.tdvsp_name,
  },
  {
    key: "account",
    label: "Account",
    render: (item) =>
      item[
        "_tdvsp_account_value@OData.Community.Display.V1.FormattedValue"
      ] ?? "",
  },
  {
    key: "createdon",
    label: "Created On",
    render: (item) => new Date(item.createdon).toLocaleDateString(),
  },
];

export function ProjectListPage() {
  const styles = useStyles();
  const navigate = useNavigate();
  const listFn = useCallback(() => projectService.list(), []);
  const { data, isLoading, error, refetch } = useEntityList(listFn);

  return (
    <>
      <PageHeader
        title="Projects"
        onNew={() => navigate("/projects/new")}
        newLabel="New Project"
      />
      <div className={styles.content}>
        {isLoading && <LoadingSpinner />}
        {error && <ErrorBanner message={error} onRetry={refetch} />}
        {!isLoading && !error && (
          <EntityDataTable
            columns={columns}
            items={data}
            getRowKey={(item) => item.tdvsp_projectid}
            onRowClick={(item) =>
              navigate(`/projects/${item.tdvsp_projectid}`)
            }
          />
        )}
      </div>
    </>
  );
}
