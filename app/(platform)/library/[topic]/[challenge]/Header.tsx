import { Breadcrumbs } from "./Breadcrumbs";
import LayoutsButtonGroup from "./LayoutsButtonGroup";

interface HeaderProps {}

export default function Header({}: HeaderProps) {
  return (
    <div className="relative flex w-full items-center justify-between">
      <Breadcrumbs />
      <LayoutsButtonGroup />
    </div>
  );
}
