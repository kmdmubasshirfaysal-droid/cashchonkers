async function register() {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name.value, phone: phone.value })
  });
  const data = await res.json();
  alert(`ID: ${data.userId} Password: ${data.password}`);
}

async function login() {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: userId.value, password: password.value })
  });
  const data = await res.json();
  if (data.role === "admin") location.href = "admin.html";
  else { localStorage.user = JSON.stringify(data); location.href = "dashboard.html"; }
}

async function sell() {
  const user = JSON.parse(localStorage.user);
  await fetch("/api/farmer/sell", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sellerId: user.userId })
  });
  loadDashboard();
}

async function loadDashboard() {
  const user = JSON.parse(localStorage.user);
  const res = await fetch(`/api/farmer/${user.userId}`);
  const data = await res.json();
  document.getElementById("data").innerHTML = `Bags: ${data.totalBags} | Profit: ৳${data.profit}`;
}

if (location.pathname.includes("dashboard")) loadDashboard();

async function logout() { localStorage.clear(); location.href = "/"; }

if (location.pathname.includes("admin")) {
  fetch("/api/admin/stats").then(r=>r.json()).then(d=>{
    stats.innerHTML = `Users: ${d.users}<br>Bags: ${d.bags}<br>Profit: ৳${d.totalProfit}`;
  });
}
