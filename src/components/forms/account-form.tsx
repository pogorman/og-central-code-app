import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { TextField } from "../shared/text-field";
import { LookupField } from "../shared/lookup-field";
import { OwnerField } from "../shared/owner-field";
import { ConfirmDialog } from "../shared/confirm-dialog";
import { ErrorBanner } from "../shared/error-banner";
import { accountService } from "../../services/account-service";
import { contactService } from "../../services/contact-service";
import { useEntityMutation } from "../../hooks/use-entity-mutation";
import type { Account, AccountPayload, LookupOption } from "../../types/entities";

const useStyles = makeStyles({
  form: {
    padding: "24px 32px",
    maxWidth: "640px",
  },
  actions: {
    display: "flex",
    gap: "8px",
    marginTop: "24px",
    paddingTop: "16px",
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  spacer: {
    flex: 1,
  },
});

interface AccountFormProps {
  record?: Account | null;
  isEdit: boolean;
}

export function AccountForm({ record, isEdit }: AccountFormProps) {
  const styles = useStyles();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [revenue, setRevenue] = useState("");
  const [employees, setEmployees] = useState("");
  const [primaryContact, setPrimaryContact] = useState<LookupOption | null>(null);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    if (record) {
      setName(record.name ?? "");
      setRevenue(record.revenue != null ? String(record.revenue) : "");
      setEmployees(
        record.numberofemployees != null
          ? String(record.numberofemployees)
          : ""
      );
      if (record._primarycontactid_value) {
        setPrimaryContact({
          id: record._primarycontactid_value,
          name:
            record[
              "_primarycontactid_value@OData.Community.Display.V1.FormattedValue"
            ] ?? "",
        });
      }
    }
  }, [record]);

  const goBack = useCallback(() => navigate("/accounts"), [navigate]);

  const save = useEntityMutation(async () => {
    const payload: AccountPayload = {
      name,
      revenue: revenue ? Number(revenue) : null,
      numberofemployees: employees ? Number(employees) : null,
    };
    if (primaryContact) {
      payload["primarycontactid@odata.bind"] = `/contacts(${primaryContact.id})`;
    } else {
      payload["primarycontactid@odata.bind"] = null;
    }

    if (isEdit && record) {
      await accountService.update(record.accountid, payload);
    } else {
      await accountService.create(payload);
    }
  }, goBack);

  const del = useEntityMutation(async () => {
    if (record) {
      await accountService.remove(record.accountid);
    }
  }, goBack);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    save.execute();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {save.error && <ErrorBanner message={save.error} />}
      {del.error && <ErrorBanner message={del.error} />}

      <TextField
        label="Account Name"
        value={name}
        onChange={setName}
        required
      />

      <TextField
        label="Annual Revenue"
        value={revenue}
        onChange={setRevenue}
        type="number"
      />

      <TextField
        label="Number of Employees"
        value={employees}
        onChange={setEmployees}
        type="number"
      />

      <LookupField
        label="Primary Contact"
        value={primaryContact}
        onChange={setPrimaryContact}
        searchFn={contactService.search}
      />

      {isEdit && record && (
        <OwnerField
          ownerName={
            record[
              "_ownerid_value@OData.Community.Display.V1.FormattedValue"
            ]
          }
        />
      )}

      <div className={styles.actions}>
        <Button appearance="primary" type="submit" disabled={save.isLoading || !name}>
          {save.isLoading ? "Saving..." : "Save"}
        </Button>
        <Button appearance="secondary" onClick={goBack} disabled={save.isLoading}>
          Cancel
        </Button>
        <div className={styles.spacer} />
        {isEdit && (
          <Button
            appearance="secondary"
            onClick={() => setShowDelete(true)}
            disabled={save.isLoading || del.isLoading}
          >
            Delete
          </Button>
        )}
      </div>

      <ConfirmDialog
        open={showDelete}
        title="Delete Account"
        message={`Are you sure you want to delete "${name}"? This cannot be undone.`}
        onConfirm={() => del.execute()}
        onCancel={() => setShowDelete(false)}
        isLoading={del.isLoading}
      />
    </form>
  );
}
