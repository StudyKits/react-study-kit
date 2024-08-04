import Sidebar from "@/components/Sidebar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Sidebar />
      <main className="h-[calc(100vh-56px)] lg:h-screen lg:pl-14">
        {children}
      </main>
    </>
  );
}
