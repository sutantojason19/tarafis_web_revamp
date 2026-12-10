"use client";

import Image from "next/image";
import Button from "@/components/UI/Button";
import Link from "next/link";
import ApplicationProcess from "@/components/ApplicationProcess/ApplicationProcess";
import { useState } from "react";
import Modal from "@/components/FormModal/Modal";
import BulletInput from "@/components/BulletInput/BulletInput";
import Dropdown from "@/components/Dropdown/Dropdown";

import { useSession } from "next-auth/react";

// Currently unused because job listings are disabled
// import { CareerCards } from "@/components/CareerCards/CareerCards";

const EMPLOYMENT_TYPES = [
  { value: "full_time", label: "Full Time" },
  { value: "part_time", label: "Part Time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
];

const DEPARTMENTS = [
  { value: "sales_marketing", label: "Sales & Marketing" },
  { value: "engineering", label: "Engineering" },
  { value: "operations", label: "Operations" },
  { value: "finance", label: "Finance" },
];

const SENIORITY = [
  { value: "junior", label: "Junior" },
  { value: "mid", label: "Mid" },
  { value: "senior", label: "Senior" },
  { value: "manager", label: "Manager" },
];

const EDUCATION = [
  { value: "high_school", label: "High School" },
  { value: "diploma", label: "Diploma" },
  { value: "bachelor", label: "Bachelor’s Degree" },
  { value: "master", label: "Master’s Degree" },
  { value: "phd", label: "PhD" },
];

export default function CareerPage() {
  const [open, setOpen] = useState(false);
  const [responsibilities, setResponsibilities] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [benefits, setBenefits] = useState([]);
  const [employmentType, setEmploymentType] = useState("");
  const [department, setDepartment] = useState("");
  const [seniorityLevel, setSeniorityLevel] = useState("");
  const [educationLevel, setEducationLevel] = useState("");

  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";

  return (
    <main className="w-full min-w-0 font-sans">

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section
        className="
          relative w-full
          flex flex-col items-center justify-center
          min-h-[420px] sm:min-h-[480px]
          lg:min-h-[594px]
          bg-cover bg-center bg-no-repeat
          px-4 sm:px-6 lg:px-8
          py-12 md:py-16
          text-center
        "
        style={{
          backgroundImage: "url('/career_hero.png')",
        }}
      >
        <div
          className="
            relative z-10
            w-full min-w-0
            max-w-6xl mx-auto
          "
        >
          {/* Hero Heading */}
          <h1
            className="
              font-bold text-white
              tracking-tight leading-tight
              text-3xl sm:text-4xl
              md:text-5xl lg:text-6xl
              xl:text-[64px]
            "
          >
            <span className="block">
              Join Our Mission to Elevate
            </span>

            <span className="block">
              Healthcare.
            </span>
          </h1>

          {/* Hero Description */}
          <p
            className="
              mt-4 md:mt-6
              text-white font-normal
              text-sm sm:text-base lg:text-lg
              leading-relaxed
              max-w-3xl mx-auto
            "
          >
            At Tarafis, we don’t just distribute medical
            equipment; we deliver hope and health across
            Indonesia. Build your career with a team that
            values innovation, integrity, and impact.
          </p>
        </div>
      </section>

      {/* ==========================================
          RECRUITMENT SECTION
      ========================================== */}

      <section
        className="
          w-full bg-[#F5F5F5]
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div
          className="
            max-w-6xl mx-auto
            flex flex-col items-center
            text-center
            gap-5 md:gap-6
          "
        >
          {/* Section Heading */}

          {/* Previous heading:
          <h2 className="text-black text-3xl md:text-4xl">
            Current Openings
          </h2>
          */}

          <h2
            className="
              text-black font-semibold
              text-2xl sm:text-3xl md:text-4xl
              leading-tight
            "
          >
            Build Your Career With Tarafis
          </h2>

          {/* Recruitment Description */}
          <p
            className="
              text-gray-600 font-normal
              text-sm sm:text-base md:text-lg
              leading-relaxed
              max-w-2xl
            "
          >
            Join a team dedicated to advancing healthcare
            through innovative medical technologies and
            solutions. We are always interested in
            connecting with passionate and talented
            individuals.
          </p>

          {/* Application Button */}
          <Link
            href="/contacts"
            className="
              inline-flex items-center justify-center
              w-full max-w-sm sm:w-auto
              min-h-12
              bg-[#FFC526] hover:bg-[#F0B515]
              text-gray-900
              text-sm sm:text-base
              font-medium
              px-6 py-3
              rounded-full
              transition-colors duration-200
            "
          >
            Submit Your Application
          </Link>

          {/* Supporting Text */}
          <p
            className="
              text-xs sm:text-sm
              text-gray-500 text-center
              leading-relaxed
            "
          >
            Explore future career opportunities with our team.
          </p>

          {/* ==========================================
              ADD JOB BUTTON - CURRENTLY DISABLED
          ========================================== */}

          {/* 
          {isLoggedIn && (
            <Button
              onClick={() => setOpen(true)}
              className="
                w-full sm:w-auto
                rounded-xl bg-blue-600
                px-6 sm:px-10 py-3 sm:py-4
                text-white font-medium
                shadow hover:bg-blue-700
              "
            >
              Add Job
            </Button>
          )}
          */}

        </div>
      </section>

      {/* ==========================================
          ADD JOB MODAL
          Retained for future use
      ========================================== */}

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
      >
        <div className="w-full min-w-0 text-left">

          <h2 className="text-xl md:text-2xl font-bold">
            Add Job
          </h2>

          <form className="mt-4 space-y-4">

            {/* Job Name */}
            <input
              type="text"
              placeholder="Job Name"
              className="
                w-full min-w-0
                rounded-lg border
                p-3 text-base
              "
            />

            {/* Location */}
            <input
              type="text"
              placeholder="Location"
              className="
                w-full min-w-0
                rounded-lg border
                p-3 text-base
              "
            />

            {/* Card Image */}
            <div className="w-full min-w-0 space-y-2">
              <label
                htmlFor="job-image"
                className="block text-sm font-medium"
              >
                Card Image
              </label>

              <input
                id="job-image"
                type="file"
                className="
                  block w-full min-w-0
                  rounded-lg border
                  p-2 text-sm
                "
              />
            </div>

            {/* Description */}
            <textarea
              placeholder="Description"
              rows={4}
              className="
                w-full min-w-0
                resize-y rounded-lg border
                p-3 text-base
              "
            />

            {/* Responsibilities */}
            <BulletInput
              label="What you will do"
              value={responsibilities}
              onChange={setResponsibilities}
            />

            {/* Requirements */}
            <BulletInput
              label="Who we are looking for"
              value={requirements}
              onChange={setRequirements}
            />

            {/* Benefits */}
            <BulletInput
              label="Why Join Us"
              value={benefits}
              onChange={setBenefits}
            />

            {/* Responsive Dropdown Grid */}
            <div
              className="
                grid grid-cols-1 sm:grid-cols-2
                gap-4
              "
            >
              <div className="w-full min-w-0">
                <Dropdown
                  label="Employment Type"
                  items={EMPLOYMENT_TYPES}
                  value={employmentType}
                  onChange={setEmploymentType}
                  placeholder="Choose type"
                />
              </div>

              <div className="w-full min-w-0">
                <Dropdown
                  label="Department"
                  items={DEPARTMENTS}
                  value={department}
                  onChange={setDepartment}
                  placeholder="Choose type"
                />
              </div>

              <div className="w-full min-w-0">
                <Dropdown
                  label="Work Experience"
                  items={SENIORITY}
                  value={seniorityLevel}
                  onChange={setSeniorityLevel}
                  placeholder="Choose type"
                />
              </div>

              <div className="w-full min-w-0">
                <Dropdown
                  label="Education"
                  items={EDUCATION}
                  value={educationLevel}
                  onChange={setEducationLevel}
                  placeholder="Choose type"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="
                w-full min-h-12
                rounded-lg bg-blue-600
                px-4 py-3
                text-white font-medium
                hover:bg-blue-700
                transition-colors
              "
            >
              Submit
            </button>

          </form>
        </div>
      </Modal>

      {/* ==========================================
          APPLICATION PROCESS SECTION
      ========================================== */}

      <section
        className="
          w-full bg-white
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div
          className="
            max-w-6xl mx-auto
            grid grid-cols-1 lg:grid-cols-2
            items-center
            gap-8 md:gap-10 xl:gap-12
          "
        >
          {/* Application Image */}
          <div
            className="
              flex justify-center
              w-full min-w-0
              max-w-[580px] mx-auto
            "
          >
            <Image
              width={580}
              height={350}
              src="/app_process.png"
              alt="Application process"
              sizes="
                (max-width: 639px) 100vw,
                (max-width: 1023px) 580px,
                50vw
              "
              className="
                w-full h-auto
                max-w-[580px]
                object-contain
              "
            />
          </div>

          {/* Application Process Component */}
          <div
            className="
              w-full min-w-0
              flex justify-center
              max-w-[580px] mx-auto
              text-center
            "
          >
            <ApplicationProcess />
          </div>
        </div>
      </section>

    </main>
  );
}