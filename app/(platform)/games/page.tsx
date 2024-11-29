import Link from "next/link";

export default function GamesPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-5xl font-bold text-white">Programming Games</h1>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Link href="/games/code-puzzle" className="group block">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-white/15 hover:shadow-xl">
            <h2 className="mb-4 text-3xl font-bold text-white/90 group-hover:text-white">
              Code Puzzle
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-gray-300">
              Test your problem-solving skills by arranging code blocks in the
              correct order to solve programming challenges.
            </p>
            <button className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600">
              Start Puzzle
            </button>
          </div>
        </Link>

        <Link href="/games/find-the-bug" className="group block">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-white/15 hover:shadow-xl">
            <h2 className="mb-4 text-3xl font-bold text-white/90 group-hover:text-white">
              Find the Bug
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-gray-300">
              Sharpen your debugging skills by identifying and fixing bugs in
              code snippets. How many can you spot?
            </p>
            <button className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600">
              Start Debugging
            </button>
          </div>
        </Link>
      </div>
    </div>
  );
}
