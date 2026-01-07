
function hideAllSections() {
  document.querySelectorAll('.home-section, .devices, .tracking, .promo, .aboutus, .contact')
    .forEach(section => section.style.display = 'none');
}

function showHome() {
  hideAllSections();
  document.querySelectorAll('.home-section')
    .forEach(section => section.style.display = 'block');
  window.scrollTo(0, 0);
}

function showDevices() {
  hideAllSections();
  document.querySelector('.devices').style.display = 'block';
  window.scrollTo(0, 0);
}

function showTracking() {
  hideAllSections();
  document.querySelector('.tracking').style.display = 'block';
  window.scrollTo(0, 0);
}

function showPromo() {
  hideAllSections();
  document.querySelector('.promo').style.display = 'block';
  window.scrollTo(0, 0);
}

function showContact() {
  hideAllSections();
  document.querySelector('.contact').style.display = 'block';
  window.scrollTo(0, 0);
}

function showAboutUs() {
  hideAllSections();
  document.querySelector('.aboutus').style.display = 'block';
  window.scrollTo(0, 0);
}

/* Default load = Home */
showHome();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-up').forEach(el => {
  observer.observe(el);
});

// Fungsi membuka modal
function openOrder(deviceName, promo = "") {
  document.getElementById("orderModal").style.display = "flex";
  document.getElementById("deviceName").value = deviceName;
  document.getElementById("promoCode").value = promo;

  let text = "Menyewa: " + deviceName;
  if (promo) {
    text += " (Promo: " + promo + ")";
  }

  document.getElementById("selectedDeviceText").innerText = text;
}

function closeModal() {
  document.getElementById("orderModal").style.display = "none";
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const orderData = {
    device: document.getElementById("deviceName").value,
    name: document.getElementById("custName").value,
    email: document.getElementById("custEmail").value,
    duration: document.getElementById("rentDuration").value
  };

  const promo = document.getElementById("promoCode").value;

  // 🔐 KODE LAPTOP
  const laptopCode = "TL-" + Math.floor(1000 + Math.random() * 9000);

  // SIMPAN KE LOCALSTORAGE
  localStorage.setItem(laptopCode, JSON.stringify({
    device: orderData.device,
    name: orderData.name,
    startDate: Date.now(),
    duration: parseInt(orderData.duration)
  }));

  document.getElementById("orderDetail").innerHTML = `
    <strong>Kode Laptop:</strong> ${laptopCode}<br><br>
    <strong>Perangkat:</strong> ${orderData.device}<br>
    <strong>Nama:</strong> ${orderData.name}<br>
    <strong>Durasi:</strong> ${orderData.duration}<br>
    <strong>Promo:</strong> ${promo ? promo : "Tanpa Promo"}
  `;

  document.getElementById("orderPopup").style.display = "flex";

  closeModal();
  document.getElementById("bookingForm").reset();
});


function closeOrderPopup() {
  document.getElementById("orderPopup").style.display = "none";
}

function claimPromo(code) {
  document.getElementById("promoCode").value = code;
  document.getElementById("popupPromoCode").textContent = code;
  document.getElementById("promoPopup").style.display = "flex";
}

function closePromoPopup() {
  document.getElementById("promoPopup").style.display = "none";
}

const startDate = Date.now();
const durationMonth = parseInt(orderData.duration); // pastikan value = angka

const rentalData = {
  device: orderData.device,
  name: orderData.name,
  startDate: startDate,
  duration: durationMonth
};

localStorage.setItem("activeRental", JSON.stringify(rentalData));

function checkRental() {
  const code = document.getElementById("laptopCodeInput").value.trim();
  const result = document.getElementById("rentalResult");

  if (!code) {
    result.innerHTML = "<p>Masukkan kode laptop terlebih dahulu.</p>";
    return;
  }

  const data = localStorage.getItem(code);

  if (!data) {
    result.innerHTML = "<p style='color:red'>Kode laptop tidak ditemukan.</p>";
    return;
  }

  const rental = JSON.parse(data);
  const now = Date.now();

  const durationMs = rental.duration * 30 * 24 * 60 * 60 * 1000;
  const endDate = rental.startDate + durationMs;
  const remainingMs = endDate - now;

  let statusText = "Dipinjam";
  let statusClass = "active";

  if (remainingMs <= 0) {
    statusText = "Selesai";
    statusClass = "done";
  } else if (remainingMs < 3 * 24 * 60 * 60 * 1000) {
    statusText = "Hampir Habis";
    statusClass = "warning";
  }

  const remainingDays = Math.max(0, Math.ceil(remainingMs / (24 * 60 * 60 * 1000)));

  result.innerHTML = `
    <p><strong>Nama:</strong> ${rental.name}</p>
    <p><strong>Laptop:</strong> ${rental.device}</p>
    <p><strong>Status:</strong> 
      <span class="status ${statusClass}">${statusText}</span>
    </p>
    <p><strong>Sisa Waktu:</strong> ${remainingDays} hari</p>
  `;
}


