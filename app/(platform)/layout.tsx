import Sidebar from "@/components/Sidebar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex size-full bg-black">
      <Sidebar />
      <div className="w-[calc(100%-55px)]">{children}</div>
    </div>
  );
}
