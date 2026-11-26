import { Doctor } from "./Doctor.js";

export class Surgeon extends Doctor {
  constructor(name, experienceYears, isCertified, surgeryType) {
    super(name, experienceYears, isCertified);
    this._surgeryType = surgeryType;
  }

  get surgeryType() {
    return this._surgeryType;
  }

  set surgeryType(value) {
    this._surgeryType = value;
  }

  show() {
    super.show();
    console.log("Тип операций:", this._surgeryType);
  }

  delete() {
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(surgeon) {
    return new Surgeon(
      surgeon.name,
      surgeon.experienceYears,
      surgeon.isCertified,
      surgeon.surgeryType
    );
  }
}