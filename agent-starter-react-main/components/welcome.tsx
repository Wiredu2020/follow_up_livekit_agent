import { Button } from "@/components/ui/button";

interface WelcomeProps {
  disabled: boolean;
  startButtonText: string;
  onStartCall: () => void;
}

export const Welcome = ({
  disabled,
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<"div"> & WelcomeProps) => {
  return (
    <div
      ref={ref}
      inert={disabled}
      className="fixed inset-0 z-10 overflow-y-auto bg-blue-50 text-gray-800"
    >
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
          Meet Reva – Your AI Health Companion
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          Reva checks in on your well-being, reminds you about medications,
          and supports you in managing your health—all through simple,
          friendly conversations.
        </p>
        <div className="mt-6 flex gap-4">
          <Button
            variant="default"
            size="lg"
            onClick={onStartCall}
            className="w-48 rounded-2xl bg-blue-600 text-white shadow-lg hover:bg-blue-500"
          >
            {startButtonText}
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-48 rounded-2xl border-blue-600 text-blue-600 hover:bg-blue-100"
          >
            Learn More
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section id = "features" className="px-6 py-16 bg-white">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-900">
          Features
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto">
          <div className="p-6 bg-blue-50 rounded-2xl shadow-sm">
            <h3 className="font-semibold text-lg text-blue-800">
              🩺 Daily Health Check-ups
            </h3>
            <p className="mt-2 text-gray-600">
              Quick, guided conversations to track your health.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded-2xl shadow-sm">
            <h3 className="font-semibold text-lg text-blue-800">
              💊 Medication Reminders
            </h3>
            <p className="mt-2 text-gray-600">
              Never miss a dose again.
            </p>
          </div>
          <div className="p-6 bg-blue-50 rounded-2xl shadow-sm">
            <h3 className="font-semibold text-lg text-blue-800">
              📈 Progress Tracking
            </h3>
            <p className="mt-2 text-gray-600">
              View trends in your health over time.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 py-16 bg-blue-50">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-900">
          How It Works
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto">
          <div className="text-center">
            <p className="text-3xl">👤</p>
            <h3 className="mt-2 font-semibold">Sign Up</h3>
            <p className="text-sm text-gray-600">Create an account</p>
          </div>
          <div className="text-center">
            <p className="text-3xl">📞</p>
            <h3 className="mt-2 font-semibold">Connect with Reva</h3>
            <p className="text-sm text-gray-600">Receive calls or voice check-ins</p>
          </div>
          <div className="text-center">
            <p className="text-3xl">📅</p>
            <h3 className="mt-2 font-semibold">Stay on Track</h3>
            <p className="text-sm text-gray-600">Get reminders and updates</p>
          </div>
          <div className="text-center">
            <p className="text-3xl">📤</p>
            <h3 className="mt-2 font-semibold">Share Reports</h3>
            <p className="text-sm text-gray-600">Download or share with your doctor</p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="px-6 py-16 bg-white">
        <blockquote className="max-w-3xl mx-auto text-center text-xl italic text-gray-700">
          “Reva helps me stay on top of my meds without stress.”  
          <span className="block mt-2 text-gray-500 text-sm">– Patient, 67</span>
        </blockquote>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-blue-600 text-center text-white">
        <h2 className="text-3xl font-bold">
          Your Health, Your Ally – Reva’s Here for You.
        </h2>
        <Button
          size="lg"
          onClick={onStartCall}
          className="mt-6 w-48 rounded-2xl bg-white text-blue-700 shadow-lg hover:bg-gray-100"
        >
          Get Started
        </Button>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 bg-blue-900 text-gray-200 text-center text-sm">
        <p>
          Built for healthcare professionals and patients.  
          Learn more at{" "}
          <a
            href="https://www.medirevs.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold hover:text-white"
          >
            medirevs.com
          </a>
        </p>
        <p className="mt-2 text-xs">
          Reva is an AI medical assistant and does not replace professional medical advice.
          Always consult a doctor for medical concerns.
        </p>
      </footer>
    </div>
  );
};
