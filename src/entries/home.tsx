import { PageShell } from '../components/PageShell';
import { HomePage } from '../pages/HomePage';
import { mountPage } from './mountPage';

mountPage(
  <PageShell currentPage="home">
    <HomePage />
  </PageShell>,
);
