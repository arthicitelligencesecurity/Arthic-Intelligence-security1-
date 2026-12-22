import { PageShell } from '../components/PageShell';
import { ContactPage } from '../pages/ContactPage';
import { mountPage } from './mountPage';

mountPage(
  <PageShell currentPage="contact">
    <ContactPage />
  </PageShell>,
);
