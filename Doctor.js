export class Doctor {
  constructor(name, experienceYears, isCertified) {
    this._name = name;
    this._experienceYears = experienceYears;
    this._isCertified = isCertified;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    this._name = value;
  }

  get experienceYears() {
    return this._experienceYears;
  }

  set experienceYears(value) {
    this._experienceYears = value;
  }

  get isCertified() {
    return this._isCertified;
  }

  set isCertified(value) {
    this._isCertified = value;
  }

  show() {
    console.log("Имя:", this._name);
    console.log("Стаж (лет):", this._experienceYears);
    console.log("Сертифицирован:", this._isCertified);
  }

  delete() {
    for (const key in this) {
      delete this[key];
    }
  }

  copy() {
    return this;
  }

  #confirmCertification() {
    this._isCertified = true;
  }

  confirmCertification() {
    this.#confirmCertification();
  }

  static clone(doctor) {
    return new Doctor(
      doctor.name,
      doctor.experienceYears,
      doctor.isCertified
    );
  }
}