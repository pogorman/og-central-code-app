import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../components/layout/page-header";
import { ProjectForm } from "../components/forms/project-form";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityRecord } from "../hooks/use-entity-record";
import { projectService } from "../services/project-service";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id !== "new" && !!id;
  const fetchFn = useCallback(
    (recordId: string) => projectService.get(recordId),
    []
  );
  const { data, isLoading, error } = useEntityRecord(fetchFn, isEdit ? id : undefined);

  if (isEdit && isLoading) return <LoadingSpinner />;
  if (isEdit && error) return <ErrorBanner message={error} />;

  return (
    <>
      <PageHeader title={isEdit ? "Edit Project" : "New Project"} />
      <ProjectForm record={data} isEdit={isEdit} />
    </>
  );
}
