function Footer({ phoneNumber, brandMark }) {
  return (
    <footer id="site-footer" className="section-shell border-t border-black/10 py-8 pb-28 md:py-10 md:pb-10">
      <div className="rounded-[28px] border border-black/10 bg-white px-5 py-6 text-center shadow-soft md:flex md:items-center md:justify-between md:px-6 md:text-left">
        <img
          src={brandMark}
          alt="HENGTAI"
          className="mx-auto h-9 w-auto md:mx-0 md:h-10"
        />
        <a
          href={`tel:${phoneNumber?.replace(/\s+/g, '')}`}
          className="mt-3 inline-block text-[16px] font-semibold text-forest-900 transition hover:text-forest-800 md:mt-0"
        >
          {phoneNumber}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
