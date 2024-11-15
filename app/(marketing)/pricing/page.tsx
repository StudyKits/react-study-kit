"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";
import { useFeatureFlagEnabled } from "posthog-js/react";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Pricing from "@/components/Pricing";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";

const faqs = [
  {
    id: 1,
    question: "Why is ReactStudyKit's pricing so simple?",
    answer:
      "Because we believe learning should be fun and straightforward! No need to get tangled in complicated pricing schemes when you can have all the learning tools you need with one easy subscription.",
  },
  {
    id: 2,
    question: "What can I learn with ReactStudyKit?",
    answer:
      "Dive into a sea of knowledge with our resources on React, HTML, CSS, and more! Whether you're a newbie or a seasoned pro, we've got something to spark your curiosity and sharpen your skills.",
  },
  {
    id: 3,
    question: "Can I really craft a standout resume with your tools?",
    answer:
      "Absolutely! Our resume-building tools and tips are like magic wands for your career – wave them around and watch your resume transform from blah to wow.",
  },
  {
    id: 4,
    question: "Are the flashcards just for show, or do they actually help?",
    answer:
      "They're the real deal! Our flashcards cover a wide range of topics and are designed to make your learning experience engaging and effective. Whether you're a fan of quick quizzes or deep dives, we've got you covered.",
  },
  {
    id: 5,
    question: "What if I need help or have questions?",
    answer:
      "Our friendly support team is always on standby, ready to assist you. Think of us as your reliable guide through the world of learning, here to provide support whenever you need it.",
  },
  {
    id: 6,
    question: "How does the monthly subscription work?",
    answer:
      "Our monthly subscription is your all-access pass to learning bliss. For just $19.99 a month, you get unlimited access to our resources, tools, and support. It's like having a study buffet – feast on knowledge to your heart's content!",
  },
];

export default function PricingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const flagPricingPage = useFeatureFlagEnabled("pricing-page");

  useEffect(() => {
    if (flagPricingPage === undefined) return; // Still loading

    if (!flagPricingPage) {
      router.push("/");
    } else {
      setLoading(false);
    }
  }, [flagPricingPage, router]);

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-y-2">
        <LoadingSpinner size={50} /> <div>Loading</div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      {/* Pricing */}
      <Pricing />
      {/* FAQs */}
      <div className="mx-auto max-w-7xl rounded-lg px-6 py-16 sm:py-24 lg:px-8">
        <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900 dark:text-white">
          Frequently asked questions
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          Have a different question and can’t find the answer you’re looking
          for? Reach out to our support team by{" "}
          <Button variant="link" className="m-0 p-0 text-base">
            sending us an email
          </Button>{" "}
          and we’ll get back to you as soon as we can.
        </p>
        <div className="mt-20">
          <dl className="space-y-16 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-16 sm:space-y-0 lg:grid-cols-3 lg:gap-x-10">
            {faqs.map((faq) => (
              <div key={faq.id}>
                <dt className="text-base font-semibold leading-7 text-gray-900 dark:text-white">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-base leading-7 text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Footer />
    </div>
  );
}
