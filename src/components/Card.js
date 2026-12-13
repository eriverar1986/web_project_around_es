export default class Card {
  constructor(
    name,
    link,
    id,
    templateSelector,
    handleCardClick,
    handleDeleteClick,
    handleLikeClick,
  ) {
    this._name = name;
    this._link = link;
    this._id = id;
    this._templateSelector = templateSelector;
    this._handleCardClick = handleCardClick;
    this._handleDeleteClick = handleDeleteClick;
    this._handleLikeClick = handleLikeClick;
  }

  _getTemplate() {
    const cardElement = document
      .querySelector(this._templateSelector)
      .content.querySelector(".card")
      .cloneNode(true);
    return cardElement;
  }

  _setEventListeners(cardElement) {
    const cardImage = cardElement.querySelector(".card__image");
    const cardDeleteButton = cardElement.querySelector(".card__delete-button");

    cardDeleteButton.addEventListener("click", () => {
      this._handleDeleteClick(this);
    });

    this._likeButton.addEventListener("click", () => {
      const isLiked = this._likeButton.classList.contains(
        "card__like-button_is-active",
      );
      this._handleLikeClick(isLiked);
    });

    cardImage.addEventListener("click", () => {
      this._handleCardClick(this._name, this._link);
    });
  }

  toggleLike() {
    this._likeButton.classList.toggle("card__like-button_is-active");
  }

  removeCard() {
    this._cardElement.remove();
    this._cardElement = null;
  }

  generateCard() {
    this._cardElement = this._getTemplate();
    this._likeButton = this._cardElement.querySelector(".card__like-button");

    const cardImage = this._cardElement.querySelector(".card__image");
    cardImage.src = this._link;
    cardImage.alt = this._name;
    this._cardElement.querySelector(".card__title").textContent = this._name;

    this._setEventListeners(this._cardElement);
    return this._cardElement;
  }
}
