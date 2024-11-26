import ChallengeActions from "./ChallengeActions";
import ChallengesListButton from "./ChallengesListButton";
import LayoutsButtonGroup from "./LayoutsButtonGroup";

interface FooterProps {}

export default function Footer({}: FooterProps) {
  return (
    <div className="relative flex w-full items-center justify-between">
      <ChallengesListButton btnVariant={"outline"} />
      <LayoutsButtonGroup />
      <ChallengeActions />
    </div>
  );
}
