import { fetchCollection } from "./data.js";

const COLUMNS = [
  (item) => item.date || "TBA",
  (item) => item.event,
  (item) => item.location,
  (item) => item.topic,
  (item) => item.language,
];

function createRow(item) {
  const row = document.createElement("tr");
  for (const getValue of COLUMNS) {
    const cell = document.createElement("td");
    cell.textContent = getValue(item);
    row.appendChild(cell);
  }
  return row;
}

async function renderSchedule() {
  const data = await fetchCollection("/data/schedule.json");
  const tableBody = document
    .getElementById("schedule")
    .querySelector("table tbody");
  for (const item of data) {
    tableBody.appendChild(createRow(item));
  }
}

renderSchedule();
