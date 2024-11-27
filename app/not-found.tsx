import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-full place-items-center px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold tracking-tight text-white">404</h1>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Oops! Page not found
          </h2>
        </div>
        <p className="mx-auto mt-6 max-w-md text-base leading-7 text-gray-300">
          The page you&apos;re looking for seems to have wandered off.
          Don&apos;t worry, you can find your way back home.
        </p>
        <div className="mt-10 flex flex-col items-center space-y-4">
          <Link
            href="/"
            className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:scale-105 hover:bg-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            ← Return Home
          </Link>
          <p className="text-sm text-gray-400">
            Need help? Email us at support@reactstudykit.com
          </p>
        </div>
      </div>
    </main>
  );
}
