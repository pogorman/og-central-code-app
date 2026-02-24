import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { makeStyles } from "@fluentui/react-components";
import { PageHeader } from "../components/layout/page-header";
import { EntityDataTable, type ColumnDef } from "../components/shared/entity-data-table";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityList } from "../hooks/use-entity-list";
import { actionItemService } from "../services/action-item-service";
import { TASK_TYPE_LABELS, TASK_STATUS_LABELS, TASK_PRIORITY_LABELS } from "../types/option-sets";
import type { ActionItem } from "../types/entities";
import type { TaskTypeValue, TaskStatusValue, TaskPriorityValue } from "../types/option-sets";

const useStyles = makeStyles({
  content: {
    padding: "16px 32px",
  },
});

const columns: ColumnDef<ActionItem>[] = [
  {
    key: "name",
    label: "Name",
    width: "300px",
    render: (item) => item.tdvsp_name,
  },
  {
    key: "tasktype",
    label: "Task Type",
    width: "100px",
    render: (item) =>
      item.tdvsp_tasktype != null
        ? TASK_TYPE_LABELS[item.tdvsp_tasktype as TaskTypeValue] ?? ""
        : "",
  },
  {
    key: "taskstatus",
    label: "Task Status",
    width: "200px",
    render: (item) =>
      item.tdvsp_taskstatus != null
        ? TASK_STATUS_LABELS[item.tdvsp_taskstatus as TaskStatusValue] ?? ""
        : "",
  },
  {
    key: "priority",
    label: "Priority",
    render: (item) =>
      item.tdvsp_priority != null
        ? TASK_PRIORITY_LABELS[item.tdvsp_priority as TaskPriorityValue] ?? ""
        : "",
  },
  {
    key: "date",
    label: "Date",
    render: (item) =>
      item.tdvsp_date
        ? new Date(item.tdvsp_date).toLocaleDateString()
        : "",
  },
];

export function ActionItemListPage() {
  const styles = useStyles();
  const navigate = useNavigate();
  const listFn = useCallback(() => actionItemService.list(), []);
  const { data, isLoading, error, refetch } = useEntityList(listFn);

  return (
    <>
      <PageHeader
        title="Action Items"
        onNew={() => navigate("/action-items/new")}
        newLabel="New Action Item"
      />
      <div className={styles.content}>
        {isLoading && <LoadingSpinner />}
        {error && <ErrorBanner message={error} onRetry={refetch} />}
        {!isLoading && !error && (
          <EntityDataTable
            columns={columns}
            items={data}
            getRowKey={(item) => item.tdvsp_actionitemid}
            onRowClick={(item) =>
              navigate(`/action-items/${item.tdvsp_actionitemid}`)
            }
          />
        )}
      </div>
    </>
  );
}
