import { PageShell } from '../components/PageShell';
import { CareersPage } from '../pages/CareersPage';
import { mountPage } from './mountPage';

mountPage(
  <PageShell currentPage="careers">
    <CareersPage />
  </PageShell>,
);
