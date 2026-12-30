import { getProfile } from "@/lib/profileData";
import { Avatar } from "./Avatar";
import { HeaderLink } from "./HeaderLink";

/** The signed-in user's photo and name, as a link to their profile. */
export async function UserLink({ href, label }: { href: string; label: string }) {
  const profile = await getProfile();
  if (!profile) return <HeaderLink href={href}>{label}</HeaderLink>;

  return (
    <HeaderLink href={href}>
      <Avatar name={profile.name} photo={profile.photo} />
      <span className="sr-only">{label}: </span>
      <bdi className="max-w-36 truncate sm:max-w-48">{profile.name}</bdi>
    </HeaderLink>
  );
}
