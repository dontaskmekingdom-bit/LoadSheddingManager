import { database } from "./firebase.js";
import { ref, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const areaSelect = document.getElementById("areaSelect");

areaSelect.addEventListener("change", () => {
  const area = areaSelect.value;

  if (!area) return;

  const areaRef = ref(database, "areas/" + area);

  get(areaRef).then((snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();

      document.getElementById("offTime").textContent = data.off;
      document.getElementById("onTime").textContent = data.on;
      document.getElementById("date").textContent = data.date;
    } else {
      console.log("No data found");
    }
  });
});
