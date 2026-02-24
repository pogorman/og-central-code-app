import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../components/layout/page-header";
import { ActionItemForm } from "../components/forms/action-item-form";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityRecord } from "../hooks/use-entity-record";
import { actionItemService } from "../services/action-item-service";

export function ActionItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id !== "new" && !!id;
  const fetchFn = useCallback(
    (recordId: string) => actionItemService.get(recordId),
    []
  );
  const { data, isLoading, error } = useEntityRecord(fetchFn, isEdit ? id : undefined);

  if (isEdit && isLoading) return <LoadingSpinner />;
  if (isEdit && error) return <ErrorBanner message={error} />;

  return (
    <>
      <PageHeader title={isEdit ? "Edit Action Item" : "New Action Item"} />
      <ActionItemForm record={data} isEdit={isEdit} />
    </>
  );
}
