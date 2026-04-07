import { useEffect, useState } from 'react';
import { CheckCircle2, LoaderCircle, Phone, SendHorizonal } from 'lucide-react';
import { submitLead } from '../lib/crm';
import { trackEvent } from '../lib/analytics';

const initialState = {
  fullName: '',
  phone: '',
  interest: '',
};

function LeadFormCard({
  title,
  subtitle,
  source,
  buttonLabel = 'Joy band qilish',
  showInterest = false,
  initialInterest = '',
  className = '',
  compact = false,
  surface = true,
  buttonClassName = '',
  onSuccess,
}) {
  const [form, setForm] = useState({ ...initialState, interest: initialInterest });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm((current) => ({
      ...current,
      interest: initialInterest,
    }));
  }, [initialInterest]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Ismingizni kiriting.';
    }

    if (!form.phone.trim()) {
      nextErrors.phone = 'Telefon raqami majburiy.';
    } else if (!/^\+?\d[\d\s()-]{8,}$/.test(form.phone.trim())) {
      nextErrors.phone = "Telefon raqamini to'g'ri formatda kiriting.";
    }

    if (showInterest && !form.interest.trim()) {
      nextErrors.interest = "Qiziqayotgan blok yoki kv.m ni kiriting.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus('error');
      setMessage("Forma to'liq emas. Maydonlarni tekshirib qayta yuboring.");
      trackEvent('lead_form_error', { source });
      return;
    }

    setStatus('loading');
    setMessage('');

    const result = await submitLead({
      ...form,
      source,
    });

    trackEvent('lead_submit', {
      source,
      delivery: result.status,
    });

    setStatus('success');
    setMessage(
      result.status === 'sent'
        ? "So'rovingiz CRM ga yuborildi. Savdo menejeri siz bilan tez orada bog'lanadi."
        : "So'rovingiz saqlandi. CRM ulanishi qayta tiklangach avtomatik yuboriladi va menejer siz bilan bog'lanadi.",
    );
    setForm({ ...initialState, interest: initialInterest });

    if (onSuccess) {
      onSuccess(form);
    }
  };

  const shellClassName = surface
    ? `rounded-[28px] border border-black/8 bg-white/94 shadow-[0_24px_60px_rgba(17,17,17,0.08)] backdrop-blur-xl ${
        compact ? 'p-4' : 'p-5 md:p-6'
      }`
    : '';

  return (
    <div className={`${shellClassName} ${className}`.trim()}>
      {title ? (
        <div className={compact ? 'mb-4' : 'mb-5'}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-900/78">
            Lead forma
          </p>
          <h3 className="mt-2 text-[22px] font-bold leading-[1.08] text-forest-950">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-2 text-[13px] leading-6 text-black/70">
              {subtitle}
            </p>
          ) : null}
        </div>
      ) : null}

      <form className="grid gap-3" onSubmit={handleSubmit} noValidate>
        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold text-forest-950">
            Ism
          </span>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Ismingiz"
            className="w-full rounded-[18px] border border-black/10 bg-sand-200 px-4 py-3.5 text-[14px] text-forest-950 outline-none transition placeholder:text-black/45 focus:border-forest-700/32 focus:bg-white"
          />
          {errors.fullName ? (
            <span className="mt-1 block text-[11px] text-[#c96a50]">{errors.fullName}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-2 block text-[12px] font-semibold text-forest-950">
            Telefon
          </span>
          <div className="relative">
            <Phone
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/45"
            />
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+998 (90) 123-45-67"
              className="w-full rounded-[18px] border border-black/10 bg-sand-200 py-3.5 pl-11 pr-4 text-[14px] text-forest-950 outline-none transition placeholder:text-black/45 focus:border-forest-700/32 focus:bg-white"
            />
          </div>
          {errors.phone ? (
            <span className="mt-1 block text-[11px] text-[#c96a50]">{errors.phone}</span>
          ) : null}
        </label>

        {showInterest ? (
          <label className="block">
            <span className="mb-2 block text-[12px] font-semibold text-forest-950">
              Qiziqish
            </span>
            <input
              type="text"
              name="interest"
              value={form.interest}
              onChange={handleChange}
              placeholder="Masalan: 18 kv.m, A blok"
              className="w-full rounded-[18px] border border-black/10 bg-sand-200 px-4 py-3.5 text-[14px] text-forest-950 outline-none transition placeholder:text-black/45 focus:border-forest-700/32 focus:bg-white"
            />
            {errors.interest ? (
              <span className="mt-1 block text-[11px] text-[#c96a50]">{errors.interest}</span>
            ) : null}
          </label>
        ) : null}

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`primary-button mt-1 w-full disabled:cursor-wait disabled:opacity-80 ${buttonClassName}`}
        >
          {status === 'loading' ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Yuborilmoqda...
            </>
          ) : (
            <>
              <SendHorizonal size={16} />
              {buttonLabel}
            </>
          )}
        </button>

        {message ? (
          <div
            className={`rounded-[18px] border px-4 py-3 text-[12px] leading-5 ${
              status === 'success'
                ? 'border-forest-700/18 bg-forest-500/24 text-forest-900'
                : 'border-[#c96a50]/20 bg-[#fff3ef] text-[#a14b33]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {status === 'success' ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> : null}
              <span>{message}</span>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}

export default LeadFormCard;
