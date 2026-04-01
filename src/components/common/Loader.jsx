function Loader({ fullScreen = false, label = 'Loading...' }) {
  return (
    <div className={fullScreen ? 'loader-screen' : 'loader-inline'} role="status" aria-live="polite">
      <div className="loader-orb" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;
