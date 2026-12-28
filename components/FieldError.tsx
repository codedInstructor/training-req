type Props = { id: string; message?: string };

export function FieldError({ id, message }: Props) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-rejected">
      {message}
    </p>
  );
}
