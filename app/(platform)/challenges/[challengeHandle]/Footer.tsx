import ChallengeActions from "./ChallengeActions";
import ChallengesListButton from "./ChallengesListButton";
import CircuitButtonGroup from "./CircuitButtonGroup";
import LayoutsButtonGroup from "./LayoutsButtonGroup";

interface FooterProps {}

export default function Footer({}: FooterProps) {
  return (
    <div className="relative flex w-full items-center justify-between">
      <CircuitButtonGroup />
      <ChallengesListButton btnVariant={"outline"} />
      <LayoutsButtonGroup />
      <ChallengeActions />
    </div>
  );
}
