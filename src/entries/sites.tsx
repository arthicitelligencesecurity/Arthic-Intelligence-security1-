import { PageShell } from '../components/PageShell';
import { SitesPage } from '../pages/SitesPage';
import { mountPage } from './mountPage';

mountPage(
  <PageShell currentPage="sites">
    <SitesPage />
  </PageShell>,
);
