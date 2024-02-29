import { CheckIcon } from "@heroicons/react/20/solid";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

const includedFeatures = [
  "Got questions on React, HTML, or CSS? Dive into our huge pile of resources and get all the answers you need.",
  "Crafting your resume? We've got cool tools and tips to help you make it shine.",
  "Flashcards galore! Whether you're into quick quizzes or deep dives, we've got decks for every topic under the sun.",
  "Need a hand? Our friendly support team is always here to help out.",
];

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
      "Our monthly subscription is your all-access pass to learning bliss. For just $9 a month, you get unlimited access to our resources, tools, and support. It's like having a study buffet – feast on knowledge to your heart's content!",
  },
];

export default function PricingPage() {
  return (
    <div>
      <Header />
      {/* Pricing */}
      <div className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl sm:text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Simple no-nonsense pricing
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Ready to boost your learning without all the complicated fine
              print?
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-gray-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none">
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="dark: text-2xl font-bold tracking-tight text-gray-900 text-white">
                Monthly subscription
              </h3>
              <p className="mt-6 text-base leading-7 text-gray-600 dark:text-gray-300">
                Our monthly plan is like your all-access pass to a treasure
                trove of study goodies.
              </p>
              <div className="mt-10 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-indigo-600">
                  Here&apos;s what you get when you join us:
                </h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>
              <ul
                role="list"
                className="mt-8 grid grid-cols-1 gap-4 text-sm leading-6 text-gray-600 dark:text-gray-300 sm:grid-cols-2 sm:gap-6"
              >
                {includedFeatures.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <CheckIcon
                      className="h-6 w-5 flex-none text-indigo-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50 py-10 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center lg:py-16">
                <div className="mx-auto max-w-xs px-8">
                  <p className="text-base font-semibold text-gray-600">
                    Billed monthly
                  </p>
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900">
                      $9
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide text-gray-600">
                      USD
                    </span>
                  </p>
                  <a
                    href="#"
                    className="mt-10 block w-full rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Get access
                  </a>
                  <p className="mt-6 text-xs leading-5 text-gray-600">
                    Think of it as your study buddy in a box - all the perks, no
                    strings attached, and for just a few bucks a month. Because
                    why should learning be a hassle, right?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FAQs */}
      <div className="mx-auto max-w-7xl rounded-lg px-6 py-16 sm:py-24 lg:px-8">
        <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900 dark:text-white">
          Frequently asked questions
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-300">
          Have a different question and can’t find the answer you’re looking
          for? Reach out to our support team by{" "}
          <a
            href="#"
            className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            sending us an email
          </a>{" "}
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
