import AiServicesHubPage from '@/components/services/AiServicesHubPage';
import { serviceAuditMetadata } from '@/lib/auditMetadata';

export const metadata = serviceAuditMetadata('ai');

export default function Page() {
  return <AiServicesHubPage />;
}
