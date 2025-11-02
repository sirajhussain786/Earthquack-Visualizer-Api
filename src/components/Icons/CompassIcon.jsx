export default function CompassIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15" stroke="#666" strokeWidth="2.2" fill="#222930" />
      <polygon points="16,8 20,20 16,18 12,20" fill="#444956" />
      <circle cx="16" cy="16" r="3" fill="#393f48" stroke="#181A20" strokeWidth="1" />
    </svg>
  );
}