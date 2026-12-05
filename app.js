const doctors = [
  { id: 1, name: "ডা. নুসরাত জাহান", initials: "নু", specialty: "মেডিসিন", degrees: "মেডিসিন বিশেষজ্ঞ · নমুনা প্রোফাইল", experience: "৮ বছরের অভিজ্ঞতা (ডেমো)", time: "আজ বিকেল ৫টা–৭টা (ডেমো)" },
  { id: 2, name: "ডা. মাহমুদ হাসান", initials: "মা", specialty: "হৃদরোগ", degrees: "হৃদরোগ বিশেষজ্ঞ · নমুনা প্রোফাইল", experience: "১০ বছরের অভিজ্ঞতা (ডেমো)", time: "আগামীকাল সকাল ১০টা (ডেমো)" },
  { id: 3, name: "ডা. সাবিনা আক্তার", initials: "সা", specialty: "শিশু", degrees: "শিশু রোগ বিশেষজ্ঞ · নমুনা প্রোফাইল", experience: "৬ বছরের অভিজ্ঞতা (ডেমো)", time: "আজ সন্ধ্যা ৬টা (ডেমো)" },
  { id: 4, name: "ডা. রাশেদুল করিম", initials: "রা", specialty: "চর্ম", degrees: "চর্ম ও ত্বক বিশেষজ্ঞ · নমুনা প্রোফাইল", experience: "৭ বছরের অভিজ্ঞতা (ডেমো)", time: "শুক্রবার সকাল ১১টা (ডেমো)" },
  { id: 5, name: "ডা. ফারহানা ইয়াসমিন", initials: "ফা", specialty: "মেডিসিন", degrees: "মেডিসিন বিশেষজ্ঞ · নমুনা প্রোফাইল", experience: "৫ বছরের অভিজ্ঞতা (ডেমো)", time: "আজ রাত ৮টা (ডেমো)" },
  { id: 6, name: "ডা. ইমরান চৌধুরী", initials: "ই", specialty: "শিশু", degrees: "শিশু রোগ বিশেষজ্ঞ · নমুনা প্রোফাইল", experience: "৯ বছরের অভিজ্ঞতা (ডেমো)", time: "আগামীকাল বিকেল ৪টা (ডেমো)" }
];

const medicines = [
  { id: 1, name: "ওআরএস (খাবার স্যালাইন)", generic: "ওআরএস · স্যাশে", category: "প্রাথমিক", pharmacies: [
    { name: "সবুজ ফার্মেসি", address: "বাজার রোড · ০.৮ কিমি (ডেমো)", status: "পাওয়া যাচ্ছে", qty: "নমুনা স্টক: ১২টি", low: false },
    { name: "মা ফার্মেসি", address: "বাসস্ট্যান্ড · ১.৬ কিমি (ডেমো)", status: "কম আছে", qty: "নমুনা স্টক: ২টি", low: true }
  ]},
  { id: 2, name: "প্যারাসিটামল ৫০০ মি.গ্রা.", generic: "প্যারাসিটামল · ট্যাবলেট", category: "প্রাথমিক", pharmacies: [
    { name: "মা ফার্মেসি", address: "বাসস্ট্যান্ড · ১.৬ কিমি (ডেমো)", status: "পাওয়া যাচ্ছে", qty: "নমুনা স্টক: ২৫টি", low: false },
    { name: "জনতা ফার্মেসি", address: "কলেজ গেট · ২.১ কিমি (ডেমো)", status: "পাওয়া যাচ্ছে", qty: "নমুনা স্টক: ৯টি", low: false }
  ]},
  { id: 3, name: "স্যালাইন ন্যাজাল ড্রপ", generic: "নাকের ড্রপ · নমুনা তালিকা", category: "অন্যান্য", pharmacies: [
    { name: "সবুজ ফার্মেসি", address: "বাজার রোড · ০.৮ কিমি (ডেমো)", status: "কম আছে", qty: "নমুনা স্টক: ১টি", low: true },
    { name: "জনতা ফার্মেসি", address: "কলেজ গেট · ২.১ কিমি (ডেমো)", status: "পাওয়া যাচ্ছে", qty: "নমুনা স্টক: ৪টি", low: false }
  ]},
  { id: 4, name: "জিঙ্ক ট্যাবলেট", generic: "জিঙ্ক · ট্যাবলেট", category: "অন্যান্য", pharmacies: [
    { name: "মা ফার্মেসি", address: "বাসস্ট্যান্ড · ১.৬ কিমি (ডেমো)", status: "পাওয়া যাচ্ছে", qty: "নমুনা স্টক: ৭টি", low: false }
  ]}
];

