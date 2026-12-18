export default class Card {
  constructor(
    name,
    link,
    id,
    ownerId,
    currentUserId,
    isLiked,
    templateSelector,
    handleCardClick,
    handleDeleteClick,
    handleLikeClick,
  ) {
    this._name = name;
    this._link = link;
    this._id = id;
    this._ownerId = ownerId;
    this._currentUserId = currentUserId;
    this._isLiked = isLiked;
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

  _setEventListeners() {
    const cardImage = this._cardElement.querySelector(".card__image");

    if (this._deleteButton) {
      this._deleteButton.addEventListener("click", () => {
        this._handleDeleteClick(this);
      });
    }

    this._likeButton.addEventListener("click", () => {
      this._handleLikeClick(this._isLiked);
    });

    cardImage.addEventListener("click", () => {
      this._handleCardClick(this._name, this._link);
    });
  }

  toggleLike() {
    this._isLiked = !this._isLiked;
    this._likeButton.classList.toggle("card__like-button_is-active");
  }

  removeCard() {
    this._cardElement.remove();
    this._cardElement = null;
  }

  generateCard() {
    this._cardElement = this._getTemplate();
    this._likeButton = this._cardElement.querySelector(".card__like-button");
    this._deleteButton = this._cardElement.querySelector(
      ".card__delete-button",
    );

    if (this._ownerId !== this._currentUserId) {
      this._deleteButton.remove();
      this._deleteButton = null;
    }

    if (this._isLiked) {
      this._likeButton.classList.add("card__like-button_is-active");
    }

    const cardImage = this._cardElement.querySelector(".card__image");
    cardImage.src = this._link;
    cardImage.alt = this._name;
    this._cardElement.querySelector(".card__title").textContent = this._name;

    this._setEventListeners();
    return this._cardElement;
  }
}
