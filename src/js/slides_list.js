import { fetchCollection } from "./data.js";

const EXPORT_LINKS = [
  { key: "video", label: "Video" },
  { key: "slides", label: "Slides" },
  { key: "pdf", label: "PDF" },
];

function createExportLinks(links) {
  const container = document.createElement("div");
  container.classList.add("talk-export");
  for (const { key, label } of EXPORT_LINKS) {
    const href = links?.[key];
    if (!href) continue;
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    container.appendChild(link);
  }
  return container;
}

function createTalkCard(talk) {
  const card = document.createElement("div");
  card.classList.add("talk-card");

  const info = document.createElement("div");
  info.classList.add("talk-info");

  const event = document.createElement("h3");
  event.textContent = talk.event;

  const meta = document.createElement("span");
  meta.textContent = `${talk.location} \u00b7 ${talk.date}`;

  info.append(event, meta);
  card.append(info, createExportLinks(talk.export));
  return card;
}

function createTopicCard(element) {
  const topicCard = document.createElement("div");
  topicCard.classList.add("talk-card");

  const title = document.createElement("h3");
  title.textContent = element.topic.title;

  const description = document.createElement("p");
  description.textContent = element.topic.description;

  const talksContainer = document.createElement("div");
  talksContainer.classList.add("talks-container");
  for (const talk of element.slides) {
    talksContainer.appendChild(createTalkCard(talk));
  }

  topicCard.append(title, description, talksContainer);
  return topicCard;
}

async function renderSlides() {
  const data = await fetchCollection("/data/slides.json");
  const listContainer = document
    .getElementById("slides")
    .querySelector(".list-container");
  for (const element of data) {
    listContainer.appendChild(createTopicCard(element));
  }
}

renderSlides();
