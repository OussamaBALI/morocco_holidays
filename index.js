// import { joursFeriesCivil, joursFeriesReligieux } from "./holidays_DB.js";

const joursFeriesCivil = [
  {
    nom: "Nouvel_an",
    date: "1 janvier",
    nombre_du_jour: "1",
  },
  {
    nom: "Anniversaire_de_Manifeste_de_l’Indépendance",
    date: "11 janvier",
    nombre_du_jour: "1",
  },
  {
    nom: "Nouvel An Amazigh",
    date: "14 janvier",
    nombre_du_jour: "1",
  },
  {
    nom: "Fête_du_Travail",
    date: "1 mai",
    nombre_du_jour: "1",
  },
  {
    nom: "Fête_du_Trône",
    date: "30 juillet",
    nombre_du_jour: "1",
  },
  {
    nom: "Anniversaire_de_la_Récupération_de_Oued_Eddahab",
    date: "14 août",
    nombre_du_jour: "1",
  },
  {
    nom: "Révolution_du_Roi_et_du_Peuple",
    date: "20 août",
    nombre_du_jour: "1",
  },
  {
    nom: "Fete_de_la_Jeunesse",
    date: "21 août",
    nombre_du_jour: "1",
  },
  {
    nom: "Anniversaire_de_la_Marche_Verte",
    date: "31 october",
    nombre_du_jour: "1",
  },
  {
    nom: "Anniversaire_de_la_Marche_Verte",
    date: "6 novembre",
    nombre_du_jour: "1",
  },
  {
    nom: "Fete_de_l’Indépendance",
    date: "18 novembre",
    nombre_du_jour: "1",
  },
];

const joursFeriesReligieux = [
  {
    nom: "Aïd Al-Fitr",
    date: "20/21 mars",
    nombre_du_jour: "2",
  },
  {
    nom: "Aïd Al-Adha",
    date: "27/28 mai",
    nombre_du_jour: "2",
  },
  {
    nom: "Nouvel An Hégirien",
    date: "16 juin",
    nombre_du_jour: "1",
  },
  {
    nom: "Mawlid An-Nabawi",
    date: "25 août",
    nombre_du_jour: "1",
  },
];

const getCivilHolidays = () => {
  return joursFeriesCivil.map((civilHoliday) => {
    return {
      nom: civilHoliday.nom,
      date: civilHoliday.date,
      nombre_du_jour: civilHoliday.nombre_du_jour,
    };
  });
};

const getReligiousHoliday = () => {
  return joursFeriesReligieux;
};

const getAllHolidays = () => {
  return {
    civil: getCivilHolidays(),
    religious: getReligiousHoliday(),
  };
};

// console.log("Civil", getCivilHolidays());

// console.log("Religious", getReligiousHoliday());

// console.log("All", getAllHolidays());

export { getCivilHolidays, getReligiousHoliday, getAllHolidays };
