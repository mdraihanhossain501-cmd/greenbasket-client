'use client';
import { Store } from 'lucide-react';
import { useMyStore } from '@/hooks/useMyStore';
import { getErrorMessage } from '@/lib/api';
import PageLoader from '@/components/shared/PageLoader';
import EmptyState from '@/components/shared/EmptyState';
import StoreSetup from '@/components/dashboard/StoreSetup';
import { Button } from '@/components/ui/button';

// Shows the store setup form until the manager has a store, then the page content
export default function StoreGate({ children }) {
  const { data: store, isLoading, isError, error, refetch } = useMyStore();

  if (isLoading) return <PageLoader label="Loading your store..." />;
  if (isError) {
    return <EmptyState title="Could not load your store" description={getErrorMessage(error)} action={<Button onClick={() => refetch()}>Try again</Button>} />;
  }
  if (!store) return <StoreSetup />;
  if (!store.isActive) {
    return <EmptyState icon={Store} title="Your store is deactivated" description="An admin has deactivated your store, so it is hidden from customers. Contact support to restore it." />;
  }
  return children;
}
