"use client";

import { useState } from "react";
import type { Course } from "@/lib/courses";
import type { Dictionary } from "@/lib/dictionaries/en";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import { RegistrationForm } from "./RegistrationForm";

type Props = {
  course: Course;
  labels: Dictionary["registration"];
  departmentLabels: Dictionary["departments"];
};

/** Opens the registration form for one course. */
export function RegisterButton({ course, labels, departmentLabels }: Props) {
  const [open, setOpen] = useState(false);
  const isFull = course.seatsLeft === 0;

  return (
    <>
      <Button
        disabled={isFull}
        aria-label={`${isFull ? labels.full : labels.open}: ${course.title}`}
        className="w-full"
        onClick={() => setOpen(true)}
      >
        {isFull ? labels.full : labels.open}
      </Button>
      {open && (
        <Dialog title={course.title} onClose={() => setOpen(false)}>
          <RegistrationForm
            courseId={course.id}
            labels={labels}
            departmentLabels={departmentLabels}
          />
        </Dialog>
      )}
    </>
  );
}
