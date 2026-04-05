"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SendIcon, CheckCircleIcon, AlertCircleIcon, LoaderIcon } from "@/components/ui/icons";
import Button from "@/components/ui/Button";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email";
  if (!data.subject.trim()) errors.subject = "Subject is required";
  if (!data.message.trim()) errors.message = "Message is required";
  else if (data.message.trim().length < 20)
    errors.message = "Message must be at least 20 characters";
  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [state, setState] = useState<FormState>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setState("submitting");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setState("success");
  };

  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-[#1F1F1F] p-10 text-center bg-[#0A0A0A]"
      >
        <div className="w-16 h-16 border border-[#BFFF00] flex items-center justify-center mx-auto mb-6">
          <CheckCircleIcon size={32} className="text-[#BFFF00]" />
        </div>
        <h3 className="font-syne text-xl font-bold text-white mb-3">
          Message Sent!
        </h3>
        <p className="text-[#A0A0A0] font-inter text-sm">
          Thanks for reaching out. I&apos;ll get back to you within 24–48 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      {/* Name */}
      <div className="flex flex-col gap-2">
        <label className="font-syne text-xs font-semibold uppercase tracking-widest text-[#A0A0A0]">
          Name <span className="text-[#BFFF00]">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your full name"
          className={`w-full bg-[#0A0A0A] border px-4 py-3 text-white font-inter text-sm placeholder:text-[#3A3A3A] focus:outline-none focus:border-[#BFFF00] transition-colors duration-200 ${
            errors.name ? "border-red-500" : "border-[#1F1F1F]"
          }`}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <span id="name-error" className="flex items-center gap-1 text-red-400 text-xs font-inter">
            <AlertCircleIcon size={12} /> {errors.name}
          </span>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label className="font-syne text-xs font-semibold uppercase tracking-widest text-[#A0A0A0]">
          Email <span className="text-[#BFFF00]">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="your@email.com"
          className={`w-full bg-[#0A0A0A] border px-4 py-3 text-white font-inter text-sm placeholder:text-[#3A3A3A] focus:outline-none focus:border-[#BFFF00] transition-colors duration-200 ${
            errors.email ? "border-red-500" : "border-[#1F1F1F]"
          }`}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <span id="email-error" className="flex items-center gap-1 text-red-400 text-xs font-inter">
            <AlertCircleIcon size={12} /> {errors.email}
          </span>
        )}
      </div>

      {/* Subject */}
      <div className="flex flex-col gap-2">
        <label className="font-syne text-xs font-semibold uppercase tracking-widest text-[#A0A0A0]">
          Subject <span className="text-[#BFFF00]">*</span>
        </label>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          placeholder="What's this about?"
          className={`w-full bg-[#0A0A0A] border px-4 py-3 text-white font-inter text-sm placeholder:text-[#3A3A3A] focus:outline-none focus:border-[#BFFF00] transition-colors duration-200 ${
            errors.subject ? "border-red-500" : "border-[#1F1F1F]"
          }`}
          aria-describedby={errors.subject ? "subject-error" : undefined}
        />
        {errors.subject && (
          <span id="subject-error" className="flex items-center gap-1 text-red-400 text-xs font-inter">
            <AlertCircleIcon size={12} /> {errors.subject}
          </span>
        )}
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label className="font-syne text-xs font-semibold uppercase tracking-widest text-[#A0A0A0]">
          Message <span className="text-[#BFFF00]">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your project..."
          rows={6}
          className={`w-full bg-[#0A0A0A] border px-4 py-3 text-white font-inter text-sm placeholder:text-[#3A3A3A] focus:outline-none focus:border-[#BFFF00] transition-colors duration-200 resize-none ${
            errors.message ? "border-red-500" : "border-[#1F1F1F]"
          }`}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <span id="message-error" className="flex items-center gap-1 text-red-400 text-xs font-inter">
            <AlertCircleIcon size={12} /> {errors.message}
          </span>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={state === "submitting"}
        className="w-full sm:w-auto"
      >
        {state === "submitting" ? (
          <>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <LoaderIcon size={16} />
            </motion.span>
            Sending...
          </>
        ) : (
          <>
            Send Message
            <SendIcon size={16} />
          </>
        )}
      </Button>
    </form>
  );
}
