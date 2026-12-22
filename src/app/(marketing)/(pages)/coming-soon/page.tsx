import StatusPage from "@/app/(marketing)/components/shared/status-page";
import WaitlistForm from "@/app/(marketing)/(pages)/coming-soon/waitlist-form";

export const metadata = {
  title: "Coming soon — Cray Creative",
};

const ComingSoon = () => {
  return (
    <StatusPage
      title={
        <>
          Coming{" "}
          <span className="whitespace-nowrap">
            soo
            <span className="ml-[0.02em] inline-block -scale-x-100">n</span>
          </span>
        </>
      }
      lines={["No spam, ever. We will only email you once, when it drops."]}
    >
      <WaitlistForm />
    </StatusPage>
  );
};

export default ComingSoon;
