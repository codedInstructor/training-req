/** Message about the whole form, such as when it was not saved. */
export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-md bg-rejected-soft p-3 text-rejected">
      {message}
    </p>
  );
}
