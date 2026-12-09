import type { Metadata } from "next";
import { Journey } from "@/components/Journey";

export const metadata: Metadata = { title: "Community Poll · Questline" };

export default function BuildPage() {
  return <Journey />;
}
