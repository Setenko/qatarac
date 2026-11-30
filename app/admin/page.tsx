import type { Metadata } from 'next';
import AdminDashboard from '@/components/AdminDashboard';

export const metadata: Metadata = { title: 'Demo Admin Dashboard', description: 'Local demonstration dashboard for service enquiries.', robots: { index: false, follow: false, nocache: true } };

export default function AdminPage() { return <AdminDashboard/>; }
