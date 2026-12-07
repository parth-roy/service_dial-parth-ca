import type { Metadata } from "next";
import StatusCheckClient from "@/components/ip/StatusCheckClient";

export const metadata: Metadata = {
  title: "Trademark Application Status Check & e-Register Router (India)",
  description:
    "Check IP India trademark application status, understand Formalities Chk Pass, Marked for Exam, Objected (Sec 9/11 30-day rule), and Opposed deadlines.",
  alternates: {
    canonical: "https://servicedialtm.com/ip-services/tools/status-check",
  },
};

export default function StatusCheckPage() {
  return <StatusCheckClient />;
}
