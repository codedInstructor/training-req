import type { Dictionary } from "@/lib/dictionaries/en";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { formatPhone } from "@/lib/profile";
import { getProfile } from "@/lib/profileData";
import { LoadError } from "./LoadError";
import { PhotoEditor } from "./PhotoEditor";
import { ProfileField } from "./ProfileField";

type Props = {
  locale: Locale;
  fields: Dictionary["account"]["fields"];
  photoLabels: Dictionary["profile"]["photo"];
  departments: Dictionary["departments"];
  errorLabels: Dictionary["loadError"];
};

/** Loads the signed-in user's photo and profile, with every detail except the password. */
export async function ProfileCard({ locale, fields, photoLabels, departments, errorLabels }: Props) {
  const profile = await getProfile();
  if (!profile) return <LoadError labels={errorLabels} />;

  return (
    <div className="mt-8 grid gap-6 rounded-lg border border-line bg-surface p-4 sm:p-8">
      <PhotoEditor name={profile.name} photo={profile.photo} labels={photoLabels} />
      <dl className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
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
    </div>
  );
}
