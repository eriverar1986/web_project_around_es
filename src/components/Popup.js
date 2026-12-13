export default class Popup {
  constructor(popupSelector) {
    this._popup = document.querySelector(popupSelector);
    this._submitButton = this._popup.querySelector(".popup__button");
    this._submitButtonText = this._submitButton
      ? this._submitButton.textContent
      : "";
  }

  open() {
    this._popup.classList.add("popup_is-opened");
  }

  close() {
    this._popup.classList.remove("popup_is-opened");
  }

  _handleEscClose(event) {
    if (event.key === "Escape") {
      this.close();
    }
  }
  renderLoading(isLoading, loadingText = "Guardando...") {
    if (isLoading) {
      this._submitButton.textContent = loadingText;
    } else {
      this._submitButton.textContent = this._submitButtonText;
    }
  }
  setEventListeners() {
    console.log("setEventListeners ejecutado", this._popup);
    const closeButton = this._popup.querySelector(".popup__close");
    console.log(closeButton);
    closeButton.addEventListener("click", () => {
      this.close();
    });

    this._popup.addEventListener("click", (event) => {
      if (event.target === event.currentTarget) {
        this.close();
      }
    });

    document.addEventListener("keydown", (event) => {
      this._handleEscClose(event);
    });
  }
}
