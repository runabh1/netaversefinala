
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="p-0 sm:p-6 md:p-8">{children}</div>;
}
