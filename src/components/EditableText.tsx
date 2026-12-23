type EditableTextProps = {
  value: string;
  onChange: (value: string) => void;
  editing: boolean;
  multiline?: boolean;
  className?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
};

export function EditableText({
  value,
  onChange,
  editing,
  multiline = false,
  className = '',
  ariaLabel,
  style,
}: EditableTextProps) {
  const Tag = multiline ? 'div' : 'span';

  return (
    <Tag
      className={`editable-text ${className}`}
      style={style}
      contentEditable={editing}
      suppressContentEditableWarning
      spellCheck={editing}
      role={editing ? 'textbox' : undefined}
      aria-label={ariaLabel}
      data-editable={editing ? 'true' : undefined}
      data-multiline={multiline ? 'true' : undefined}
      onBlur={(event) => {
        if (!editing) return;
        const next = event.currentTarget.innerText.trim();
        if (next !== value) {
          onChange(next);
        }
      }}
      onKeyDown={(event) => {
        if (!editing) return;
        if (!multiline && event.key === 'Enter') {
          event.preventDefault();
          event.currentTarget.blur();
        }
        if (event.key === 'Escape') {
          event.currentTarget.innerText = value;
          event.currentTarget.blur();
        }
      }}
    >
      {value}
    </Tag>
  );
}
