import ServicesHubPage from '@/components/services/ServicesHubPage';
import { auditPageMetadata } from '@/lib/auditMetadata';

export const metadata = auditPageMetadata('/services');

export default function Page() {
  return <ServicesHubPage />;
}
