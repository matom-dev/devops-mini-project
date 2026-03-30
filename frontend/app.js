const API = "http://localhost:3000";

// Load danh sách
async function loadItems() {
  const res = await fetch(`${API}/items`);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item.name;
    list.appendChild(li);
  });
}

// Thêm item
async function addItem() {
  const name = document.getElementById("name").value;

  if (!name) {
    alert("Nhập tên đi!");
    return;
  }

  await fetch(`${API}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name })
  });

  document.getElementById("name").value = "";
  loadItems();
}

// Load thông tin sinh viên
async function loadAbout() {
  const res = await fetch(`${API}/about`);
  const data = await res.json();

  document.getElementById("about").innerText =
    `Họ tên: ${data.name}
MSSV: ${data.studentId}
Lớp: ${data.class}`;
}

// Load dữ liệu khi mở trang
loadItems();