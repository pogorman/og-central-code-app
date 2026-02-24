import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { TextField } from "../shared/text-field";
import { TextareaField } from "../shared/textarea-field";
import { LookupField } from "../shared/lookup-field";
import { OwnerField } from "../shared/owner-field";
import { ConfirmDialog } from "../shared/confirm-dialog";
import { ErrorBanner } from "../shared/error-banner";
import { projectService } from "../../services/project-service";
import { accountService } from "../../services/account-service";
import { useEntityMutation } from "../../hooks/use-entity-mutation";
import type { Project, ProjectPayload, LookupOption } from "../../types/entities";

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

interface ProjectFormProps {
  record?: Project | null;
  isEdit: boolean;
}

export function ProjectForm({ record, isEdit }: ProjectFormProps) {
  const styles = useStyles();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [account, setAccount] = useState<LookupOption | null>(null);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    if (record) {
      setName(record.tdvsp_name ?? "");
      setDescription(record.tdvsp_description ?? "");
      if (record._tdvsp_account_value) {
        setAccount({
          id: record._tdvsp_account_value,
          name:
            record[
              "_tdvsp_account_value@OData.Community.Display.V1.FormattedValue"
            ] ?? "",
        });
      }
    }
  }, [record]);

  const goBack = useCallback(() => navigate("/projects"), [navigate]);

  const save = useEntityMutation(async () => {
    const payload: ProjectPayload = {
      tdvsp_name: name,
      tdvsp_description: description || null,
    };
    if (account) {
      payload["tdvsp_Account@odata.bind"] = `/accounts(${account.id})`;
    } else {
      payload["tdvsp_Account@odata.bind"] = null;
    }

    if (isEdit && record) {
      await projectService.update(record.tdvsp_projectid, payload);
    } else {
      await projectService.create(payload);
    }
  }, goBack);

  const del = useEntityMutation(async () => {
    if (record) {
      await projectService.remove(record.tdvsp_projectid);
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
        label="Name"
        value={name}
        onChange={setName}
        required
      />

      <LookupField
        label="Account"
        value={account}
        onChange={setAccount}
        searchFn={accountService.search}
      />

      <TextareaField
        label="Description"
        value={description}
        onChange={setDescription}
        maxLength={2000}
        rows={5}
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
        title="Delete Project"
        message={`Are you sure you want to delete "${name}"? This cannot be undone.`}
        onConfirm={() => del.execute()}
        onCancel={() => setShowDelete(false)}
        isLoading={del.isLoading}
      />
    </form>
  );
}
