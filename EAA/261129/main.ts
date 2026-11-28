import "./style.css";

interface GuideDocument {
  title: string;
  image: string;
  layout: "vertical" | "horizontal";
  description: string[];
}

interface GuideIndex {
  documentlist: GuideDocument[];
}

const documentList = document.querySelector<HTMLElement>("#document-list");
const statusMessage = document.querySelector<HTMLParagraphElement>("#status");

if (!documentList || !statusMessage) {
  throw new Error("ページの表示領域が見つかりません。");
}

const guideContainer = documentList;
const statusElement = statusMessage;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseGuideIndex(value: unknown): GuideIndex {
  if (!isRecord(value) || !Array.isArray(value.documentlist)) {
    throw new Error("index.json の documentlist が正しくありません。");
  }

  const documents = value.documentlist.map((item, index): GuideDocument => {
    if (
      !isRecord(item) ||
      typeof item.title !== "string" ||
      typeof item.image !== "string" ||
      (item.layout !== "vertical" && item.layout !== "horizontal") ||
      !Array.isArray(item.description) ||
      !item.description.every(
        (description): description is string => typeof description === "string",
      )
    ) {
      throw new Error(`index.json の ${index + 1} 件目の形式が正しくありません。`);
    }

    return {
      title: item.title,
      image: item.image,
      layout: item.layout,
      description: item.description,
    };
  });

  return { documentlist: documents };
}

function createGuideCard(document: GuideDocument): HTMLElement {
  const card = guideContainer.ownerDocument.createElement("article");
  card.className = `guide-card guide-card--${document.layout}`;

  const image = guideContainer.ownerDocument.createElement("img");
  image.className = "guide-image";
  image.src = document.image;
  image.alt = document.title;
  image.loading = "lazy";
  card.append(image);

  const content = guideContainer.ownerDocument.createElement("div");
  content.className = "guide-content";

  const title = guideContainer.ownerDocument.createElement("h2");
  title.textContent = document.title;
  content.append(title);

  const description = guideContainer.ownerDocument.createElement("div");
  description.className = "guide-description";
  for (const paragraphText of document.description) {
    const paragraph = guideContainer.ownerDocument.createElement("p");
    paragraph.textContent = paragraphText;
    description.append(paragraph);
  }
  content.append(description);
  card.append(content);

  return card;
}

async function loadGuide(): Promise<void> {
  try {
    const response = await fetch("./index.json");
    if (!response.ok) {
      throw new Error(`index.json の読み込みに失敗しました (${response.status})。`);
    }

    const guideIndex = parseGuideIndex(await response.json());
    const cards = guideIndex.documentlist.map(createGuideCard);
    guideContainer.replaceChildren(...cards);
    statusElement.textContent =
      cards.length === 0 ? "表示できるガイドはありません。" : "";
  } catch (error) {
    console.error("星空ガイドを読み込めませんでした。", error);
    statusElement.textContent =
      error instanceof Error
        ? `ガイドを表示できませんでした: ${error.message}`
        : "ガイドを表示できませんでした。";
    statusElement.classList.add("status--error");
    statusElement.setAttribute("role", "alert");
  }
}

void loadGuide();
