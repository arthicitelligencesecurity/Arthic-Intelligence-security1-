import { PageShell } from './components/PageShell';
import { HomePage } from './pages/HomePage';

export default function App() {
  return (
    <PageShell currentPage="home">
      <HomePage />
    </PageShell>
  );
}
