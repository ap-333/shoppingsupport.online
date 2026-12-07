export default function LogoIcon({ size = 40, mic = true, className = "" }: { size?: number; mic?: boolean; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="8 12 76 76" aria-hidden="true" className={className}>
      <rect x="13.25" y="17.25" width="65.5" height="65.5" rx="16" fill="none" stroke="#F47B20" strokeWidth="2.5" />
      <path d="M34 47h24l-1.6 22.5a3.5 3.5 0 0 1-3.5 3.3H39.1a3.5 3.5 0 0 1-3.5-3.3z" fill="#F47B20" />
      <path d="M40.5 47v-3a5.5 5.5 0 0 1 11 0v3" fill="none" stroke="#F47B20" strokeWidth="3" strokeLinecap="round" />
      <path d="M49.8 56.2C49 54.6 47.6 54 46 54C43.8 54 42.3 55.1 42.3 56.7C42.3 60.6 50 59.4 50 63.3C50 65 48.3 66.2 46 66.2C44.2 66.2 42.7 65.5 41.9 64" fill="none" stroke="#08090B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M26 52v-3a20 20 0 0 1 40 0v3" fill="none" stroke="#8C98A8" strokeWidth="3" strokeLinecap="round" />
      <rect x="22" y="49.5" width="7.5" height="14" rx="3.5" fill="#8C98A8" />
      <rect x="62.5" y="49.5" width="7.5" height="14" rx="3.5" fill="#8C98A8" />
      {mic && (<>
        <path d="M66.25 63.5v5.5a4 4 0 0 1-4 4h-.5" fill="none" stroke="#8C98A8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="61.5" cy="73" r="2" fill="#8C98A8" />
      </>)}
    </svg>
  );
}
