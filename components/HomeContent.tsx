import type { Dictionary } from "@/lib/dictionaries/en";
import type { Locale } from "@/lib/i18n";
import { getRole } from "@/lib/profileData";
import { getSubmittedRequests } from "@/lib/submittedRequests";
import { ButtonLink } from "./ButtonLink";
import { LoadError } from "./LoadError";
import { PageHeading } from "./PageHeading";
import { RequestsBoard } from "./RequestsBoard";

type Props = { locale: Locale; dict: Dictionary };

/** The homepage: all requests for a manager, or an employee's own requests. */
export async function HomeContent({ locale, dict }: Props) {
  const [role, requests] = await Promise.all([getRole(), getSubmittedRequests()]);
  if (!role || !requests) return <LoadError labels={dict.loadError} />;

  const { home } = dict;
  const isManager = role === "manager";

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <PageHeading
          title={isManager ? home.managerTitle : home.employeeTitle}
          intro={isManager ? home.managerIntro : home.employeeIntro}
        />
        {!isManager && (
          <ButtonLink href={`/${locale}/requests/new`} className="shrink-0">
            {home.submitRequest}
          </ButtonLink>
        )}
      </div>
      <RequestsBoard
        locale={locale}
        role={role}
        requests={requests}
        labels={{
          chartTitle: home.chartTitle,
          empty: home.empty,
          none: isManager ? home.managerNone : home.employeeNone,
          filter: dict.filter,
          status: dict.status,
          fields: dict.fields,
          departments: dict.departments,
          requestActions: dict.requestActions,
        }}
      />
    </>
  );
}