let currentPage = "home";
let activeSpecialty = "সব";
let activeCategory = "সব";
let activeMedicine = null;
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function navigate(page) {
  if (!$("#page-" + page)) page = "home";
  currentPage = page;
  $$(".page").forEach(el => el.classList.toggle("active", el.id === "page-" + page));
  $$("[data-page]").forEach(el => el.classList.toggle("active", el.dataset.page === page && (el.classList.contains("nav-link") || el.classList.contains("mobile-nav-item"))));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-page]");
  if (nav) {
    event.preventDefault();
    navigate(nav.dataset.page);
  }
});

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function renderDoctors() {
  const query = $("#doctorSearch").value.trim().toLocaleLowerCase("bn-BD");
  const filtered = doctors.filter(doc => {
    const matchesSpecialty = activeSpecialty === "সব" || doc.specialty === activeSpecialty;
    const searchable = `${doc.name} ${doc.specialty} ${doc.degrees}`.toLocaleLowerCase("bn-BD");
    return matchesSpecialty && searchable.includes(query);
  });
  $("#doctorCount").textContent = `${filtered.length} জন নমুনা ডাক্তার`;
  $("#doctorList").innerHTML = filtered.map(doc => `
    <article class="doctor-card">
      <div class="doctor-avatar" aria-hidden="true">${doc.initials}</div>
      <div class="doctor-info">
        <h3>${doc.name}</h3>
        <div class="doctor-specialty">${doc.specialty === "চর্ম" ? "চর্ম ও ত্বক" : doc.specialty} বিভাগ</div>
        <div class="doctor-meta">${doc.degrees}<br>${doc.experience}</div>
        <div class="doctor-bottom"><span class="availability">${doc.time}</span><button class="mini-button" type="button" data-book-doctor="${doc.id}">সময় চান</button></div>
      </div>
    </article>`).join("");
  $("#doctorEmpty").classList.toggle("hidden", filtered.length !== 0);
}

function renderMedicines() {
  const query = $("#medicineSearch").value.trim().toLocaleLowerCase("bn-BD");
  const area = $("#locationSelect").value;
  const filtered = medicines.filter(item => {
    const categoryMatch = activeCategory === "সব" || item.category === activeCategory;
    const text = `${item.name} ${item.generic}`.toLocaleLowerCase("bn-BD");
    return categoryMatch && text.includes(query);
  });
  $("#medicineCount").textContent = `${filtered.length} ধরনের নমুনা ওষুধ · এলাকা: ${area}`;
  $("#medicineList").innerHTML = filtered.map(item => `
    <article class="medicine-card">
      <div class="medicine-summary">
        <div class="medicine-symbol" aria-hidden="true">＋</div>
        <div><h3>${item.name}</h3><p>${item.generic}</p><span class="category-label">${item.category === "প্রাথমিক" ? "প্রাথমিক প্রয়োজন" : "অন্যান্য"}</span></div>
      </div>
      <div class="pharmacy-list">
        ${item.pharmacies.map(ph => `
          <div class="pharmacy-row">
            <div class="pharmacy-details"><strong>${ph.name}</strong><small>${area} · ${ph.address}</small></div>
            <div class="stock"><strong class="${ph.low ? "low-stock" : "in-stock"}">${ph.status}</strong><small>${ph.qty}</small></div>
          </div>`).join("")}
        <button class="mini-button pharmacy-action" type="button" data-order-medicine="${item.id}">ফার্মেসিতে যোগাযোগের অনুরোধ</button>
      </div>
    </article>`).join("");
  $("#medicineEmpty").classList.toggle("hidden", filtered.length !== 0);
}

