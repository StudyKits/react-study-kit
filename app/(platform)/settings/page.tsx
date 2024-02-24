import { UserProfile } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div className="flex h-screen justify-center overflow-auto">
      <UserProfile path="/settings" routing="path" />
    </div>
  );
}
