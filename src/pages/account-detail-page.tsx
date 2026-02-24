import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../components/layout/page-header";
import { AccountForm } from "../components/forms/account-form";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityRecord } from "../hooks/use-entity-record";
import { accountService } from "../services/account-service";

export function AccountDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id !== "new" && !!id;
  const fetchFn = useCallback((recordId: string) => accountService.get(recordId), []);
  const { data, isLoading, error } = useEntityRecord(fetchFn, isEdit ? id : undefined);

  if (isEdit && isLoading) return <LoadingSpinner />;
  if (isEdit && error) return <ErrorBanner message={error} />;

  return (
    <>
      <PageHeader title={isEdit ? "Edit Account" : "New Account"} />
      <AccountForm record={data} isEdit={isEdit} />
    </>
  );
}
