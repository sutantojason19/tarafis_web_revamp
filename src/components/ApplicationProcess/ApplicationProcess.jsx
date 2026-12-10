export default function ApplicationProcess() {
  const steps = [
    { number: 1, title: "Application", text: "Submit your CV through our portal or email." },
    { number: 2, title: "Screening", text: "Our HR team reviews your profile and experience." },
    {
      number: 3,
      title: "Interview",
      text: "A chance for us to get to know you and for you to learn more about Tarafis.",
    },
    { number: 4, title: "Hiring", text: "Welcome to the team!" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        Application Process
      </h2>

      {/* Wrapper for line + steps */}
      <div className="relative pl-10 md:pl-16">
        {/* Vertical dotted line */}
        <div className="absolute left-5 md:left-7 top-0 bottom-0 border-l-2 border-dotted border-blue-500" />

        {/* Steps */}
        <div className="flex flex-col gap-10 relative z-10">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start gap-4 md:gap-8">
              {/* Number bubble */}
              <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-semibold">
                {step.number}
              </div>

              {/* Text content */}
              <div className="text-left">
                <h3 className="font-semibold text-lg md:text-xl mb-1">
                  {step.title}
                </h3>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed max-w-xl">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
