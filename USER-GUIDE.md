# User Guide

## Overview

OG Central is your hub for managing accounts, contacts, action items, projects, and ideas. It runs inside Power Apps and connects to Dataverse for data storage.

## Navigation

The sidebar on the left provides links to each entity:

- **Home** — Dashboard with cards for each entity
- **Accounts** — Customer and partner organizations
- **Contacts** — People associated with accounts
- **Action Items** — Tasks, to-dos, and follow-ups
- **Projects** — Work containers
- **Ideas** — Innovation concepts

Click any card on the home page or any sidebar link to navigate.

## Working With Records

### Viewing Records

Each entity has a list page showing records in a data table. Click any row to open the detail/edit view.

### Creating Records

Navigate to any entity list, then click the **New** button in the page header. Fill in the form and click **Save**.

### Editing Records

Click a record in the list to open it. Make changes and click **Save**.

### Deleting Records

Open a record, then click **Delete** at the bottom of the form. A confirmation dialog will appear before the record is removed.

## Entity Details

### Accounts

Fields: Name, Revenue, Number of Employees, Primary Contact (lookup to Contacts).

### Contacts

Fields: First Name, Last Name, Job Title, Email, Mobile Phone, Account (lookup).

### Action Items

Fields:
- **Name** — Short description of the task
- **Date** — Due or target date
- **Task Type** — Personal, Work, or Learning
- **Task Status** — Recognized/Pondering, In Progress, Pending Communication, On Hold, Wrapping Up, or Complete
- **Priority** — Top priority, High, Low, or Eh
- **Description** — Detailed notes (up to 5,000 characters)
- **Customer** — Linked account (lookup)

### Projects

Fields: Name, Account (lookup), Description.

### Ideas

Fields: Name, Category (Copilot Studio, Canvas Apps, Model-Driven Apps, Power Automate, Power Pages, Azure, AI General, App General, Other), Description, Account (lookup), Contact (lookup).

## Lookup Fields

Some fields (like Customer on Action Items or Account on Contacts) are lookup fields. Start typing to search for matching records, then select from the dropdown. Clear the field to remove the link.
