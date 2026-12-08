import { InfoPage } from '@/components/InfoPage';
import { SiteShell } from '@/components/layout/app';
import { NextPageWithLayout } from '@/pages/_app';

const PremiumPage: NextPageWithLayout = () => {
  return <InfoPage title="Premium" description="Premium plans are coming soon." />;
};

PremiumPage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default PremiumPage;
