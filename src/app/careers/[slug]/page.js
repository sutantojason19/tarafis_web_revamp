import Link from "next/link";
import Image from "next/image";
import CareerInfoCard from "@/components/CareerInfoCard/CareerInfo";
import { CareerCards } from "@/components/CareerCards/CareerCards";

// ---- TEMP CAREER DATA (replace with DB/API later) ----
const allCareers = [
  {
    title: "Medical Sales Representative",
    heroImage: "/career_card.png",
    summary:
      "As a Medical Sales Representative at Tarafis, you will be the bridge between life-saving medical technology and the healthcare providers who need them. You will identify new opportunities, build lasting partnerships with hospitals, and ensure that our products are utilized to their full potential to improve patient care.",
    slug: "medical-sales-rep",
    location: "Surabaya / Jakarta",
    jobType: "Full Time",
    department: "Sales & Marketing",
    experience: "Mid-Senior Level",
    education: "Bachelor’s Degree",
  },
  {
    title: "Medical Sales Executive",
    heroImage: "/career_card.png",
    summary:
      "Drive sales growth by managing hospital accounts, conducting product demos, and supporting clinical adoption.",
    slug: "medical-sales-executive",
    location: "Jakarta",
    jobType: "Full Time",
    department: "Sales & Marketing",
    experience: "Junior–Mid Level",
    education: "Bachelor’s Degree",
  },
  {
    title: "Regulatory Affairs Specialist",
    heroImage: "/career_card.png",
    summary:
      "Handle product registration, regulatory submissions, and ensure compliance with Indonesian health authorities.",
    slug: "regulatory-affairs-specialist",
    location: "Jakarta",
    jobType: "Contract",
    department: "Regulatory",
    experience: "Mid-Senior Level",
    education: "Pharmacy / Life Science Degree",
  },
  {
    title: "Product Marketing Manager",
    heroImage: "/career_card.png",
    summary:
      "Develop go-to-market strategies, collaborate with sales teams, and manage product positioning across channels.",
    slug: "product-marketing-manager",
    location: "Surabaya",
    jobType: "Full Time",
    department: "Marketing",
    experience: "Senior Level",
    education: "Bachelor’s Degree",
  },
];

function pickMoreJobs({ currentSlug, items, limit = 3 }) {
  return items.filter((j) => j.slug !== currentSlug).slice(0, limit);
}

export default function CareerDetailPage({ params }) {
  const { slug } = params;

  const job = allCareers.find((j) => j.slug === slug) ?? allCareers[0];

  const moreJobs = pickMoreJobs({
    currentSlug: job.slug,
    items: allCareers,
    limit: 3,
  });

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1100px] px-4 pt-10 pb-16">
        {/* Breadcrumb */}
        <div className="text-xs text-gray-500">
          <Link href="/home" className="text-blue-600 hover:underline">
            Home
          </Link>
          <span className="mx-2">›</span>
          <Link href="/careers" className="text-blue-600 hover:underline">
            Careers
          </Link>
          <span className="mx-2">›</span>
          <span className="text-gray-500">{job.title}</span>
        </div>

        {/* Header row */}
        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
          {/* Left: title + hero */}
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight">
              {job.title}
            </h1>

            <div className="mt-6 rounded-2xl bg-white p-4">
              <div className="relative w-full overflow-hidden rounded-xl bg-white">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={job.heroImage}
                    alt={job.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Body copy */}
            <div className="mt-6 text-sm leading-6 text-gray-600">
              <p>{job.summary}</p>

              <h3 className="mt-5 font-semibold text-gray-900">
                What you will do
              </h3>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Identify and develop new business opportunities within assigned territories.</li>
                <li>Conduct product demonstrations and clinical presentations to healthcare professionals.</li>
                <li>Maintain strong, long-term relationships with key opinion leaders and hospital stakeholders.</li>
                <li>Monitor market trends and competitor activities to provide strategic feedback.</li>
                <li>Ensure sales targets are met while maintaining high ethical standards.</li>
              </ul>

              <h3 className="mt-5 font-semibold text-gray-900">
                Who we are looking for
              </h3>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Bachelor’s Degree in Pharmacy, Biology, Nursing, or related fields.</li>
                <li>Minimum 2 years of experience in medical equipment or pharmaceutical sales.</li>
                <li>Strong communication and negotiation skills.</li>
                <li>Goal-oriented with a proven track record of meeting sales targets.</li>
                <li>Possess a valid driver’s license and willing to travel.</li>
              </ul>

              <h3 className="mt-5 font-semibold text-gray-900">Why Join Us</h3>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li>Competitive salary and performance-based incentives.</li>
                <li>Comprehensive health insurance.</li>
                <li>Continuous professional training and certification.</li>
                <li>Clear career path and promotion opportunities.</li>
              </ul>
            </div>
          </div>

          {/* Right: blue info card */}
          <div className="relative">
            <div className="flex justify-end">
              <CareerInfoCard
                title={job.title}
                location={job.location}
                jobType={job.jobType}
                department={job.department}
                experience={job.experience}
                education={job.education}
              />
            </div>
          </div>
        </div>
      </div>

      {/* More Jobs */}
      <section className="bg-[#F5F5F5] py-16">
        <div className="mx-auto max-w-[1100px] px-4">
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            More Jobs
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {moreJobs.map((j) => (
              <CareerCards
                key={j.slug}
                title={j.title}
                location={j.location}
                description={j.summary}
                imageSrc={j.heroImage}
                href={`/careers/${j.slug}`}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
