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

const slideContainer = document.querySelector<HTMLElement>("#slide");
const statusMessage = document.querySelector<HTMLParagraphElement>("#status");

if (!slideContainer || !statusMessage) {
  throw new Error("スライドの表示領域が見つかりません。");
}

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
  const card = slideContainer.ownerDocument.createElement("article");
  card.className = `guide-card guide-card--${document.layout}`;

  const image = slideContainer.ownerDocument.createElement("img");
  image.className = "guide-image";
  image.src = document.image;
  image.alt = document.title;
  card.append(image);

  const content = slideContainer.ownerDocument.createElement("div");
  content.className = "guide-content";

  const title = slideContainer.ownerDocument.createElement("h2");
  title.textContent = document.title;
  content.append(title);

  const description = slideContainer.ownerDocument.createElement("div");
  description.className = "guide-description";
  for (const paragraphText of document.description) {
    const paragraph = slideContainer.ownerDocument.createElement("p");
    paragraph.textContent = paragraphText;
    description.append(paragraph);
  }
  content.append(description);
  card.append(content);

  return card;
}

async function loadSlides(): Promise<void> {
  try {
    const response = await fetch("./index.json");
    if (!response.ok) {
      throw new Error(`index.json の読み込みに失敗しました (${response.status})。`);
    }

    const guideIndex = parseGuideIndex(await response.json());
    const { documentlist } = guideIndex;
    if (documentlist.length === 0) {
      statusMessage.textContent = "表示できるガイドはありません。";
      return;
    }

    let currentIndex = 0;
    const showCurrentSlide = (): void => {
      slideContainer.replaceChildren(
        createGuideCard(documentlist[currentIndex]),
      );
      statusMessage.textContent = `${currentIndex + 1} / ${documentlist.length}`;
    };

    showCurrentSlide();
    window.setInterval(() => {
      currentIndex = (currentIndex + 1) % documentlist.length;
      showCurrentSlide();
    }, 30_000);
  } catch (error) {
    console.error("スライドショーを読み込めませんでした。", error);
    statusMessage.textContent =
      error instanceof Error
        ? `スライドを表示できませんでした: ${error.message}`
        : "スライドを表示できませんでした。";
    statusMessage.classList.add("status--error");
    statusMessage.setAttribute("role", "alert");
  }
}

void loadSlides();
