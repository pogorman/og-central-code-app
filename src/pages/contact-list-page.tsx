import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { makeStyles } from "@fluentui/react-components";
import { PageHeader } from "../components/layout/page-header";
import { EntityDataTable, type ColumnDef } from "../components/shared/entity-data-table";
import { LoadingSpinner } from "../components/shared/loading-spinner";
import { ErrorBanner } from "../components/shared/error-banner";
import { useEntityList } from "../hooks/use-entity-list";
import { contactService } from "../services/contact-service";
import type { Contact } from "../types/entities";

const useStyles = makeStyles({
  content: {
    padding: "16px 32px",
  },
});

const columns: ColumnDef<Contact>[] = [
  {
    key: "fullname",
    label: "Full Name",
    width: "200px",
    render: (item) => item.fullname,
  },
  {
    key: "emailaddress1",
    label: "Email",
    render: (item) => item.emailaddress1 ?? "",
  },
  {
    key: "mobilephone",
    label: "Mobile Phone",
    render: (item) => item.mobilephone ?? "",
  },
  {
    key: "account",
    label: "Account",
    render: (item) =>
      item[
        "_parentcustomerid_value@OData.Community.Display.V1.FormattedValue"
      ] ?? "",
  },
];

export function ContactListPage() {
  const styles = useStyles();
  const navigate = useNavigate();
  const listFn = useCallback(() => contactService.list(), []);
  const { data, isLoading, error, refetch } = useEntityList(listFn);

  return (
    <>
      <PageHeader
        title="Contacts"
        onNew={() => navigate("/contacts/new")}
        newLabel="New Contact"
      />
      <div className={styles.content}>
        {isLoading && <LoadingSpinner />}
        {error && <ErrorBanner message={error} onRetry={refetch} />}
        {!isLoading && !error && (
          <EntityDataTable
            columns={columns}
            items={data}
            getRowKey={(item) => item.contactid}
            onRowClick={(item) => navigate(`/contacts/${item.contactid}`)}
          />
        )}
      </div>
    </>
  );
}
