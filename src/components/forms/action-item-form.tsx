import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { TextField } from "../shared/text-field";
import { TextareaField } from "../shared/textarea-field";
import { DateField } from "../shared/date-field";
import { OptionSetDropdown } from "../shared/option-set-dropdown";
import { LookupField } from "../shared/lookup-field";
import { OwnerField } from "../shared/owner-field";
import { ConfirmDialog } from "../shared/confirm-dialog";
import { ErrorBanner } from "../shared/error-banner";
import { actionItemService } from "../../services/action-item-service";
import { accountService } from "../../services/account-service";
import { useEntityMutation } from "../../hooks/use-entity-mutation";
import {
  TASK_TYPE_LABELS,
  TASK_STATUS_LABELS,
  TASK_PRIORITY_LABELS,
} from "../../types/option-sets";
import type {
  ActionItem,
  ActionItemPayload,
  LookupOption,
} from "../../types/entities";
import type {
  TaskTypeValue,
  TaskStatusValue,
  TaskPriorityValue,
} from "../../types/option-sets";

const useStyles = makeStyles({
  form: {
    padding: "24px 32px",
    maxWidth: "960px",
  },
  twoColumn: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0 24px",
  },
  fullWidth: {
    gridColumn: "1 / -1",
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

interface ActionItemFormProps {
  record?: ActionItem | null;
  isEdit: boolean;
}

export function ActionItemForm({ record, isEdit }: ActionItemFormProps) {
  const styles = useStyles();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [taskType, setTaskType] = useState<TaskTypeValue | null>(null);
  const [customer, setCustomer] = useState<LookupOption | null>(null);
  const [taskStatus, setTaskStatus] = useState<TaskStatusValue | null>(null);
  const [priority, setPriority] = useState<TaskPriorityValue | null>(null);
  const [description, setDescription] = useState("");
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    if (record) {
      setName(record.tdvsp_name ?? "");
      setDate(record.tdvsp_date ? record.tdvsp_date.substring(0, 10) : "");
      setTaskType(record.tdvsp_tasktype);
      setTaskStatus(record.tdvsp_taskstatus);
      setPriority(record.tdvsp_priority);
      setDescription(record.tdvsp_description ?? "");
      if (record._tdvsp_customer_value) {
        setCustomer({
          id: record._tdvsp_customer_value,
          name:
            record[
              "_tdvsp_customer_value@OData.Community.Display.V1.FormattedValue"
            ] ?? "",
        });
      }
    }
  }, [record]);

  const goBack = useCallback(() => navigate("/action-items"), [navigate]);

  const save = useEntityMutation(async () => {
    const payload: ActionItemPayload = {
      tdvsp_name: name,
      tdvsp_date: date || null,
      tdvsp_description: description || null,
      tdvsp_tasktype: taskType,
      tdvsp_taskstatus: taskStatus,
      tdvsp_priority: priority,
    };
    if (customer) {
      payload["tdvsp_Customer@odata.bind"] = `/accounts(${customer.id})`;
    } else {
      payload["tdvsp_Customer@odata.bind"] = null;
    }

    if (isEdit && record) {
      await actionItemService.update(record.tdvsp_actionitemid, payload);
    } else {
      await actionItemService.create(payload);
    }
  }, goBack);

  const del = useEntityMutation(async () => {
    if (record) {
      await actionItemService.remove(record.tdvsp_actionitemid);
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

      <div className={styles.twoColumn}>
        <TextField
          label="Name"
          value={name}
          onChange={setName}
          required
        />

        <DateField
          label="Date"
          value={date}
          onChange={setDate}
        />

        <OptionSetDropdown
          label="Task Type"
          value={taskType}
          onChange={(v) => setTaskType(v as TaskTypeValue | null)}
          options={TASK_TYPE_LABELS}
        />

        <LookupField
          label="Customer"
          value={customer}
          onChange={setCustomer}
          searchFn={accountService.search}
        />

        <OptionSetDropdown
          label="Task Status"
          value={taskStatus}
          onChange={(v) => setTaskStatus(v as TaskStatusValue | null)}
          options={TASK_STATUS_LABELS}
        />

        <OptionSetDropdown
          label="Priority"
          value={priority}
          onChange={(v) => setPriority(v as TaskPriorityValue | null)}
          options={TASK_PRIORITY_LABELS}
        />

        <div className={styles.fullWidth}>
          <TextareaField
            label="Description"
            value={description}
            onChange={setDescription}
            maxLength={5000}
            rows={6}
          />
        </div>

        {isEdit && record && (
          <div className={styles.fullWidth}>
            <OwnerField
              ownerName={
                record[
                  "_ownerid_value@OData.Community.Display.V1.FormattedValue"
                ]
              }
            />
          </div>
        )}
      </div>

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
        title="Delete Action Item"
        message={`Are you sure you want to delete "${name}"? This cannot be undone.`}
        onConfirm={() => del.execute()}
        onCancel={() => setShowDelete(false)}
        isLoading={del.isLoading}
      />
    </form>
  );
}
