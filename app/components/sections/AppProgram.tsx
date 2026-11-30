import { appProgram } from '@/lib/content';
import { Mark } from '../brand/Logo';
import Button from '../ui/Button';
import SectionHeader from '../ui/SectionHeader';
import { delay } from '../ui/motion';

// Dorsa's self-guided program. It sits on paper (like Reviews) so it reads as its
// own offer rather than a third 1:1 coaching option; sign-up happens on Everfit.
export default function AppProgram() {
  return (
    <section id="program" aria-labelledby="program-title" className="on-paper section bg-paper text-ink">
      <div className="shell">
        <SectionHeader
          index="03"
          eyebrow={appProgram.eyebrow}
          title={
            <span id="program-title">
              {appProgram.title} <span className="accent">{appProgram.titleAccent}</span>
            </span>
          }
          intro={appProgram.intro}
          split
        />

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 lg:pr-8">
            <h3 className="label text-ink/50" data-reveal>
              {appProgram.splitTitle}
            </h3>
            <ol className="mt-6 border-t border-ink/12">
              {appProgram.split.map((day, i) => (
                <li
                  key={day}
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-2 border-b border-ink/12 py-5 sm:grid-cols-[4.5rem_1fr] sm:py-6"
                  data-reveal
                  style={delay(i * 70)}
                >
                  <span className="label tabular-nums text-ink/40">0{i + 1}</span>
                  <span className="display-sm text-ink">{day}</span>
                </li>
              ))}
            </ol>
            <p className="body-copy mt-10 max-w-xl text-ink/65" data-reveal>
              {appProgram.body}
            </p>
          </div>

          <div className="lg:col-span-5" data-reveal="fade">
            {/* A black card on paper, so put back the white focus ring that .on-paper darkens. */}
            <div className="flex h-full flex-col bg-ink p-6 text-white sm:p-10 xl:p-12 [&_:focus-visible]:outline-white">
              <p className="label text-white/45">{appProgram.location}</p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                <p className="flex items-baseline gap-2 whitespace-nowrap">
                  <span className="text-[2.75rem] font-light leading-none tracking-[-0.04em] sm:text-[3.25rem]">
                    {appProgram.price}
                  </span>
                  <span className="text-[0.8rem] text-white/45">{appProgram.unit}</span>
                </p>
                <span className="label border border-white/25 px-3 py-2 text-white/85">{appProgram.trial}</span>
              </div>

              <ul className="mt-9 border-t border-white/12">
                {appProgram.includes.map((item) => (
                  <li key={item} className="flex items-start gap-4 border-b border-white/12 py-4">
                    <Mark className="mt-[0.45rem] h-2.5 w-2.5 shrink-0 text-white/60" />
                    <span className="text-[0.95rem] leading-relaxed text-white/80">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-9">
                <Button
                  href={appProgram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  arrow
                  className="w-full"
                >
                  {appProgram.cta}
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
                <p className="mt-5 text-sm leading-relaxed text-white/45">{appProgram.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