function openModal(content) {
  $("#modalContent").innerHTML = content;
  $("#modalBackdrop").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  const first = $("#modalContent input, #modalContent select, #modalContent button");
  if (first) setTimeout(() => first.focus(), 50);
}
function closeModal() {
  $("#modalBackdrop").classList.add("hidden");
  document.body.style.overflow = "";
}
$("#modalClose").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", e => { if (e.target === $("#modalBackdrop")) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function bookDoctor(id) {
  const doctor = doctors.find(d => d.id === Number(id));
  if (!doctor) return;
  openModal(`
    <span class="modal-kicker">ডাক্তারের সময়ের অনুরোধ · ডেমো</span>
    <h2 id="modalTitle">${doctor.name}</h2>
    <p class="modal-lead">${doctor.specialty} বিভাগ · ${doctor.time}</p>
    <form id="doctorRequestForm">
      <div class="form-field"><label for="patientName">আপনার নাম</label><input id="patientName" name="name" placeholder="আপনার নাম লিখুন" required maxlength="60" /></div>
      <div class="form-field"><label for="patientPhone">মোবাইল নম্বর</label><input id="patientPhone" name="phone" inputmode="tel" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" required /></div>
      <div class="form-field"><label for="consultType">কীভাবে কথা বলতে চান?</label><select id="consultType" name="type"><option>ফোনে কথা বলতে চাই</option><option>ভিডিও কলে কথা বলতে চাই</option></select></div>
      <div class="form-field"><label for="patientProblem">কী সমস্যা হচ্ছে? (সংক্ষেপে)</label><textarea id="patientProblem" name="problem" placeholder="এখানে আপনার সমস্যাটি লিখুন (ঐচ্ছিক)" maxlength="400"></textarea></div>
      <button class="button button-primary modal-submit" type="submit">অনুরোধ পাঠান (ডেমো)</button>
    </form>
    <div class="modal-demo-note">এটি শুধু নমুনা। আপনার তথ্য কোনো ডাক্তারের কাছে যাবে না এবং কোনো অ্যাপয়েন্টমেন্ট বুক হবে না।</div>
  `);
  $("#doctorRequestForm").addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    openModal(`
      <div class="success-panel"><div class="success-mark">✓</div><span class="modal-kicker">ডেমো অনুরোধ তৈরি হয়েছে</span><h2 id="modalTitle">ধন্যবাদ, ${escapeHTML(data.get("name"))}!</h2><p>আপনার অনুরোধের নমুনা তৈরি হয়েছে। বাস্তব সেবায় এটি যাচাইকৃত চিকিৎসকের কাছে পাঠানো হতো।</p>
      <div class="summary-box"><strong>আপনার বেছে নেওয়া সেবা</strong><p>${doctor.name} · ${doctor.specialty} বিভাগ<br>${escapeHTML(data.get("type"))}<br>মোবাইল: ${escapeHTML(data.get("phone"))}</p></div>
      <button class="button button-primary modal-submit" id="showSampleAdvice" type="button">নমুনা পরামর্শ দেখুন</button>
      </div>
      <div class="modal-demo-note">নিচের পরামর্শটি চিকিৎসা নয়। এখানে কোনো রোগ নির্ণয় বা ওষুধের মাত্রা দেওয়া হচ্ছে না।</div>
    `);
    $("#showSampleAdvice").addEventListener("click", () => showSampleConsult(doctor));
  });
}

function showSampleConsult(doctor) {
  openModal(`
    <span class="modal-kicker">নমুনা পরামর্শ · চিকিৎসা নয়</span><h2 id="modalTitle">${doctor.name}-এর পরামর্শ কক্ষ</h2>
    <p class="modal-lead">এই স্ক্রিনটি দেখানোর জন্য তৈরি। এখানে বাস্তব ডাক্তার যুক্ত নেই।</p>
    <div class="summary-box"><strong>পরবর্তী ধাপ</strong><p>বাস্তব চিকিৎসক আপনার কথা শুনে প্রয়োজন হলে পরীক্ষা দেবেন এবং নিজের বিবেচনায় প্রেসক্রিপশন লিখবেন।</p></div>
    <div class="summary-box"><strong>নমুনা প্রেসক্রিপশন</strong><p>এই ডেমোতে কোনো ওষুধ বা ডোজ নির্ধারণ করা হয়নি। বাস্তব প্রেসক্রিপশন কেবল নিবন্ধিত চিকিৎসক দেবেন।</p></div>
    <button class="button button-primary modal-submit" id="findMedicineFromConsult" type="button">ওষুধের তথ্য দেখুন</button>
    <div class="modal-demo-note">জরুরি লক্ষণ দেখা দিলে অনলাইন পরামর্শের অপেক্ষা করবেন না। দ্রুত হাসপাতালে যান।</div>
  `);
  $("#findMedicineFromConsult").addEventListener("click", () => { closeModal(); navigate("medicines"); showToast("ওষুধের নমুনা তালিকা দেখুন"); });
}

