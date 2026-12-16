import { PawPrint, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/defaultConfig';

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="relative bg-gradient-to-b from-[#DDF6FD] via-[#F2FCFF] to-[#E6FAFE] pt-14 pb-20 sm:pt-18 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#00A6CE]/15 text-[#0094BA]">
              <PawPrint className="w-5 h-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#FF1E8E]">
              Depoimentos
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="relative bg-white rounded-[1.5rem] p-6 border border-[#00A6CE]/12 shadow-[0_14px_30px_-14px_rgba(0,116,168,0.2)] flex items-start gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00A6CE] to-[#FF2E93] p-0.5 shrink-0">
                <div className="w-full h-full rounded-full bg-[#F2FCFF] flex items-center justify-center font-display font-bold text-sm text-[#082F49]">
                  {item.initials}
                </div>
              </div>

              <div className="flex-1 min-w-0 pr-5">
                <p className="text-sm text-[#234B64] leading-relaxed mb-2.5">
                  “{item.quote}”
                </p>

                <div
                  className="flex items-center gap-1 mb-1.5"
                  aria-label="Avaliação 5 de 5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="font-display text-sm font-bold text-[#082F49]">
                  {item.name}
                </p>
                <p className="text-xs text-[#4D7791]">{item.petInfo}</p>
              </div>

              <Quote
                className="w-5 h-5 text-[#00A6CE]/20 absolute top-5 right-5"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
