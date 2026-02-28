import { useNavigate } from "react-router-dom";

interface TopBarProps {
  title: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export function TopBar({ title, showBack, rightElement }: TopBarProps) {
  const navigate = useNavigate();

  return (
    <div className="bg-washi/95 backdrop-blur-md px-4 py-3 flex items-center gap-3 border-b border-sumi/10 sticky top-0 z-40">
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="text-sumi/40 hover:text-sumi/70 -ml-1 p-1"
          aria-label="戻る"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M13 4L7 10L13 16" />
          </svg>
        </button>
      )}
      <h1 className="font-bold text-sumi text-base flex-1">{title}</h1>
      {rightElement}
    </div>
  );
}
