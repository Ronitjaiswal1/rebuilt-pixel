import { Check, ServiceIcon } from "@/components/ui/icons";

/**
 * Hero illustration: what a grounded AI assistant looks like. It is labelled
 * "Illustration" and shows no invented metrics: just the pattern we build
 * (answer from your documents, cite the source, test before launch).
 */
const pipeline = ["Your documents", "Retrieval", "Answer + citation", "Tested before launch"];

export function AiConsole() {
  return (
    <figure className="relative m-0 mx-auto w-full max-w-[560px] sm:pb-16">
      <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-lg">
        {/* Window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-sunken px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden>
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-accent" />
          </div>
          <p className="flex items-center gap-2 text-step--2 font-semibold">
            <ServiceIcon name="spark" size={16} />
            Support assistant
          </p>
          <span className="tag-concept">Illustration</span>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {/* Question */}
          <div className="ml-auto max-w-[85%] rounded-md rounded-br-none bg-ink px-4 py-3 text-step--1 text-bg">
            Can a customer return an opened item after 20 days?
          </div>

          {/* Answer */}
          <div className="max-w-[92%] rounded-md rounded-bl-none border border-line bg-bg px-4 py-3 text-step--1">
            <p>
              Yes, within 30 days, as long as all original parts are included. Opened electronics get a store credit
              rather than a refund.
            </p>
            <p className="mt-3 flex flex-wrap gap-2">
              <span className="chip text-step--2">Source: Returns policy, section 4.2</span>
              <span className="chip text-step--2">Source: Electronics FAQ</span>
            </p>
          </div>

          {/* Guardrail */}
          <div className="flex items-start gap-3 rounded-md border border-dashed border-line-strong px-4 py-3 text-step--2 text-muted">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
              <Check size={12} />
            </span>
            <span>If the answer isn&apos;t in your documents, it says so and hands the question to a person.</span>
          </div>
        </div>

        {/* Pipeline */}
        <ol className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4" aria-label="How it works">
          {pipeline.map((step, i) => (
            <li key={step} className="bg-surface px-3 py-3">
              <span className="num block text-step--2 text-accent-text">0{i + 1}</span>
              <span className="block text-step--2 font-semibold leading-snug">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Stack chip */}
      <div
        className="fade-up absolute bottom-0 right-3 hidden items-center gap-3 rounded-md border border-line bg-surface/95 p-3 shadow-md backdrop-blur sm:flex"
        style={{ ["--delay" as string]: "900ms" }}
        aria-hidden
      >
        <span className="grid size-9 place-items-center rounded-full bg-sunken text-ink">
          <ServiceIcon name="cloud" size={18} />
        </span>
        <span className="text-step--2 leading-snug">
          <span className="block font-semibold">Ships with tests and CI</span>
          <span className="text-muted">Docker · GitHub Actions</span>
        </span>
      </div>
    </figure>
  );
}
