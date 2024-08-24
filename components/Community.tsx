import { joinDiscord, joinReddit } from "@/lib/constants";

import SVGIcon from "./SVGIcon";

export default function Community() {
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold leading-8 text-white">
          Join one of our communities to level up with other React enthusiasts!
        </h2>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-1 items-center justify-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-2 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <a
            href={joinReddit}
            target={"_blank"}
            className="flex flex-col items-center"
          >
            <SVGIcon name="reddit" />
            <span className="mt-2 text-sm text-muted-foreground">Reddit</span>
          </a>
          <a
            href={joinDiscord}
            target={"_blank"}
            className="flex flex-col items-center"
          >
            <SVGIcon name="discord" />
            <span className="mt-2 text-sm text-muted-foreground">Discord</span>
          </a>
        </div>
      </div>
    </div>
  );
}
