import { redirect } from 'next/navigation';

// This page is a placeholder to redirect users based on their role.
// In a real app, you'd have logic here to check the user's role
// and redirect them to the appropriate dashboard.
export default function DashboardPage() {
  // For this example, we'll just redirect to the student dashboard.
  redirect('/dashboard/student');
}
