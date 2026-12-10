"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "../UI/Button";
export function ContactSection() {
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    content: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to send");
      }

      alert("Message sent successfully!");
      setForm({ name: "", email: "", subject: "", content: "" });
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };


  return (
    <div className="flex-1 flex flex-col gap-6">
      {/* Heading */}
      <div>
        <h2 className="text-black font-extrabold text-4xl md:text-5xl leading-tight">
          Send Us a Message
        </h2>
      </div>

      <p className="text-base text-gray-700 max-w-xl decoration-1">
        Fill out the form below, and our representative will get back to you
        within 24 hours.
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-col gap-4 max-w-2xl"
      >
        {/* Name + Email row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-[12px] bg-[#F5F5F5] px-5 py-4 text-base text-black outline-none border border-transparent focus:border-black/10"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-[12px] bg-[#F5F5F5] px-5 py-4 text-base text-black outline-none border border-transparent focus:border-black/10"
          />
        </div>

        {/* Subject */}
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          className="w-full rounded-[12px] bg-[#F5F5F5] px-5 py-4 text-base text-black outline-none border border-transparent focus:border-black/10"
        />

        {/* Content */}
        <textarea
          name="content"
          placeholder="Content"
          value={form.content}
          onChange={handleChange}
          rows={6}
          className="w-full rounded-[12px] bg-[#F5F5F5] px-5 py-4 text-base text-black outline-none border border-transparent focus:border-black/10 resize-none"
        />

        {/* Left-aligned button */}
        <div className="mt-4 flex justify-start">
          <Button type="submit" variant="yellow" className="px-10 py-3 rounded-full">
            Send Now
          </Button>
        </div>
      </form>
    </div>
  );
}
