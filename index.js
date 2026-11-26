import { Surgeon } from "./Surgeon.js";

const doctors = [
  new Surgeon("Иванов Иван", 10, true, "Аппендэктомия"),
  new Surgeon("Петрова Анна", 5, false, "Кардиохирургия"),
];

doctors.forEach((d) => d.show());