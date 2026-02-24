# OG Central — User Guide

## Getting Started

OG Central is a web app for managing your Accounts, Contacts, Action Items, Projects, and Ideas — all stored in Dataverse.

### Navigation

The left sidebar provides access to all sections:

- **Home** — Dashboard with quick-access cards to each section
- **Accounts** — Companies, organizations, and partners
- **Contacts** — People associated with your accounts
- **Action Items** — Tasks, to-dos, and follow-ups
- **Projects** — Work organized by project
- **Ideas** — Innovation concepts and brainstorms

Click any sidebar item to navigate to its list view. The active section is highlighted.

---

## Common Operations

### Viewing Records

Click a sidebar item (e.g., "Accounts") to see all records in a table. Columns vary by entity. Click any row to open the record for editing.

### Creating a Record

1. Navigate to the entity list (e.g., Accounts)
2. Click the **"New [Entity]"** button in the top-right
3. Fill in the required fields (marked with a red asterisk)
4. Click **Save**

### Editing a Record

1. Navigate to the entity list
2. Click the row you want to edit
3. Modify fields as needed
4. Click **Save** to apply changes, or **Cancel** to discard

### Deleting a Record

1. Open a record for editing
2. Click the **Delete** button (bottom-right of the form)
3. Confirm the deletion in the dialog

---

## Entity Field Reference

### Account

| Field | Description | Required |
|---|---|---|
| Account Name | The name of the company or organization | Yes |
| Annual Revenue | Revenue in USD | No |
| Number of Employees | Headcount | No |
| Primary Contact | Link to a Contact record (search by name) | No |

### Contact

| Field | Description | Required |
|---|---|---|
| First Name | Contact's first name | No |
| Last Name | Contact's last name | Yes |
| Job Title | Role or position | No |
| Email | Email address | No |
| Mobile Phone | Mobile number | No |
| Account | Link to an Account record (search by name) | No |

### Action Item

| Field | Description | Required |
|---|---|---|
| Name | Short description of the task | Yes |
| Date | Due or target date | No |
| Task Type | Personal or Work | No |
| Customer | Link to an Account record | No |
| Task Status | Current status (see options below) | No |
| Priority | Urgency level (see options below) | No |
| Description | Detailed notes (up to 5,000 characters) | No |

**Task Status Options:**
- Recognized/Pondering
- In Progress
- Pending Communication
- On Hold
- Wrapping Up
- Complete

**Priority Options:**
- Top priority... no kidding!
- High... next in line after top priority...
- Low... but on deck for sure
- Eh... Get to it when you can

### Project

| Field | Description | Required |
|---|---|---|
| Name | Project name | Yes |
| Account | Link to an Account record | No |
| Description | Project details (up to 2,000 characters) | No |

### Idea

| Field | Description | Required |
|---|---|---|
| Name | Idea title | Yes |
| Category | Technology category (see options below) | No |
| Description | Idea details (up to 2,000 characters) | No |
| Account | Link to an Account record | No |
| Contact | Link to a Contact record | No |

**Category Options:**
- Copilot Studio
- Canvas Apps
- Model-Driven Apps
- Power Automate
- Power Pages
- Azure
- AI General
- App General
- Other

---

## Lookup Fields

Lookup fields (Account, Contact, Primary Contact) let you link records together. To use them:

1. Start typing in the lookup field (at least 2 characters)
2. A dropdown appears with matching records
3. Click a result to select it
4. To clear a lookup, click the clear (X) button

---

## Owner Field

In edit mode, each record shows an **Owner** field. This is read-only — ownership is managed by the Power Platform administrator. The owner is the user or team responsible for the record.
