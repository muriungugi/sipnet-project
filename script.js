function showSection(id) {
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// Add Peace Idea
function addPeace() {
  let input = document.getElementById("peaceInput");
  let list = document.getElementById("peaceList");

  if (input.value.trim() === "") return;

  let li = document.createElement("li");
  li.textContent = input.value;
  list.appendChild(li);

  saveData("peace", input.value);
  input.value = "";
  updateCounts();
}

// Add Issue Report
function addIssue() {
  let input = document.getElementById("issueInput");
  let list = document.getElementById("issueList");

  if (input.value.trim() === "") return;

  let li = document.createElement("li");
  li.textContent = input.value;
  list.appendChild(li);

  saveData("issue", input.value);
  input.value = "";
  updateCounts();
}

// Save to localStorage
function saveData(type, value) {
  let data = JSON.parse(localStorage.getItem(type)) || [];
  data.push(value);
  localStorage.setItem(type, JSON.stringify(data));
}

// Load saved data
function loadData() {
  let peace = JSON.parse(localStorage.getItem("peace")) || [];
  let issues = JSON.parse(localStorage.getItem("issue")) || [];

  let peaceList = document.getElementById("peaceList");
  let issueList = document.getElementById("issueList");

  peace.forEach(p => {
    let li = document.createElement("li");
    li.textContent = p;
    peaceList.appendChild(li);
  });

  issues.forEach(i => {
    let li = document.createElement("li");
    li.textContent = i;
    issueList.appendChild(li);
  });

  updateCounts();
}

// Update counters
function updateCounts() {
  let peace = JSON.parse(localStorage.getItem("peace")) || [];
  let issues = JSON.parse(localStorage.getItem("issue")) || [];

  document.getElementById("peaceCount").textContent = peace.length;
  document.getElementById("issueCount").textContent = issues.length;
}

loadData();