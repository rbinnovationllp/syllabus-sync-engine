import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { aiEbookCatalogue } from "@/lib/ai-ebook-catalogue";
export const Route = createFileRoute("/")({ component: Home });
function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
        <Link to="/" className="text-xl font-bold">
          Syllabus Synk
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-6">
          <a href="#features">AI learning</a>
          <a href="#classes">Classes 3–12</a>
          <a href="#ebooks">AI e-books</a>
          <Link to="/ai-education-premium">Plans</Link>
          <Link to="/dashboard">School workspace</Link>
          <Button asChild>
            <Link to="/auth" search={{ invite: undefined, redirect: "/dashboard" }}>
              Sign in
            </Link>
          </Button>
        </nav>
      </header>
      <main>
        <section className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-semibold text-violet-700">
            TEACHER-LED · AGE-APPROPRIATE · AI EDUCATION
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Syllabus Synk — AI Classes and AI Curriculum Platform for Schools, Classes 3–12.
          </h1>
          <p className="mt-8 max-w-3xl text-xl text-slate-600">
            Helping schools introduce age-appropriate AI education from Class 3 to Class 12 —
            starting in India and designed to expand across Asia.
          </p>
          <p className="mt-4 max-w-3xl text-base font-medium text-slate-700">
            Plan your school’s AI syllabus and schedule AI classes across the term.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link to="/onboarding">Start your school workspace</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/ai-education-premium">Explore AI class plans</Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-slate-600">
            English and Hindi lesson support. Practical activities, including no-device options.
          </p>
        </section>
        <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-2">
          <article className="rounded-2xl bg-slate-950 p-8 text-white">
            <p className="text-sm font-semibold tracking-widest text-violet-300">AI CLASSES</p>
            <h2 className="mt-3 text-3xl font-bold">AI Classes — Classes 3–12</h2>
            <p className="mt-4 max-w-lg text-slate-300">
              Teacher-led AI syllabus planning, class scheduling and practical learning support for
              your school.
            </p>
            <Button asChild variant="secondary" className="mt-6">
              <Link to="/ai-education-premium">Explore AI education</Link>
            </Button>
          </article>
          <article className="rounded-2xl border border-violet-200 bg-violet-50 p-8">
            <p className="text-sm font-semibold tracking-widest text-violet-700">AI E-BOOK SERIES</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">AI E-Books for Classes 3–12</h2>
            <p className="mt-4 max-w-lg text-slate-700">
              Explore class-by-class AI e-books with practical activities and projects for
              students, teachers, and schools.
            </p>
            <Button asChild className="mt-6">
              <a href="#ebooks">Browse e-books</a>
            </Button>
          </article>
        </section>
        <section id="features" className="bg-slate-950 px-6 py-16 text-white">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold">From AI curiosity to classroom learning</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                [
                  "AI curriculum",
                  "Draft class-specific annual AI learning plans and build a progression appropriate to your learners.",
                ],
                [
                  "Teacher preparation",
                  "Prepare weekly AI lessons, classroom activities and learning checks in English or Hindi.",
                ],
                [
                  "School coordination",
                  "School administrators manage AI class subscriptions and teacher access in one workspace.",
                ],
              ].map(([title, body]) => (
                <Link
                  to="/ai-education-premium"
                  key={title}
                  className="rounded-xl border border-slate-700 p-6 hover:bg-slate-900 focus-visible:outline"
                >
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="my-4 text-slate-300">{body}</p>
                  <span className="text-violet-300">Open AI Classes →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section id="classes" className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold">A learning path for every stage</h2>
          <div className="my-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Classes 3–4",
                "Unplugged logic, sequencing, smart technology and safe guided exploration.",
              ],
              [
                "Classes 5–6",
                "Data, instructions, algorithms and responsible technology experiments.",
              ],
              [
                "Classes 7–8",
                "Learning models, limitations, supervised generative-AI literacy and projects.",
              ],
              [
                "Classes 9–12",
                "Python, data analysis, AI projects, ethics and supervised innovation.",
              ],
            ].map(([title, body]) => (
              <article key={title} className="rounded-xl border p-6">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-3 text-slate-600">{body}</p>
              </article>
            ))}
          </div>
          <p>
            These are supplementary learning pathways. Generated plans are drafts for teacher
            review. Board approval, external certification and automatic compliance are not claimed.
          </p>
        </section>
        <section id="ebooks" className="bg-slate-50 px-6 py-16" aria-labelledby="ebooks-heading">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold tracking-widest text-violet-700">AI E-BOOK SERIES</p>
            <h2 id="ebooks-heading" className="mt-3 text-3xl font-bold">
              Class-by-class AI e-books
            </h2>
            <p className="mt-4 max-w-3xl text-slate-600">
              Find the planned AI learning companion for each class. Purchase buttons appear only
              after the relevant listing or direct RBIL purchase page has been confirmed.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {aiEbookCatalogue.map((book) => (
                <article
                  key={book.classNumber}
                  className="flex min-h-72 flex-col rounded-2xl border bg-white p-5 shadow-sm"
                >
                  {book.coverImageUrl ? (
                    <img
                      src={book.coverImageUrl}
                      alt={`Cover for ${book.title}`}
                      className="mb-4 aspect-[3/4] w-full rounded-lg object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="mb-4 flex aspect-[3/4] items-end rounded-lg bg-gradient-to-br from-violet-700 via-indigo-600 to-sky-500 p-4 text-2xl font-bold text-white"
                    >
                      Class {book.classNumber}
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-slate-950">{book.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{book.description}</p>
                  <div className="mt-auto space-y-2 pt-5">
                    {book.kindleUrl ? (
                      <Button asChild variant="outline" className="w-full">
                        <a href={book.kindleUrl} target="_blank" rel="noreferrer">
                          Buy on Amazon Kindle
                        </a>
                      </Button>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="flex min-h-10 items-center justify-center rounded-md border border-slate-200 bg-slate-100 px-3 text-center text-sm font-medium text-slate-500"
                      >
                        Coming soon on Kindle
                      </span>
                    )}
                    {book.directPurchaseUrl ? (
                      <Button asChild className="w-full">
                        <a href={book.directPurchaseUrl}>Buy directly from RBIL</a>
                      </Button>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="flex min-h-10 items-center justify-center rounded-md border border-slate-200 bg-slate-100 px-3 text-center text-sm font-medium text-slate-500"
                      >
                        Direct purchase coming soon
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-violet-50 px-6 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold">Bring AI learning to your school</h2>
            <p className="my-4">
              Sign in to see available class packages, current pricing and trial eligibility. Ask
              Synk AI can help you navigate AI classes.
            </p>
            <Button asChild>
              <Link to="/ai-education-premium">View packages and subscriptions</Link>
            </Button>
            <p className="mt-5">
              For a school demonstration,{" "}
              <a
                className="underline"
                href="mailto:admin@syllabus-synk.in?subject=AI%20Classes%20demonstration"
              >
                email our team
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap gap-6 px-6 py-10">
        <span>Syllabus Synk · Rashi Bhartiya Innovation LLP</span>
        <Link to="/terms">Terms</Link>
        <Link to="/partners">Partners</Link>
        <a href="mailto:admin@syllabus-synk.in">Support</a>
      </footer>
    </div>
  );
}
