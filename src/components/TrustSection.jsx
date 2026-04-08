import { BadgeCheck, Building2, PlayCircle } from 'lucide-react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';

function TrustSection({ videoSrc, posterSrc, trustPoints }) {
  return (
    <section id="trust" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/8 px-5 py-6 md:px-6 md:py-7">
          <Reveal>
            <SectionTitle
              eyebrow="Ishonch"
              title="Bu loyiha real va allaqachon talab uyg'otmoqda"
              description="Shubhani kamaytiradigan eng kuchli omil bu real ko'rinish, amaldagi jarayon va kuchli investor ishtirokidir."
            />
          </Reveal>
        </div>

        <div className="grid gap-4 p-5 lg:grid-cols-[minmax(0,1.14fr)_minmax(320px,0.86fr)] md:p-6">
          <Reveal>
            <div className="overflow-hidden rounded-[26px] bg-black">
              <video
                className="aspect-video w-full object-cover"
                src={videoSrc}
                poster={posterSrc}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </Reveal>

          <div className="grid gap-3">
            {trustPoints.map((item, index) => (
              <Reveal key={item} delay={index * 100}>
                <article className="rounded-[24px] border border-black/8 bg-sand-200 p-4 hover-lift-card">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] bg-white text-forest-900">
                      {index === 0 ? (
                        <Building2 size={18} />
                      ) : index === 1 ? (
                        <BadgeCheck size={18} />
                      ) : (
                        <PlayCircle size={18} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-[14px] leading-7 text-forest-950">
                        {item}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
