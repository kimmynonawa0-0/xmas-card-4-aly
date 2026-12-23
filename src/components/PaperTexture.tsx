type PaperTextureProps = {
  className?: string;
  children?: React.ReactNode;
};

export function PaperTexture({ className = '', children }: PaperTextureProps) {
  return <div className={`paper ${className}`}>{children}</div>;
}
