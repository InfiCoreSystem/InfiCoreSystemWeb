import AdminInbox from "@/components/AdminInbox";

export const metadata = {
  title: "Backend Inbox — InfiCore System",
  description: "View contact form enquiries saved in the InfiCore System backend.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminInbox />;
}
