import type { Metadata } from "next";
import ThankYouClient from "@/components/ThankYouClient";

export const metadata: Metadata = {
  title: "Thank You | Insignia Living",
  description:
    "Your enquiry has been received by the Insignia Living design studio in Whitefield, Bangalore.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ThankYouPage() {
  return <ThankYouClient />;
}
