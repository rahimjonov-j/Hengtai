import { useState } from 'react';
import { CheckCircle2, LoaderCircle, SendHorizonal } from 'lucide-react';
import SectionTitle from './SectionTitle';

const initialForm = {
  fullName: '',
  phone: '',
  activity: '',
  note: '',
};

function ContactForm({ activityOptions }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submissionState, setSubmissionState] = useState('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: '',
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Ismingizni kiriting.';
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Telefon raqami majburiy.";
    } else if (!/^\+?\d[\d\s()-]{8,}$/.test(formData.phone.trim())) {
      nextErrors.phone = "Telefon raqamini to'g'ri formatda kiriting.";
    }

    if (!formData.activity.trim()) {
      nextErrors.activity = "Qaysi yo'nalish sizga qiziq ekanini tanlang.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmissionState('error');
      setFeedbackMessage("So'rov yuborilmadi. Maydonlarni yana bir bor tekshiring.");
      return;
    }

    setSubmissionState('loading');
    setFeedbackMessage('');

    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });

    setSubmissionState('success');
    setFeedbackMessage(
      "So'rovingiz qabul qilindi. Menejer sizga mos blok va bron tartibi bo'yicha bog'lanadi.",
    );
    setFormData(initialForm);
  };

  return (
    <section id="contact-form" className="section-shell py-8">
      <div className="surface-panel overflow-hidden">
        <div className="border-b border-black/10 px-5 py-6 md:px-6 md:py-7">
          <SectionTitle
            eyebrow="Bron"
            title="Joyni bron qilish uchun ma'lumot qoldiring"
            description="Qisqa formani yuboring. Biz sizga mos blok, narx va bron tartibi bo'yicha aloqaga chiqamiz."
          />
        </div>

        <div className="p-5 md:p-6">
          <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
            <label className="block">
              <span className="mb-2 block text-[13px] font-semibold text-forest-950">
                Ism
              </span>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Ismingiz"
                className="w-full rounded-[18px] border border-black/10 bg-sand-100 px-4 py-3.5 text-[14px] text-forest-950 outline-none transition placeholder:text-black/35 focus:border-forest-700/35"
              />
              {errors.fullName ? (
                <span className="mt-2 block text-xs text-[#c96a50]">
                  {errors.fullName}
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-[13px] font-semibold text-forest-950">
                Telefon raqam
              </span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+998 (90) 123-45-67"
                className="w-full rounded-[18px] border border-black/10 bg-sand-100 px-4 py-3.5 text-[14px] text-forest-950 outline-none transition placeholder:text-black/35 focus:border-forest-700/35"
              />
              {errors.phone ? (
                <span className="mt-2 block text-xs text-[#c96a50]">
                  {errors.phone}
                </span>
              ) : null}
            </label>

            <label className="block md:col-span-2 lg:col-span-1">
              <span className="mb-2 block text-[13px] font-semibold text-forest-950">
                Savdo yo'nalishi
              </span>
              <select
                name="activity"
                value={formData.activity}
                onChange={handleChange}
                className="w-full rounded-[18px] border border-black/10 bg-sand-100 px-4 py-3.5 text-[14px] text-forest-950 outline-none transition focus:border-forest-700/35"
              >
                <option value="" className="bg-white text-forest-950">
                  Yo'nalishni tanlang
                </option>
                {activityOptions.map((option) => (
                  <option key={option} value={option} className="bg-white text-forest-950">
                    {option}
                  </option>
                ))}
              </select>
              {errors.activity ? (
                <span className="mt-2 block text-xs text-[#c96a50]">
                  {errors.activity}
                </span>
              ) : null}
            </label>

            <label className="block md:col-span-2">
              <span className="mb-2 block text-[13px] font-semibold text-forest-950">
                Izoh
              </span>
              <textarea
                name="note"
                rows="4"
                value={formData.note}
                onChange={handleChange}
                placeholder="Qaysi blok yoki savdo turi sizni qiziqtirayotganini yozing"
                className="w-full resize-none rounded-[18px] border border-black/10 bg-sand-100 px-4 py-3.5 text-[14px] text-forest-950 outline-none transition placeholder:text-black/35 focus:border-forest-700/35"
              />
            </label>

            <button
              type="submit"
              disabled={submissionState === 'loading'}
              className="primary-button w-full disabled:cursor-wait disabled:opacity-70 md:col-span-2 md:w-auto md:min-w-[260px]"
            >
              {submissionState === 'loading' ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" />
                  Yuborilmoqda...
                </>
              ) : (
                <>
                  <SendHorizonal size={16} />
                  Joyni bron qilish
                </>
              )}
            </button>

            {feedbackMessage ? (
              <div
                className={`rounded-[18px] border px-4 py-3 text-[13px] md:col-span-2 ${
                  submissionState === 'success'
                    ? 'border-forest-700/20 bg-forest-500/25 text-forest-900'
                    : 'border-sand-300/25 bg-sand-300/8 text-sand-400'
                }`}
                aria-live="polite"
              >
                <div className="flex items-start gap-3">
                  {submissionState === 'success' ? (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  ) : null}
                  <span>{feedbackMessage}</span>
                </div>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
