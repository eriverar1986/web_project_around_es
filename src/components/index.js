import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import { UserInfo } from "../components/UserInfo.js";
import PopupWithForms from "../components/PopupWithForms.js";
import PopupWithImage from "../components/PopupWithImage.js";
import Section from "../components/Section.js";
import PopupWithConfirmation from "../components/PopupWithConfirmation.js";
import Api from "../components/Api.js";

const api = new Api({
  baseUrl: "https://around-api.es.tripleten-services.com/v1",
  headers: {
    authorization: "e8262624-b660-4018-9d4f-84507c35f8df",
    "Content-Type": "application/json",
  },
});

const editProfileBtn = document.querySelector(".profile__edit-button");
const modalPopup = document.querySelector("#edit-popup");
const nameInput = modalPopup.querySelector(
  ".popup__input.popup__input_type_name",
);
const descriptionInput = modalPopup.querySelector(
  ".popup__input.popup__input_type_description",
);

const CurrentUserInfo = new UserInfo({
  nameUser: document.querySelector(".profile__title"),
  jobUser: document.querySelector(".profile__description"),
  avatarUser: document.querySelector(".profile__image"),
});

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".button.popup__button",
  inputTypeError: "popup__input_type_error",
  errorClassVisible: "popup__error_visible",
  inactiveButtonClass: "popup__button_disabled",
  formSelector: ".popup__form",
};

const formList = document.querySelectorAll(validationConfig.formSelector);
const formValidators = [];

formList.forEach((formElement) => {
  const validator = new FormValidator(validationConfig, formElement);
  formValidators.push(validator);
  validator.enableValidation();
});

const editProfilePopup = new PopupWithForms(
  "#edit-popup",
  ".popup__input",
  (inputValues) => {
    editProfilePopup.renderLoading(true);
    api
      .setUserInfo({
        name: inputValues.name,
        about: inputValues.description,
      })
      .then((userData) => {
        CurrentUserInfo.setUserInfo({
          nameUser: userData.name,
          jobUser: userData.about,
        });
        editProfilePopup.close();
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        editProfilePopup.renderLoading(false);
      });
  },
);

editProfilePopup.setEventListeners();

const formProfileValidator = formValidators.find(
  (validator) => validator._form.id === "edit-profile-form",
);

editProfileBtn.addEventListener("click", () => {
  const data = CurrentUserInfo.getUserInfo();
  nameInput.value = data.nameUser;
  descriptionInput.value = data.jobUser;
  formProfileValidator.toggleButtonState();
  editProfilePopup.open();
});

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

function handleCardClick(name, link) {
  imagePopup.open({
    name: name,
    link: link,
  });
}

function renderCard(
  name,
  link,
  id,
  templateSelector,
  handleCardClick,
  handleDeleteClick,
) {
  const card = new Card(
    name,
    link,
    id,
    templateSelector,
    handleCardClick,
    handleDeleteClick,
    (isLiked) => {
      api
        .changeLikeCardStatus(id, isLiked)
        .then((updatedCard) => {
          card.toggleLike();
        })
        .catch((err) => {
          console.log(`Error al actualizar like: ${err}`);
        });
    },
  );

  const cardElement = card.generateCard();
  return cardElement;
}

function handleDeleteClick(card) {
  confirmPopup.setConfirmAction(() => {
    confirmPopup.renderLoading(true, "Eliminando...");
    api
      .deleteCard(card._id)
      .then(() => {
        card.removeCard();
        confirmPopup.close();
      })
      .catch((err) => {
        console.log(`Error al eliminar la tarjeta: ${err}`);
      })
      .finally(() => {
        confirmPopup.renderLoading(false);
      });
  });
  confirmPopup.open();
}

const cardSection = new Section(
  {
    items: [],
    renderer: (cardData) => {
      const cardElement = renderCard(
        cardData.name,
        cardData.link,
        cardData._id,
        "#cards-template",
        handleCardClick,
        handleDeleteClick,
      );
      cardSection.addItem(cardElement);
    },
  },
  ".cards__list",
);

Promise.all([api.getUserInfo(), api.getInitialCards()])
  .then(([userData, cards]) => {
    CurrentUserInfo.setUserInfo({
      nameUser: userData.name,
      jobUser: userData.about,
      avatarUser: userData.avatar,
    });
    console.log(cards.length);
    cards.forEach((cardData) => {
      const cardElement = renderCard(
        cardData.name,
        cardData.link,
        cardData._id,
        "#cards-template",
        handleCardClick,
        handleDeleteClick,
      );
      cardSection.addItem(cardElement);
    });
  })
  .catch((err) => {
    console.log(`Error al cargar los datos iniciales: ${err}`);
  });

const newCardPopup = new PopupWithForms(
  "#new-card-popup",
  ".popup__input",
  handleCardFormSubmit,
);

newCardPopup.setEventListeners();

function handleCardFormSubmit(inputValues) {
  const newPlace = inputValues["place-name"];
  const placeLink = inputValues.link;

  newCardPopup.renderLoading(true, "Creando...");

  api
    .addCard({
      name: newPlace,
      link: placeLink,
    })
    .then((newCardData) => {
      const cardElement = renderCard(
        newCardData.name,
        newCardData.link,
        newCardData._id,
        "#cards-template",
        handleCardClick,
        handleDeleteClick,
      );
      cardSection.addItem(cardElement);
      newCardPopup.close();
    })
    .catch((err) => {
      console.log(`Error al agregar la tarjeta: ${err}`);
    })
    .finally(() => {
      newCardPopup.renderLoading(false);
    });
}

const cardAddBtn = document.querySelector(".profile__add-button");

const formCardValidator = formValidators.find(
  (validator) => validator._form.id === "new-card-form",
);

cardAddBtn.addEventListener("click", () => {
  formCardValidator.toggleButtonState();
  newCardPopup.open();
});

const confirmPopup = new PopupWithConfirmation("#confirm-popup", () => {
  console.log("Confirmación ejecutada");
});

confirmPopup.setEventListeners();

const avatarEditBtn = document.querySelector(".profile__avatar-edit-button");

const editAvatarPopup = new PopupWithForms(
  "#edit-avatar-popup",
  ".popup__input",
  (inputValues) => {
    editAvatarPopup.renderLoading(true);
    api
      .setUserAvatar({ avatar: inputValues.link })
      .then((userData) => {
        CurrentUserInfo.setUserInfo({
          nameUser: userData.name,
          jobUser: userData.about,
          avatarUser: userData.avatar,
        });
        editAvatarPopup.close();
      })
      .catch((err) => {
        console.error(`Error al actualizar el avatar: ${err}`);
      })
      .finally(() => {
        editAvatarPopup.renderLoading(false);
      });
  },
);

editAvatarPopup.setEventListeners();

const formAvatarValidator = formValidators.find(
  (validator) => validator._form.id === "edit-profile-avatar",
);

avatarEditBtn.addEventListener("click", () => {
  formAvatarValidator.toggleButtonState();
  editAvatarPopup.open();
});
