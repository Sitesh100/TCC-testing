import { ConfirmBookForm } from "@/components/modules/confirm-book/confirm-book-form";
import { Metadata } from "next";
// import { useSearchParams } from "next/navigation";

export const metadata: Metadata = {
  title: "Confirm Your Booking - The Compassion Collaborative",
  description:
    "Confirm your therapy session booking by providing accurate information. Complete your appointment scheduling with The Compassion Collaborative.",
  keywords:
    "confirm booking, therapy appointment confirmation, mental health booking, session confirmation",
  openGraph: {
    title: "Confirm Your Booking - The Compassion Collaborative",
    description:
      "Confirm your therapy session booking by providing accurate information. Complete your appointment scheduling with The Compassion Collaborative.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Confirm Your Booking - The Compassion Collaborative",
    description:
      "Confirm your therapy session booking by providing accurate information. Complete your appointment scheduling with The Compassion Collaborative.",
  },
};
type IConfirmBookProps = {
  searchParams: Promise<{
    therapistId?: string;
  }>;
};
const ConfirmBook = async ({ searchParams }: IConfirmBookProps) => {
  const params = await searchParams;
  const therapistId = params.therapistId;
  return (
    <>
      <div className="support-groups w-full bg-[#F1E0FF] pt-24 md:pt-[200px] pb-11 md:pb-[84px] flex flex-col items-center gap-8 relative overflow-hidden">
        <div className="relative z-10 text-center">
          <h2 className="md:text-[54px] md:mb-4 mb-1 text-3xl  font-bold  text-secondary animate-fade-in-up">
            Confirm your Booking
          </h2>
          <p
            className="md:text-[24px] text-sm text-accent font-semibold text-center max-w-2xl mx-auto leading-tight animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            Book a virtual session with any therapist from anywhere, or visit us
            in person.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full  py-12">
        <div className="max-w-full w-[1260px]  md:px-0 px-4 mx-auto">
          <h3 className="md:text-[30px] text-[18px] font-semibold mb-8 text-center">
            Fill the form with correct information to confirm booking
          </h3>
          <ConfirmBookForm therapistId={therapistId} />
        </div>
      </div>
    </>
  );
};

export default ConfirmBook;
