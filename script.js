let entries = [];

// Load saved data on page load
window.onload = function() {
  const saved = localStorage.getItem("partyEntries");
  if (saved) {
    entries = JSON.parse(saved);
    renderTable();
  }
}

function addEntry() {
  let guest = document.getElementById("guestName").value;
  let item = document.getElementById("itemName").value;
  let cost = parseFloat(document.getElementById("itemCost").value);
  let paid = document.getElementById("paidStatus").value;

  if (!guest || !item || isNaN(cost)) {
    alert("Please fill in all fields!");
    return;
  }

  entries.push({guest, item, cost, paid});
  saveData();
  renderTable();
  clearInputs();
}

function clearInputs() {
  document.getElementById("guestName").value = "";
  document.getElementById("itemName").value = "";
  document.getElementById("itemCost").value = "";
  document.getElementById("paidStatus").value = "No";
}

function saveData() {
  localStorage.setItem("partyEntries", JSON.stringify(entries));
}

function renderTable() {
  let table = document.getElementById("partyTable");
  table.innerHTML = `
    <tr>
      <th>Guest Name</th>
      <th>Item</th>
      <th>Cost (৳)</th>
      <th>Paid?</th>
      <th>Amount Owed (৳)</th>
      <th>Action</th>
    </tr>
  `;

  let totalCost = 0;
  let guestSet = new Set();

  entries.forEach((entry, index) => {
    totalCost += entry.cost;
    guestSet.add(entry.guest);

    let amountOwed = entry.paid === "Yes" ? 0 : entry.cost;

    let row = table.insertRow();
    row.insertCell(0).innerText = entry.guest;
    row.insertCell(1).innerText = entry.item;
    row.insertCell(2).innerText = entry.cost;
    row.insertCell(3).innerText = entry.paid;
    row.insertCell(4).innerText = amountOwed;
    row.insertCell(5).innerHTML = `
      <button class="edit" onclick="editEntry(${index})">Edit</button>
      <button class="delete" onclick="deleteEntry(${index})">Delete</button>
    `;
  });

  document.getElementById("totalCost").innerText = totalCost;
  document.getElementById("numGuests").innerText = guestSet.size;
  document.getElementById("costPerPerson").innerText = guestSet.size ? (totalCost / guestSet.size).toFixed(2) : 0;
}

function editEntry(index) {
  let entry = entries[index];
  let guest = prompt("Edit Guest Name:", entry.guest);
  let item = prompt("Edit Item:", entry.item);
  let cost = prompt("Edit Cost:", entry.cost);
  let paid = prompt("Paid? (Yes/No):", entry.paid);

  if (guest && item && !isNaN(cost) && (paid === "Yes" || paid === "No")) {
    entries[index] = {guest, item, cost: parseFloat(cost), paid};
    saveData();
    renderTable();
  }
}

function deleteEntry(index) {
  if (confirm("Are you sure you want to delete this entry?")) {
    entries.splice(index, 1);
    saveData();
    renderTable();
  }
}
