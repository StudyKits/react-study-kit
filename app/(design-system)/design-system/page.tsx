import { Button } from "@/components/ui/button";

export default function DesignSystemPage() {
  // Button
  const buttonVariants = (
    <div className="flex p-2">
      <div className="flex-1 text-center justify-center">Button</div>
      <div className="flex-1">
        <Button variant="default">default</Button>
        <Button variant="destructive">destructive</Button>
        <Button variant="outline">outline</Button>
        <Button variant="secondary">secondary</Button>
        <Button variant="ghost">ghost</Button>
        <Button variant="link">link</Button>
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="font-bold text-xl text-center mb-10">Design System</h1>
      <div className="flex flex-col mb-10">
        <h2>Typography</h2>
        <div className="ml-4">
          <p className="text-sm">The quick brown fox ... text-sm</p>
          <p className="text-base">The quick brown fox ...text-base</p>
          <p className="text-lg">The quick brown fox ... text-lg</p>
          <p className="text-xl">The quick brown fox ... text-xl</p>
          <p className="text-2xl">The quick brown fox ... text-2xl</p>
        </div>
      </div>
      <div className="flex flex-col mb-10">
        <h2 className="text-lg">Colors</h2>
      </div>
      <div className="flex flex-col mb-10">
        <h2 className="text-lg">Components</h2>
        {buttonVariants}
      </div>
    </div>
  );
}
