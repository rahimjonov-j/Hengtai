import { useEffect } from 'react';
import { setupAnalytics } from '../lib/analytics';
import { flushQueuedLeads } from '../lib/crm';

function AnalyticsScripts() {
  useEffect(() => {
    setupAnalytics();
    flushQueuedLeads();
  }, []);

  return null;
}

export default AnalyticsScripts;
