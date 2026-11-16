const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const formFeedback = document.querySelector("#form-feedback");
const fields = ["nama", "email", "whatsapp", "paket", "pesan", "persetujuan"].map((id) => document.querySelector(`#${id}`));
const topikInputs = document.querySelectorAll('input[name="topik"]');
const waktuInputs = document.querySelectorAll('input[name="waktu-kontak"]');

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) return "Bagian ini wajib diisi.";
  if (validity.typeMismatch) return "Format data belum sesuai.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch) return "Format belum sesuai contoh yang diminta.";

  return "";
}

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

function validasiRadio(inputs, errorId) {
  const terpilih = Array.from(inputs).some((input) => input.checked);
  const error = document.querySelector(`#${errorId}`);

  if (error) {
    error.textContent = terpilih ? "" : "Pilih salah satu opsi.";
  }

  return terpilih;
}

function tampilkanPreview() {
  const data = new FormData(form);
  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `WhatsApp: ${data.get("whatsapp")}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Waktu kontak: ${data.get("waktu-kontak")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
}

function simpanPreview() {
  const data = new FormData(form);
  const formDataObj = Object.fromEntries(data.entries());
  localStorage.setItem("dataKontak", JSON.stringify(formDataObj));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const hasilField = fields.map((field) => validasiField(field));
  const semuaValid = hasilField.every(Boolean);
  const topikValid = validasiRadio(topikInputs, "topik-error");
  const waktuValid = validasiRadio(waktuInputs, "waktu-kontak-error");

  if (!semuaValid || !topikValid || !waktuValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");
    form.reportValidity();
    form.querySelector(":invalid")?.focus();
    return;
  }

  tampilkanPreview();
  simpanPreview();
});