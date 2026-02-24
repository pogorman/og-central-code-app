import { HashRouter, Routes, Route } from "react-router-dom";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { AppLayout } from "./components/layout/app-layout";
import { HomePage } from "./pages/home-page";
import { AccountListPage } from "./pages/account-list-page";
import { AccountDetailPage } from "./pages/account-detail-page";
import { ContactListPage } from "./pages/contact-list-page";
import { ContactDetailPage } from "./pages/contact-detail-page";
import { ActionItemListPage } from "./pages/action-item-list-page";
import { ActionItemDetailPage } from "./pages/action-item-detail-page";
import { ProjectListPage } from "./pages/project-list-page";
import { ProjectDetailPage } from "./pages/project-detail-page";
import { IdeaListPage } from "./pages/idea-list-page";
import { IdeaDetailPage } from "./pages/idea-detail-page";

export default function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="accounts" element={<AccountListPage />} />
            <Route path="accounts/:id" element={<AccountDetailPage />} />
            <Route path="contacts" element={<ContactListPage />} />
            <Route path="contacts/:id" element={<ContactDetailPage />} />
            <Route path="action-items" element={<ActionItemListPage />} />
            <Route path="action-items/:id" element={<ActionItemDetailPage />} />
            <Route path="projects" element={<ProjectListPage />} />
            <Route path="projects/:id" element={<ProjectDetailPage />} />
            <Route path="ideas" element={<IdeaListPage />} />
            <Route path="ideas/:id" element={<IdeaDetailPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </FluentProvider>
  );
}
