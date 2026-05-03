import { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[320px] sm:w-[360px]">
      <div className="absolute -inset-6 rounded-[3rem] bg-gradient-hero opacity-20 blur-2xl" />
      <div className="relative rounded-[2.75rem] bg-foreground/90 p-3 shadow-glow">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-background h-[640px]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 h-6 w-32 rounded-b-2xl bg-foreground/90" />
          <div className="h-full w-full overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
}
