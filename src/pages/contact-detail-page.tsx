import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../components/layout/page-header";
import { ContactForm } from "../components/forms/contact-form";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityRecord } from "../hooks/use-entity-record";
import { contactService } from "../services/contact-service";

export function ContactDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = id !== "new" && !!id;
  const fetchFn = useCallback((recordId: string) => contactService.get(recordId), []);
  const { data, isLoading, error } = useEntityRecord(fetchFn, isEdit ? id : undefined);

  if (isEdit && isLoading) return <LoadingSpinner />;
  if (isEdit && error) return <ErrorBanner message={error} />;

  return (
    <>
      <PageHeader title={isEdit ? "Edit Contact" : "New Contact"} />
      <ContactForm record={data} isEdit={isEdit} />
    </>
  );
}
