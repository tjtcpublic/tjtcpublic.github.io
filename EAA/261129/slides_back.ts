import "./style.css";

interface SlideDocument {
  image: string;
  description: string[];
}

interface SlideIndex {
  documentlist: SlideDocument[];
}

const slideContainer = document.querySelector<HTMLElement>("#slide");
const statusMessage = document.querySelector<HTMLParagraphElement>("#status");

if (!slideContainer || !statusMessage) {
  throw new Error("スライドの表示領域が見つかりません。");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseSlideIndex(value: unknown): SlideIndex {
  if (!isRecord(value) || !Array.isArray(value.documentlist)) {
    throw new Error("slides_back.json の documentlist が正しくありません。");
  }

  const documents = value.documentlist.map((item, index): SlideDocument => {
    if (
      !isRecord(item) ||
      typeof item.image !== "string" ||
      !Array.isArray(item.description) ||
      !item.description.every(
        (description): description is string => typeof description === "string",
      )
    ) {
      throw new Error(
        `slides_back.json の ${index + 1} 件目の形式が正しくありません。`,
      );
    }

    return {
      image: item.image,
      description: item.description,
    };
  });

  return { documentlist: documents };
}

function createSlide(document: SlideDocument): HTMLElement {
  const slide = slideContainer.ownerDocument.createElement("article");
  slide.className = "backdrop-slide";
  slide.style.backgroundImage = `url("${encodeURI(document.image)}")`;

  const description = slideContainer.ownerDocument.createElement("div");
  description.className = "backdrop-description";
  const paragraph = slideContainer.ownerDocument.createElement("p");
  paragraph.textContent = document.description.join("");
  description.append(paragraph);
  slide.append(description);

  return slide;
}

async function loadSlides(): Promise<void> {
  try {
    const response = await fetch("./slides_back.json");
    if (!response.ok) {
      throw new Error(
        `slides_back.json の読み込みに失敗しました (${response.status})。`,
      );
    }

    const { documentlist } = parseSlideIndex(await response.json());
    if (documentlist.length === 0) {
      statusMessage.textContent = "表示できるスライドはありません。";
      return;
    }

    let currentIndex = 0;
    const showCurrentSlide = (): void => {
      slideContainer.replaceChildren(createSlide(documentlist[currentIndex]));
      statusMessage.textContent = "";
    };

    showCurrentSlide();
    window.setInterval(() => {
      currentIndex = (currentIndex + 1) % documentlist.length;
      showCurrentSlide();
    }, 30_000);
  } catch (error) {
    console.error("背景スライドを読み込めませんでした。", error);
    statusMessage.textContent =
      error instanceof Error
        ? `スライドを表示できませんでした: ${error.message}`
        : "スライドを表示できませんでした。";
    statusMessage.classList.add("backdrop-status--error");
    statusMessage.setAttribute("role", "alert");
  }
}

void loadSlides();
