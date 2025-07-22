import { Sidebar } from "@/components/dashboard/sidebar";
import { MobileNav } from "@/components/dashboard/mobile-nav";
import { Header } from "@/components/dashboard/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <div className="flex flex-1 flex-col sm:pl-16">
        <Header />
        <main className="flex-1 overflow-auto bg-background p-4 sm:p-6 pb-20 sm:pb-6">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
