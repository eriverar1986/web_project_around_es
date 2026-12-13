export class UserInfo {
  constructor({ nameUser, jobUser, avatarUser }) {
    this._nameUser = nameUser;
    this._jobUser = jobUser;
    this._avatarUser = avatarUser;
  }

  getUserInfo() {
    return {
      nameUser: this._nameUser.textContent,
      jobUser: this._jobUser.textContent,
    };
  }

  setUserInfo({ nameUser, jobUser, avatarUser }) {
    if (nameUser) {
      this._nameUser.textContent = nameUser;
    }
    if (jobUser) {
      this._jobUser.textContent = jobUser;
    }
    if (avatarUser) {
      this._avatarUser.src = avatarUser;
    }
  }
}
