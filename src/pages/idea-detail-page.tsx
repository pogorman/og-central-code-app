import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../components/layout/page-header";
import { IdeaForm } from "../components/forms/idea-form";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityRecord } from "../hooks/use-entity-record";
import { ideaService } from "../services/idea-service";

export function IdeaDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id !== "new" && !!id;
  const fetchFn = useCallback(
    (recordId: string) => ideaService.get(recordId),
    []
  );
  const { data, isLoading, error } = useEntityRecord(fetchFn, isEdit ? id : undefined);

  if (isEdit && isLoading) return <LoadingSpinner />;
  if (isEdit && error) return <ErrorBanner message={error} />;

  return (
    <>
      <PageHeader title={isEdit ? "Edit Idea" : "New Idea"} />
      <IdeaForm record={data} isEdit={isEdit} />
    </>
  );
}
