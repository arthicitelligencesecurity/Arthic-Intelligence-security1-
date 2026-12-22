import { PageShell } from '../components/PageShell';
import { ServicesPage } from '../pages/ServicesPage';
import { mountPage } from './mountPage';

mountPage(
  <PageShell currentPage="services">
    <ServicesPage />
  </PageShell>,
);
