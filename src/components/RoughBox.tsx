type RoughBoxProps = {
  children?: React.ReactNode;
  className?: string;
  rotate?: number;
  style?: React.CSSProperties;
};

export function RoughBox({ children, className = '', rotate = 0, style }: RoughBoxProps) {
  return (
    <div
      className={`rough-box ${className}`}
      style={{ ...style, ['--rough-rotate' as string]: `${rotate}deg` }}
    >
      {children}
    </div>
  );
}
