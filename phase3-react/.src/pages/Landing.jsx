import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";

const features = [
  { number: "01", title: "Plan Routines", description: "Create workout routines and organize your weekly training schedule." },
  { number: "02", title: "Log Every Set", description: "Record exercises, sets, reps, and weights after every workout." },
  { number: "03", title: "See Progress", description: "Follow your workout history and see your improvements over time." },
];
export default function Landing() {
  return (
    <>
    <a href="#main" className="skip-link">Skip to main content</a>
    <Navbar />
    <main id="main">
        <section className="max-w-6xl mx-auto px-5 py-20
                        grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
                <p className="text-accent font-semibold mb-4">
                    YOUR FITNESS JOURNEY STARTS HERE
                </p>
                <h1 className="energy-bar font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
                    Plan Your Workouts.
                    Track Your Progress.
                </h1>
                <p className="text-lg text-ink-muted mb-8">
                    Build workout routines, log every set, and achieve
                    your fitness goals in one simple place.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/register" className="btn btn-primary h-12 px-7">
                        Create free account
                    </Link>
                    <Link to="/login" className="btn btn-secondary h-12 px-7">
                        Log in
                    </Link>
                </div>
            </div>
            {/* Dashboard Preview */}
            <div className="card shadow-lg">
                <div className="flex justify-between items-center gap-3 mb-6">
                    <div>
                        <h2 className="font-display text-xl font-bold">Dashboard Preview</h2>
                        <p className="text-sm text-ink-muted">
                            Your weekly activity
                        </p>
                    </div>
                    <span className="badge badge-primary">
                        This week
                    </span>
                </div>
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-primary-soft p-4 rounded-xl">
                        <p className="text-sm text-ink-muted">Workouts</p>
                        <p className="font-display text-3xl font-bold text-primary mt-2">
                            4 / 5
                        </p>
                        <p className="text-xs text-success mt-2">
                            On track
                        </p>
                    </div>
                    <div className="bg-accent-soft p-4 rounded-xl">
                        <p className="text-sm text-ink-muted">Current Streak</p>
                        <p className="font-display text-3xl font-bold text-accent mt-2">
                            7 Days
                        </p>
                        <p className="text-xs text-accent mt-2">
                            Keep going!
                        </p>
                    </div>
                </div>
                {/* Progress */}
                <div className="border border-line rounded-xl p-5 mb-5">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold">Weekly Goal</h3>
                        <span className="font-semibold">80%</span>
                    </div>
                    <progress className="progress" value="80" max="100" aria-label="Weekly workout goal">80%</progress>
                    <p className="text-sm text-ink-muted mt-3">
                        4 of 5 weekly workouts completed.
                    </p>
                </div>
                {/* Workout Card */}
                <div className="bg-surface-muted p-4 rounded-xl">
                    <h3 className="font-semibold mb-3">Today's Workout</h3>
                    <div className="flex justify-between items-center gap-3">
                        <div>
                            <p className="font-semibold">Upper Body Strength</p>
                            <p className="text-sm text-ink-muted">
                                6 exercises · 45 minutes
                            </p>
                        </div>
                        <span className="badge badge-primary">
                            Planned
                        </span>
                    </div>
                </div>
            </div>
        </section>
        {/* Features */}
        <section id="features" className="bg-surface py-20">
            <div className="max-w-6xl mx-auto px-5">

                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                        Everything You Need
                    </h2>

                    <p className="text-ink-muted">
                        Simple tools to make your fitness journey easier.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {features.map((feature) => (
                        <FeatureCard key={feature.number} {...feature} />
                    ))}
                </div>
            </div>
        </section>
        {/* How It Works */}
        <section id="how-it-works" className="py-20">
            <div className="max-w-6xl mx-auto px-5">

                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                        How It Works
                    </h2>

                    <p className="text-ink-muted">
                        Get started in three simple steps.
                    </p>
                </div>

                <ol className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    <li className="text-center">
                        <div className="w-14 h-14 bg-primary text-on-primary
                                    rounded-full flex items-center justify-center
                                    font-display text-xl font-bold mx-auto mb-5" aria-hidden="true">
                            1
                        </div>
                        <h3 className="font-display text-xl font-bold mb-3">
                            Create an Account
                        </h3>

                        <p className="text-ink-muted">
                            Register for free to begin your journey.
                        </p>
                    </li>
                    <li className="text-center">
                        <div className="w-14 h-14 bg-primary text-on-primary
                                    rounded-full flex items-center justify-center
                                    font-display text-xl font-bold mx-auto mb-5" aria-hidden="true">
                            2
                        </div>
                        <h3 className="font-display text-xl font-bold mb-3">
                            Plan Your Workouts
                        </h3>
                        <p className="text-ink-muted">
                            Choose exercises and organize your routine.
                        </p>
                    </li>
                    <li className="text-center">
                        <div className="w-14 h-14 bg-primary text-on-primary
                                    rounded-full flex items-center justify-center
                                    font-display text-xl font-bold mx-auto mb-5" aria-hidden="true">
                            3
                        </div>
                        <h3 className="font-display text-xl font-bold mb-3">
                            Track Your Results
                        </h3>
                        <p className="text-ink-muted">
                            Log your workouts and watch your progress.
                        </p>
                    </li>
                </ol>
            </div>
        </section>
        {/* Closing CTA */}
        <section className="bg-primary py-16">
            <div className="max-w-4xl mx-auto px-5 text-center">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-on-primary mb-5">
                    Ready to Reach Your Fitness Goals?
                </h2>
                <p className="text-on-primary mb-8 text-lg">
                    Start planning your workouts and tracking your progress today.
                </p>
                <Link to="/register" className="btn h-12 bg-surface text-ink px-8 font-bold hover:bg-surface-muted">
                    Create Free Account
                </Link>
            </div>
        </section>
    </main>
    <Footer />
    </>
  );
}
