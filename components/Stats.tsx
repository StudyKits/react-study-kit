const stats = [
  { id: 1, name: "Practice Challenges", value: "200+" },
  { id: 2, name: "Flashcards", value: "1,000+" },
  { id: 3, name: "Interview Questions", value: "100+" },
  { id: 4, name: "System Design Guides", value: "50+" },
];

export default function Stats() {
  return (
    <div className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8" id="stats">
      <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl">
        <h2 className="text-base font-semibold leading-8 text-primary">
          Our track record
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight dark:text-white sm:text-4xl">
          Trusted by thousands of developers worldwide
        </p>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          With a wide array of resources and an active community, React Study
          Kit is the go-to platform for React developers looking to level up
          their skills.
        </p>
      </div>
      <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 dark:text-white sm:mt-20 sm:grid-cols-2 sm:gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="flex flex-col gap-y-3 border-l border-white/10 pl-6"
          >
            <dt className="text-sm leading-6">{stat.name}</dt>
            <dd className="order-first text-3xl font-semibold tracking-tight">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
