import PageHeader from '@/components/dashboard/PageHeader';
import ProfileForm from '@/components/dashboard/ProfileForm';

export default function ProfilePage() {
  return (
    <>
      <PageHeader title="Profile" description="Manage your personal details and password." />
      <ProfileForm />
    </>
  );
}
