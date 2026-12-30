import Image from "next/image";

const sizes = {
  small: "size-8 text-sm",
  medium: "size-10 text-base",
  large: "size-24 text-4xl",
};

type Props = {
  name: string;
  /** Link to the photo, or null to show the first letter of the name. */
  photo: string | null;
  size?: keyof typeof sizes;
};

/** A person's photo in a circle. Decoration only, so show the name beside it. */
export function Avatar({ name, photo, size = "small" }: Props) {
  const [firstLetter = ""] = name.trim();

  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-avatar font-semibold text-ink select-none ${sizes[size]}`}
    >
      {/* Under the photo, so it shows if the photo does not load. */}
      {firstLetter.toLocaleUpperCase()}
      {photo && (
        // Next.js must not make its own copies of a private photo.
        <Image key={photo} src={photo} alt="" fill unoptimized className="object-cover" />
      )}
    </span>
  );
}
