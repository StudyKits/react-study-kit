import { NewsSection } from "./components/news-section";

export const metadata = {
  title: "React Ecosystem News | ReactStudyKit",
  description:
    "Stay up-to-date with the latest news from the React ecosystem, including React, Next.js, JavaScript, HTML, and CSS.",
};

export default function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-4xl font-bold">React News</h1>
      <p className="mb-8 text-xl text-muted-foreground">
        Stay informed about the latest developments in React, Next.js,
        JavaScript, and web development.
      </p>
      <NewsSection />
    </div>
  );
}
