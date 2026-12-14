type BtmLogoProps = { className?: string };

export default function BtmLogo({ className = "" }: BtmLogoProps) {
  return (
    <span className={`btm-logo ${className}`} aria-label="BTM Building">
      <svg className="btm-logo-mark" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="1" y="1" width="46" height="46" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 39V18l7-5v26M20 39V8l8-5v36M33 39V21l7-6v24M6 42h36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      <span className="btm-logo-type"><strong>BTM</strong><small>BUILDING</small></span>
    </span>
  );
}
