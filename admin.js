import { database } from "./firebase.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

document.getElementById("saveBtn").addEventListener("click", () => {
  const area = document.getElementById("adminArea").value;
  const off = document.getElementById("offInput").value;
  const on = document.getElementById("onInput").value;

  if (!off || !on) {
    alert("Enter both times");
    return;
  }

  set(ref(database, "areas/" + area), {
    off: off,
    on: on,
    date: new Date().toDateString()
  }).then(() => {
    alert("Saved to Firebase");
  }).catch((err) => {
    console.error(err);
  });
});
