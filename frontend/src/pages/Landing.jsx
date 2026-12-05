import Button from "../components/Button";

const features = [
  { title: "Plan Routines", text: "Create workout routines and organize your weekly training schedule." },
  { title: "Log Every Set", text: "Record exercises, sets, reps, and weights after every workout." },
  { title: "See Progress", text: "Follow your workout history and see your improvements over time." },
];

const steps = [
  { title: "Create an Account", text: "Register for free to begin your journey." },
  { title: "Plan Your Workouts", text: "Choose exercises and organize your routine." },
  { title: "Track Your Results", text: "Log your workouts and watch your progress." },
];

function Preview() {
  return (
    <div className="card shadow-lg">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold">Dashboard Preview</h2>
          <p className="text-sm text-ink-muted">Your weekly activity</p>
        </div>
        <span className="badge badge-primary">This week</span>
      </div>
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-primary-soft p-4">
          <p className="text-sm text-ink-muted">Workouts</p>
          <p className="mt-2 font-display text-3xl font-bold text-primary">4 / 5</p>
          <p className="mt-2 text-xs text-success">On track</p>
        </div>
        <div className="rounded-xl bg-accent-soft p-4">
          <p className="text-sm text-ink-muted">Current Streak</p>
          <p className="mt-2 font-display text-3xl font-bold text-accent">7 Days</p>
          <p className="mt-2 text-xs text-accent">Keep going!</p>
        </div>
      </div>
      <div className="mb-5 rounded-xl border border-line p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">Weekly Goal</h3>
          <span className="font-semibold">80%</span>
        </div>
        <progress className="progress" value="80" max="100" aria-label="Weekly workout goal">80%</progress>
        <p className="mt-3 text-sm text-ink-muted">4 of 5 weekly workouts completed.</p>
      </div>
      <div className="rounded-xl bg-surface-muted p-4">
        <h3 className="mb-3 font-semibold">Today&apos;s Workout</h3>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold">Upper Body Strength</p>
            <p className="text-sm text-ink-muted">6 exercises · 45 minutes</p>
          </div>
          <span className="badge badge-primary">Planned</span>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <p className="mb-4 font-semibold text-accent">YOUR FITNESS JOURNEY STARTS HERE</p>
          <h1 className="energy-bar mb-6 font-display text-4xl leading-tight font-bold md:text-5xl">
            Plan Your Workouts. Track Your Progress.
          </h1>
          <p className="mb-8 text-lg text-ink-muted">
            Build workout routines, log every set, and achieve your fitness goals in one simple place.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button to="/register" className="h-12 px-7">Create free account</Button>
            <Button to="/login" variant="secondary" className="h-12 px-7">Log in</Button>
          </div>
        </div>
        <Preview />
      </section>

      <section id="features" className="scroll-mt-4 bg-surface py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">Everything You Need</h2>
            <p className="text-ink-muted">Simple tools to make your fitness journey easier.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <article key={feature.title} className="rounded-xl border border-line bg-canvas p-7">
                <div
                  className="mb-5 flex size-12 items-center justify-center rounded-lg bg-primary font-display text-xl font-bold text-on-primary"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-3 font-display text-xl font-bold">{feature.title}</h3>
                <p className="text-ink-muted">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-4 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">How It Works</h2>
            <p className="text-ink-muted">Get started in three simple steps.</p>
          </div>
          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="text-center">
                <div
                  className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-primary font-display text-xl font-bold text-on-primary"
                  aria-hidden="true"
                >
                  {index + 1}
                </div>
                <h3 className="mb-3 font-display text-xl font-bold">{step.title}</h3>
                <p className="text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="mb-5 font-display text-3xl font-bold text-on-primary md:text-4xl">
            Ready to Reach Your Fitness Goals?
          </h2>
          <p className="mb-8 text-lg text-on-primary">Start planning your workouts and tracking your progress today.</p>
          <Button to="/register" variant="secondary" className="h-12 border-0 px-8 font-bold">
            Create Free Account
          </Button>
        </div>
      </section>
    </>
  );
}
