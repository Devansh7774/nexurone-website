import AiDevelopmentServicePage from '@/components/services/AiDevelopmentServicePage';
import { serviceAuditMetadata } from '@/lib/auditMetadata';

export const metadata = serviceAuditMetadata('ai-assisted-delivery');

export default function Page() {
  return <AiDevelopmentServicePage slug="ai-assisted-delivery" />;
}
