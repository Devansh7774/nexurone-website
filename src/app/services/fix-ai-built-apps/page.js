import AiDevelopmentServicePage from '@/components/services/AiDevelopmentServicePage';
import { serviceAuditMetadata } from '@/lib/auditMetadata';

export const metadata = serviceAuditMetadata('fix-ai-built-apps');

export default function Page() {
  return <AiDevelopmentServicePage slug="fix-ai-built-apps" />;
}
