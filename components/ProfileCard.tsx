import type { Dictionary } from "@/lib/dictionaries/en";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { formatPhone } from "@/lib/profile";
import { getProfile } from "@/lib/profileData";
import { LoadError } from "./LoadError";
import { ProfileField } from "./ProfileField";

type Props = {
  locale: Locale;
  fields: Dictionary["account"]["fields"];
  departments: Dictionary["departments"];
  errorLabels: Dictionary["loadError"];
};

/** Loads the signed-in user's profile and shows every detail except the password. */
export async function ProfileCard({ locale, fields, departments, errorLabels }: Props) {
  const profile = await getProfile();
  if (!profile) return <LoadError labels={errorLabels} />;

  return (
    <dl className="mt-8 grid gap-6 rounded-lg border border-line bg-surface p-4 sm:grid-cols-2 sm:p-8">
      <ProfileField label={fields.name}>
        <bdi>{profile.name}</bdi>
      </ProfileField>
      <ProfileField label={fields.email}>
        <bdi>{profile.email}</bdi>
      </ProfileField>
      <ProfileField label={fields.department}>{departments[profile.department]}</ProfileField>
      <ProfileField label={fields.dateOfBirth}>{formatDate(profile.dateOfBirth, locale)}</ProfileField>
      <ProfileField label={fields.phone}>
        <bdi dir="ltr">{formatPhone(profile.phone)}</bdi>
      </ProfileField>
    </dl>
  );
}
