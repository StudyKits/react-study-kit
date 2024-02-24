import Sidebar from "@/components/Sidebar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full w-full bg-black">
      <Sidebar />
      <div className="w-[calc(100%-48px)]">{children}</div>
    </div>
  );
}
