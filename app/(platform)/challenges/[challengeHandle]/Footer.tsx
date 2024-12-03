import ChallengeActions from "./ChallengeActions";
import ChallengesListButton from "./ChallengesListButton";
import CircuitButtonGroup from "./CircuitButtonGroup";
import LayoutsButtonGroup from "./LayoutsButtonGroup";

interface FooterProps {}

export default function Footer({}: FooterProps) {
  return (
    <div className="relative mt-4 grid w-full grid-cols-3 items-center">
      <div className="flex items-center gap-2">
        <LayoutsButtonGroup />
        <ChallengesListButton btnVariant={"outline"} />
      </div>
      <div className="flex justify-center">
        <CircuitButtonGroup />
      </div>
      <div className="flex justify-end">
        <ChallengeActions />
      </div>
    </div>
  );
}
