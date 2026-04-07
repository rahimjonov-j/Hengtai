import { useEffect, useMemo, useState } from 'react';
import Reveal from './Reveal';

function getDeadline() {
  const now = new Date();
  const deadline = new Date(now);
  const day = now.getDay();
  const daysUntilSunday = day === 0 ? 7 : 7 - day;
  deadline.setDate(now.getDate() + daysUntilSunday);
  deadline.setHours(23, 59, 59, 999);
  return deadline;
}

function getTimeLeft(deadline) {
  const diff = Math.max(deadline.getTime() - Date.now(), 0);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
  };
}

function CountdownBar() {
  const deadline = useMemo(() => getDeadline(), []);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(deadline));
  const countdownItems = [
    { label: 'Kun', value: timeLeft.days },
    { label: 'Soat', value: timeLeft.hours },
    { label: 'Daqiqa', value: timeLeft.minutes },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(deadline));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [deadline]);

  return (
    <section className="section-shell relative z-20 pt-4 pb-2 md:pt-5">
      <Reveal>
        <div className="overflow-hidden rounded-[26px] border border-black/8 bg-white/94 shadow-[0_18px_48px_rgba(17,17,17,0.08)] backdrop-blur-xl">
          <div className="grid gap-4 px-4 py-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:px-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b95d1f]">
                Cheklangan vaqt
              </p>
              <p className="mt-2 max-w-[18rem] text-[16px] font-semibold leading-6 text-forest-950 md:max-w-none md:text-[18px]">
                Ustuvor tanlov oynasi yopilishiga oz vaqt qoldi
              </p>
            </div>

            <div className="flex items-center justify-start gap-3 md:justify-end">
              {countdownItems.map((item, index) => (
                <div key={item.label} className="flex items-center gap-3">
                  <Reveal
                    delay={index * 80}
                    className="min-w-[78px] rounded-[18px] bg-[linear-gradient(180deg,#0f2818_0%,#12341e_100%)] px-3 py-3 text-center text-white md:min-w-[88px]"
                  >
                    <p className="text-[22px] font-bold tracking-[-0.04em]">
                      {String(item.value).padStart(2, '0')}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/62">
                      {item.label}
                    </p>
                  </Reveal>

                  {index < countdownItems.length - 1 ? (
                    <div className="countdown-separator" aria-hidden="true">
                      <span className="countdown-separator-dot" />
                      <span className="countdown-separator-dot countdown-separator-dot-delay" />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default CountdownBar;
