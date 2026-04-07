import useInView from '../hooks/useInView';

function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0,
  once = true,
  threshold,
  rootMargin,
  ...rest
}) {
  const [ref, isInView] = useInView({ once, threshold, rootMargin });

  return (
    <Tag
      ref={ref}
      className={`reveal ${isInView ? 'reveal-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
