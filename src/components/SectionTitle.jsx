function SectionTitle({ eyebrow, title, description, className = '' }) {
  return (
    <div className={className}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="section-heading mt-4 max-w-[18rem] text-balance xs:max-w-[22rem] md:max-w-[34rem] lg:max-w-[42rem]">
        {title}
      </h2>
      {description ? (
        <p className="section-description mt-3 max-w-[30rem] md:max-w-[42rem]">{description}</p>
      ) : null}
    </div>
  );
}

export default SectionTitle;
