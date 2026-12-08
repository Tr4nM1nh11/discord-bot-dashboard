import { InfoPage } from '@/components/InfoPage';
import { SiteShell } from '@/components/layout/app';
import { NextPageWithLayout } from '@/pages/_app';

const FeedbackPage: NextPageWithLayout = () => {
  return <InfoPage title="Feedback" description="The feedback form is coming soon." />;
};

FeedbackPage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default FeedbackPage;
