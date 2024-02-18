import Sidebar from "@/components/Sidebar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex bg-black w-full h-full">
      <Sidebar />
      <div className="w-[calc(100%-48px)]">{children}</div>
    </div>
  );
}
