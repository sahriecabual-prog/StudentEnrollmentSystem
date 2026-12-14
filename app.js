"use strict";

const form = document.querySelector("#enrollment-form");
const result = document.querySelector("#result");

const resultFields = {
  studentId: document.querySelector("#result-student-id"),
  fullName: document.querySelector("#result-full-name"),
  course: document.querySelector("#result-course"),
  yearLevel: document.querySelector("#result-year-level"),
  subjectName: document.querySelector("#result-subject-name"),
  enrollmentStatus: document.querySelector("#result-enrollment-status")
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  Object.entries(resultFields).forEach(([field, element]) => {
    element.textContent = String(formData.get(field)).trim();
  });

  resultFields.enrollmentStatus.className = "status-badge";
  resultFields.enrollmentStatus.classList.add(
    `status-${String(formData.get("enrollmentStatus")).toLowerCase()}`
  );
  result.hidden = false;
});

form.addEventListener("reset", () => {
  result.hidden = true;
});
