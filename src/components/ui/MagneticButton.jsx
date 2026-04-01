function MagneticButton({ href, onClick, children, variant = 'primary', download = false, target = '_self' }) {
  const className = variant === 'secondary' ? 'secondary-button' : 'primary-button';

  if (href) {
    return (
      <a className={className} href={href} onClick={onClick} download={download} target={target} rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default MagneticButton;
