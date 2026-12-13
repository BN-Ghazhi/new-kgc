"use server";

import { appendToSheet, cell, type SheetRow } from "./sheets";
import { branches } from "@/data/branches";
import { churchInfo } from "@/data/site";

/**
 * Form-handling server actions.
 *
 * - Prayer requests are not handled here: PrayerForm sends them over
 *   WhatsApp click-to-chat instead.
 * - Contact messages, event registrations, new member forms, ministry
 *   sign-ups and testimonies are saved to the church's
 *   Google Sheet (see lib/sheets.ts). If the sheet isn't set up yet, or
 *   saving fails, the action returns a WhatsApp click-to-chat link with the
 *   details pre-written, and the form hands the visitor over to WhatsApp.
 *
 * The newsletter signup below is still a mock (no form on the site uses it
 * yet): it simulates a network delay and returns a success response.
 * Replace it with a real integration if a signup form is added. Options:
 *
 *  - Formspree: POST the form data to your Formspree endpoint URL.
 *  - Resend: use the Resend Node SDK to email submissions to the office.
 *  - Supabase: insert a row into a table using the Supabase JS client.
 *  - Firebase: write a document to Firestore using the Admin SDK.
 *
 * Example (Resend):
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: "Kingdom Grace Chapel <noreply@yourdomain.org>",
 *     to: "info@yourdomain.org",
 *     subject: "New Prayer Request",
 *     text: JSON.stringify(data, null, 2),
 *   });
 */

export type ActionResult = {
  success: boolean;
  message: string;
  /** Set when the submission must be finished on WhatsApp instead. */
  whatsappUrl?: string;
};

function branchName(slug: unknown): string {
  return branches.find((b) => b.slug === slug)?.name ?? cell(slug);
}

/** Fallback when the sheet can't take the submission: hand it to WhatsApp. */
function whatsAppFallback(title: string, row: SheetRow): ActionResult {
  const lines = Object.entries(row)
    .filter(([, value]) => value)
    .map(([key, value]) => `*${key}:* ${value}`);
  const text = [`*${title} — Kingdom Grace Chapel website*`, "", ...lines].join("\n");
  return {
    success: false,
    message: "Please send your details on WhatsApp.",
    whatsappUrl: `${churchInfo.contact.whatsappLink}?text=${encodeURIComponent(text)}`,
  };
}

async function simulateSubmission(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 600));
}

export async function submitContactForm(
  data: Record<string, unknown>
): Promise<ActionResult> {
  const row: SheetRow = {
    "Full Name": cell(data.fullName),
    Email: cell(data.email),
    Phone: cell(data.phone),
    Subject: cell(data.subject),
    Message: cell(data.message),
  };
  if (!(await appendToSheet("Contact Messages", row))) {
    return whatsAppFallback("Contact Message", row);
  }
  return {
    success: true,
    message: "Thank you for reaching out. Our team will respond shortly.",
  };
}

export async function submitNewMemberForm(
  data: Record<string, unknown>
): Promise<ActionResult> {
  const row: SheetRow = {
    "Full Name": cell(data.fullName),
    "Date of Birth": cell(data.dateOfBirth),
    Gender: cell(data.gender),
    Phone: cell(data.phone),
    Email: cell(data.email),
    Address: cell(data.address),
    "Preferred Branch": branchName(data.preferredBranch),
    "Membership Status": cell(data.membershipStatus),
    "Ministry Interests": cell(data.ministryInterests),
    "Prayer Needs": cell(data.prayerNeeds),
  };
  if (!(await appendToSheet("Membership", row))) {
    return whatsAppFallback("New Member Form", row);
  }
  return {
    success: true,
    message:
      "Welcome to the family! A member of our team will be in touch soon.",
  };
}

export async function submitEventRegistration(
  data: Record<string, unknown>
): Promise<ActionResult> {
  const row: SheetRow = {
    Event: cell(data.eventTitle),
    "Full Name": cell(data.fullName),
    Email: cell(data.email),
    Phone: cell(data.phone),
    Branch: branchName(data.branch),
    Attendees: cell(data.attendees),
    Notes: cell(data.notes),
  };
  if (!(await appendToSheet("Event Registrations", row))) {
    return whatsAppFallback("Event Registration", row);
  }
  return {
    success: true,
    message: "You're registered! We look forward to seeing you there.",
  };
}

export async function submitTestimony(
  data: Record<string, unknown>
): Promise<ActionResult> {
  const row: SheetRow = {
    "Full Name": cell(data.fullName),
    Email: cell(data.email),
    Phone: cell(data.phone),
    Testimony: cell(data.testimony),
    "Permission to Publish": data.permissionToPublish ? "Yes" : "No",
    "Publish Anonymously": data.anonymous ? "Yes" : "No",
  };
  if (!(await appendToSheet("Testimonies", row))) {
    return whatsAppFallback("Testimony", row);
  }
  return {
    success: true,
    message:
      "Thank you for sharing what God has done. Praise the Lord!",
  };
}

export async function submitMinistryJoin(
  data: Record<string, unknown>
): Promise<ActionResult> {
  const row: SheetRow = {
    Ministry: cell(data.ministryName),
    "Full Name": cell(data.fullName),
    Email: cell(data.email),
    Phone: cell(data.phone),
    Message: cell(data.message),
  };
  if (!(await appendToSheet("Ministry Sign-ups", row))) {
    return whatsAppFallback("Join a Ministry", row);
  }
  return {
    success: true,
    message: "Thank you! A ministry leader will reach out to you soon.",
  };
}

export async function submitNewsletterSignup(
  data: Record<string, unknown>
): Promise<ActionResult> {
  await simulateSubmission();
  console.log("[mock] Newsletter signup submitted:", data);
  // TODO: connect to Formspree / Resend / Supabase / Firebase here.
  return {
    success: true,
    message: "You're subscribed! Watch your inbox for updates.",
  };
}
