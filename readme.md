# morocco-holidays

A simple Node.js module providing Moroccan public holidays, including fixed dates and Islamic holidays.

## 📦 Installation

npm install @oussama_ilab/morocco-holidays

## 📚 Usage

in your Js file

```javascript
import {
  getCivilHolidays,
  getReligiousHoliday,
  getAllHolidays,
} from "@oussama_ilab/morocco-holidays/index.js";

// Get civil holidays
console.log("Civil", getCivilHolidays());

// Get islamique holidays
console.log("Religious", getReligiousHoliday());

// Get All holidays
console.log("All", getAllHolidays());
```
