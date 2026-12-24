type NotebookPaperProps = {
  variant: 'cover' | 'left' | 'right';
};

export function NotebookPaper({ variant }: NotebookPaperProps) {
  return (
    <div className={`notebook-paper notebook-paper--${variant}`} aria-hidden="true">
      <div className="notebook-paper__stitch" />
      <div className="notebook-paper__ruled" />
      <div className="notebook-paper__grain" />
    </div>
  );
}
