import type { ComponentProps } from "react";
import type { Dictionary } from "@/lib/dictionaries/en";
import { getSubmittedRequests } from "@/lib/submittedRequests";
import { LoadError } from "./LoadError";
import { RequestsBoard } from "./RequestsBoard";

type Props = ComponentProps<typeof RequestsBoard> & { errorLabels: Dictionary["loadError"] };

/** Adds the requests saved in the database to the sample ones. */
export async function SubmittedRequestsBoard({ requests, errorLabels, ...props }: Props) {
  const submitted = await getSubmittedRequests();

  return (
    <>
      {!submitted && <LoadError labels={errorLabels} />}
      <RequestsBoard requests={[...(submitted ?? []), ...requests]} {...props} />
    </>
  );
}
