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
import { contactService } from "../../services/contact-service";
import { accountService } from "../../services/account-service";
import { useEntityMutation } from "../../hooks/use-entity-mutation";
import type { Contact, ContactPayload, LookupOption } from "../../types/entities";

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

interface ContactFormProps {
  record?: Contact | null;
  isEdit: boolean;
}

export function ContactForm({ record, isEdit }: ContactFormProps) {
  const styles = useStyles();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [account, setAccount] = useState<LookupOption | null>(null);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    if (record) {
      setFirstName(record.firstname ?? "");
      setLastName(record.lastname ?? "");
      setJobTitle(record.jobtitle ?? "");
      setEmail(record.emailaddress1 ?? "");
      setMobile(record.mobilephone ?? "");
      if (record._parentcustomerid_value) {
        setAccount({
          id: record._parentcustomerid_value,
          name:
            record[
              "_parentcustomerid_value@OData.Community.Display.V1.FormattedValue"
            ] ?? "",
        });
      }
    }
  }, [record]);

  const goBack = useCallback(() => navigate("/contacts"), [navigate]);

  const save = useEntityMutation(async () => {
    const payload: ContactPayload = {
      firstname: firstName || null,
      lastname: lastName,
      jobtitle: jobTitle || null,
      emailaddress1: email || null,
      mobilephone: mobile || null,
    };
    if (account) {
      payload["parentcustomerid_account@odata.bind"] = `/accounts(${account.id})`;
    } else {
      payload["parentcustomerid_account@odata.bind"] = null;
    }

    if (isEdit && record) {
      await contactService.update(record.contactid, payload);
    } else {
      await contactService.create(payload);
    }
  }, goBack);

  const del = useEntityMutation(async () => {
    if (record) {
      await contactService.remove(record.contactid);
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
        label="First Name"
        value={firstName}
        onChange={setFirstName}
      />

      <TextField
        label="Last Name"
        value={lastName}
        onChange={setLastName}
        required
      />

      <TextField
        label="Job Title"
        value={jobTitle}
        onChange={setJobTitle}
      />

      <TextField
        label="Email"
        value={email}
        onChange={setEmail}
        type="email"
      />

      <TextField
        label="Mobile Phone"
        value={mobile}
        onChange={setMobile}
        type="tel"
      />

      <LookupField
        label="Account"
        value={account}
        onChange={setAccount}
        searchFn={accountService.search}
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
        <Button appearance="primary" type="submit" disabled={save.isLoading || !lastName}>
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
        title="Delete Contact"
        message={`Are you sure you want to delete "${record?.fullname}"? This cannot be undone.`}
        onConfirm={() => del.execute()}
        onCancel={() => setShowDelete(false)}
        isLoading={del.isLoading}
      />
    </form>
  );
}
