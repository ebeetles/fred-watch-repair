/* ==========================================================================
   Hours object — single source of truth. Edit this to correct hours.
   <!-- VERIFY --> Mon–Sat 11am–6pm / Sun closed is the best-supported
   figure from available sources, but conflicts with older Mon–Fri 10–7,
   Sat 10–6 listings. Confirm with Fred before launch.
   ========================================================================== */

const HOURS = {
  0: null,               // Sunday — closed
  1: [11, 18],            // Monday
  2: [11, 18],            // Tuesday
  3: [11, 18],            // Wednesday
  4: [11, 18],            // Thursday
  5: [11, 18],            // Friday
  6: [11, 18],            // Saturday
};

const DAY_NAMES = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
];

function formatHour(h) {
  const period = h >= 12 ? "pm" : "am";
  let hour12 = h % 12;
  if (hour12 === 0) hour12 = 12;
  return `${hour12}${period}`;
}

function getStatus(now = new Date()) {
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const today = HOURS[day];

  if (today) {
    const [open, close] = today;
    if (hour >= open && hour < close) {
      return {
        open: true,
        label: `Open till ${formatHour(close)}`,
        badge: `Open · till ${formatHour(close)}`,
      };
    }
  }

  // find next open day
  for (let i = 1; i <= 7; i++) {
    const nextDay = (day + i) % 7;
    const spec = HOURS[nextDay];
    if (spec) {
      const dayLabel = i === 1 ? "tomorrow" : DAY_NAMES[nextDay];
      return {
        open: false,
        label: `Closed · opens ${dayLabel} ${formatHour(spec[0])}`,
        badge: `Closed · opens ${dayLabel} ${formatHour(spec[0])}`,
      };
    }
  }

  return { open: false, label: "Closed", badge: "Closed" };
}

function renderStatus() {
  const status = getStatus();

  document.querySelectorAll("[data-status-badge]").forEach((el) => {
    el.textContent = status.badge;
    el.classList.toggle("is-open", status.open);
    el.classList.toggle("is-closed", !status.open);
  });

  document.querySelectorAll("[data-status-label]").forEach((el) => {
    el.textContent = status.label;
    const wrapper = el.closest("[data-status-wrapper]");
    if (wrapper) {
      wrapper.classList.toggle("is-open", status.open);
      wrapper.classList.toggle("is-closed", !status.open);
    }
  });

  const todayRow = document.querySelector(
    `[data-hours-row="${new Date().getDay()}"]`
  );
  document
    .querySelectorAll("[data-hours-row]")
    .forEach((row) => row.classList.remove("is-today"));
  if (todayRow) todayRow.classList.add("is-today");
}

document.addEventListener("DOMContentLoaded", renderStatus);
