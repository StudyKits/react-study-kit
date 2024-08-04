import { Dispatch, SetStateAction } from "react";

import ChallengeActions from "./ChallengeActions";
import ChallengesListButton from "./ChallengesListButton";

interface FooterProps {
  setIsSaveProgressDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Footer({ setIsSaveProgressDialogOpen }: FooterProps) {
  return (
    <div className="relative flex w-full items-center justify-between">
      <ChallengesListButton />
      <ChallengeActions
        setIsSaveProgressDialogOpen={setIsSaveProgressDialogOpen}
      />
    </div>
  );
}
