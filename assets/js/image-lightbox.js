const dialog = document.querySelector("[data-image-lightbox]");
const enlargedImage = dialog.querySelector("[data-image-lightbox-image]");
const closeButton = dialog.querySelector("[data-image-lightbox-close]");

document.querySelectorAll("[data-image-lightbox-trigger]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.querySelector("img");
    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt;
    dialog.showModal();
  });
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