function orderMedicine(id) {
  const item = medicines.find(m => m.id === Number(id));
  if (!item) return;
  activeMedicine = item;
  openModal(`
    <span class="modal-kicker">ফার্মেসিতে যোগাযোগের অনুরোধ · ডেমো</span>
    <h2 id="modalTitle">${item.name}</h2>
    <p class="modal-lead">এই এলাকার নমুনা ফার্মেসির তথ্য দেখানো হচ্ছে: ${$("#locationSelect").value}</p>
    <form id="medicineRequestForm">
      <div class="form-field"><label for="buyerName">আপনার নাম</label><input id="buyerName" name="name" placeholder="আপনার নাম লিখুন" required maxlength="60" /></div>
      <div class="form-field"><label for="buyerPhone">মোবাইল নম্বর</label><input id="buyerPhone" name="phone" inputmode="tel" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" required /></div>
      <div class="form-field"><label for="buyerAddress">আপনার ঠিকানা / গ্রামের নাম</label><textarea id="buyerAddress" name="address" placeholder="গ্রাম, ইউনিয়ন, উপজেলা" required maxlength="240"></textarea></div>
      <div class="form-field"><label for="pharmacyChoice">কোন ফার্মেসির সঙ্গে যোগাযোগ করতে চান?</label><select id="pharmacyChoice" name="pharmacy">${item.pharmacies.map(p => `<option>${p.name}</option>`).join("")}</select></div>
      <button class="button button-primary modal-submit" type="submit">অনুরোধ পাঠান (ডেমো)</button>
    </form>
    <div class="modal-demo-note">এটি বাস্তব অর্ডার নয়। কোনো ওষুধ বুক বা ডেলিভারি হবে না। কেনার আগে ফার্মেসিতে স্টক ও দাম নিশ্চিত করুন।</div>
  `);
  $("#medicineRequestForm").addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    openModal(`
      <div class="success-panel"><div class="success-mark">✓</div><span class="modal-kicker">ডেমো অনুরোধ সম্পন্ন</span><h2 id="modalTitle">ধন্যবাদ, ${escapeHTML(data.get("name"))}!</h2><p>আপনার অনুরোধটি প্রোটোটাইপে তৈরি হয়েছে। বাস্তব সেবায় ফার্মেসি স্টক নিশ্চিত করে আপনার সঙ্গে যোগাযোগ করত।</p>
      <div class="summary-box"><strong>অনুরোধের সারাংশ</strong><p>ওষুধ: ${item.name}<br>ফার্মেসি: ${escapeHTML(data.get("pharmacy"))}<br>মোবাইল: ${escapeHTML(data.get("phone"))}<br>ঠিকানা: ${escapeHTML(data.get("address"))}</p></div>
      <button class="button button-primary modal-submit" id="returnToMedicines" type="button">ওষুধের তালিকায় ফিরুন</button>
      </div>
      <div class="modal-demo-note">এই অনুরোধ কোথাও পাঠানো হয়নি। বাস্তবে যুক্ত হওয়ার আগে ফার্মেসি ও ডেলিভারি সেবা যাচাই করতে হবে।</div>
    `);
    $("#returnToMedicines").addEventListener("click", closeModal);
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

$("#doctorSearch").addEventListener("input", () => {
  $("#clearDoctorSearch").classList.toggle("visible", $("#doctorSearch").value.length > 0);
  renderDoctors();
});
$("#clearDoctorSearch").addEventListener("click", () => { $("#doctorSearch").value = ""; $("#clearDoctorSearch").classList.remove("visible"); renderDoctors(); $("#doctorSearch").focus(); });
$("#specialtyFilters").addEventListener("click", e => {
  const chip = e.target.closest("[data-specialty]"); if (!chip) return;
  activeSpecialty = chip.dataset.specialty;
  $$(".filter-chip", $("#specialtyFilters")).forEach(el => el.classList.toggle("active", el === chip));
  renderDoctors();
});
$("#medicineSearch").addEventListener("input", () => {
  $("#clearMedicineSearch").classList.toggle("visible", $("#medicineSearch").value.length > 0);
  renderMedicines();
});
$("#clearMedicineSearch").addEventListener("click", () => { $("#medicineSearch").value = ""; $("#clearMedicineSearch").classList.remove("visible"); renderMedicines(); $("#medicineSearch").focus(); });
$("#medicineFilters").addEventListener("click", e => {
  const chip = e.target.closest("[data-category]"); if (!chip) return;
  activeCategory = chip.dataset.category;
  $$(".filter-chip", $("#medicineFilters")).forEach(el => el.classList.toggle("active", el === chip));
  renderMedicines();
});
$("#locationSelect").addEventListener("change", renderMedicines);
document.addEventListener("click", e => {
  const book = e.target.closest("[data-book-doctor]"); if (book) bookDoctor(book.dataset.bookDoctor);
  const order = e.target.closest("[data-order-medicine]"); if (order) orderMedicine(order.dataset.orderMedicine);
});

$("#helpButton").addEventListener("click", () => {
  openModal(`<span class="modal-kicker">সহায়তা</span><h2 id="modalTitle">কীভাবে সাহায্য পাবেন?</h2><p class="modal-lead">এই ডেমোতে কোনো বাস্তব চিকিৎসা বা অর্ডার সেবা চালু নেই।</p><div class="summary-box"><strong>ডাক্তার খুঁজতে</strong><p>নিচের মেনু থেকে “ডাক্তার” বেছে নিয়ে বিভাগ নির্বাচন করুন।</p></div><div class="summary-box"><strong>ওষুধ খুঁজতে</strong><p>“ওষুধ” বেছে নিয়ে ওষুধের নাম লিখুন এবং নমুনা ফার্মেসির তথ্য দেখুন।</p></div><div class="modal-demo-note">জরুরি অবস্থায় অনলাইনে অপেক্ষা না করে নিকটস্থ হাসপাতাল বা জরুরি সেবায় যোগাযোগ করুন।</div>`);
});

renderDoctors();
renderMedicines();
