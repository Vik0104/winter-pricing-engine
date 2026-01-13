"use client";
import { useParams } from "next/navigation";
import EmailInbox from "@/components/email-inbox";
import { AccordionDemo } from "@/components/accordion-demo";
export default function ProblemPage() {
  const { workspaceId } = useParams();
  return (
    <div>
      <EmailInbox />
      {/* <AccordionDemo /> */}
    </div>
  );
}
