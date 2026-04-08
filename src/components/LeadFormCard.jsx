import { useState } from 'react';
import { CheckCircle2, LoaderCircle, Phone, SendHorizonal } from 'lucide-react';
import { submitLead } from '../lib/crm';
import { trackEvent } from '../lib/analytics';
import PhonePrefixBadge from './PhonePrefixBadge';
import {
  buildUzPhoneNumber,
  formatUzPhoneInput,
  isValidUzPhone,
} from '../lib/phone';

const initialState = {
  fullName: '',
  phone: '',
};

function LeadFormCard({
  title,
  subtitle,
  source,
  buttonLabel = 'Joyni band qilish',
  className = '',
  compact = false,
  surface = true,
  buttonClassName = '',
  onSuccess,
}) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValue = name === 'phone' ? formatUzPhoneInput(value) : value;
    setForm((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Ismingizni kiriting.';
    }

    if (!form.phone.trim()) {
      nextErrors.phone = 'Telefon raqami majburiy.';
    } else if (!isValidUzPhone(form.phone)) {
      nextErrors.phone = "Telefon raqamini to'g'ri formatda kiriting.";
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

    const preparedForm = {
      ...form,
      phone: buildUzPhoneNumber(form.phone),
    };

    const result = await submitLead({
      ...preparedForm,
      source,
    });

    trackEvent('lead_submit', {
      source,
      delivery: result.status,
    });

    setStatus('success');
    setMessage(
      result.status === 'sent'
        ? "So'rovingiz CRM tizimiga yuborildi. Savdo menejeri siz bilan tez orada bog'lanadi."
        : "So'rovingiz saqlandi. CRM ulanishi tiklangach u avtomatik yuboriladi va menejer siz bilan bog'lanadi.",
    );
    setForm(initialState);

    if (onSuccess) {
      onSuccess(preparedForm);
    }
  };

  const shellClassName = surface
    ? `rounded-[22px] border border-black/8 bg-white/94 shadow-[0_24px_60px_rgba(17,17,17,0.08)] backdrop-blur-xl xs:rounded-[24px] phone:rounded-[28px] ${
        compact ? 'p-3 xs:p-3.5 phone:p-4' : 'p-3.5 xs:p-4 phone:p-5 md:p-6'
      }`
    : '';

  return (
    <div className={`${shellClassName} ${className}`.trim()}>
      {title ? (
        <div className={compact ? 'mb-3 xs:mb-3.5 phone:mb-4' : 'mb-3.5 xs:mb-4 phone:mb-5'}>
          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-forest-900/78 xs:text-[9px] xs:tracking-[0.16em] phone:text-[10px] phone:tracking-[0.18em]">
            Aloqa formasi
          </p>
          <h3 className="mt-1.5 text-[18px] font-bold leading-[1.04] text-forest-950 xs:text-[19px] phone:mt-2 phone:text-[22px] phone:leading-[1.08]">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-1.5 text-[11.5px] leading-5 text-black/70 xs:text-[12px] xs:leading-5 phone:mt-2 phone:text-[13px] phone:leading-6">
              {subtitle}
            </p>
          ) : null}
        </div>
      ) : null}

      <form className="grid gap-2.5 phone:gap-3" onSubmit={handleSubmit} noValidate>
        <label className="block">
          <span className="mb-1.5 block text-[11px] font-semibold text-forest-950 phone:mb-2 phone:text-[12px]">
            Ism
          </span>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Ismingiz"
            className="w-full rounded-[15px] border border-black/10 bg-sand-200 px-3 py-2.5 text-[13px] text-forest-950 outline-none transition placeholder:text-black/45 focus:border-forest-700/32 focus:bg-white xs:rounded-[16px] xs:px-3.5 xs:py-3 phone:rounded-[18px] phone:px-4 phone:py-3.5 phone:text-[14px]"
          />
          {errors.fullName ? (
            <span className="mt-1 block text-[11px] text-[#c96a50]">{errors.fullName}</span>
          ) : null}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[11px] font-semibold text-forest-950 phone:mb-2 phone:text-[12px]">
            Telefon
          </span>
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-2 gap-y-2 rounded-[15px] border border-black/10 bg-sand-200 px-3 py-2.5 transition focus-within:border-forest-700/32 focus-within:bg-white xs:rounded-[16px] xs:px-3.5 xs:py-3 phone:flex phone:items-center phone:gap-3 phone:rounded-[18px] phone:px-4 phone:py-3.5">
            <Phone
              size={15}
              className="shrink-0 text-black/45"
            />
            <PhonePrefixBadge />
            <input
              type="tel"
              name="phone"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={12}
              value={form.phone}
              onChange={handleChange}
              className="col-span-2 min-w-0 w-full bg-transparent pl-0.5 text-[13px] text-forest-950 outline-none placeholder:text-black/45 xs:text-[13px] phone:col-auto phone:flex-1 phone:w-auto phone:pl-0 phone:text-[14px]"
            />
          </div>
          {errors.phone ? (
            <span className="mt-1 block text-[11px] text-[#c96a50]">{errors.phone}</span>
          ) : null}
        </label>

        <button
          type="submit"
          disabled={status === 'loading'}
          className={`primary-button mt-1 w-full whitespace-nowrap text-[12px] disabled:cursor-wait disabled:opacity-80 xs:text-[12px] phone:text-[14px] ${buttonClassName}`}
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
