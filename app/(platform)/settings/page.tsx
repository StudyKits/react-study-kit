import { UserProfile } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div className="h-screen overflow-auto flex justify-center">
      <UserProfile path="/settings" routing="path" />
    </div>
  );
}
