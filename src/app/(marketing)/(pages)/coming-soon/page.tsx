import StatusPage from "@/app/(marketing)/components/shared/status-page";

export const metadata = { title: "Coming soon — Cray Creative" };

const ComingSoon = () => {
  return (
    <StatusPage
      title={
        <>
          Coming{" "}
          <span className="whitespace-nowrap">
            soo<span className="inline-block ml-[0.02em] -scale-x-100">n</span>
          </span>
        </>
      }
      lines={["No spam, ever. We will only email you once, when it drops."]}
    >
      <form className="mt-4 flex w-full max-w-2xl flex-col gap-3">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:border-b sm:border-foreground/30 sm:transition-colors sm:focus-within:border-foreground">
          <label className="w-full border-b border-foreground/30 transition-colors focus-within:border-foreground sm:flex-1 sm:border-0">
            <span className="sr-only">Email</span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Your email"
              className="w-full bg-transparent pb-3 pt-2 text-center text-lg sm:text-left outline-none placeholder:text-foreground/35"
            />
          </label>
          <button
            type="submit"
            className="shrink-0 pt-2 text-lg sm:pb-3 underline underline-offset-2 transition-opacity hover:opacity-60"
          >
            Join the waitlist
          </button>
        </div>
      </form>
    </StatusPage>
  );
};

export default ComingSoon;
