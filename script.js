
const qrInput = document.getElementById("qrInput");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const result = document.getElementById("result");
const qrContainer = document.getElementById("qrcode");
const message = document.getElementById("message");

let qrCode = null;

generateBtn.addEventListener("click", function () {

  const text = qrInput.value.trim();

  if (text === "") {
    message.textContent = "Please enter some text or URL!";
    result.style.display = "none";
    return;
  }

  qrContainer.innerHTML = "";
  message.textContent = "";

  qrCode = new QRCode(qrContainer, {
    text: text,
    width: 200,
    height: 200,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  result.style.display = "block";
  message.textContent = "QR Code generated successfully!";
});

clearBtn.addEventListener("click", function () {

  qrInput.value = "";
  qrContainer.innerHTML = "";
  result.style.display = "none";
  message.textContent = "";

});

downloadBtn.addEventListener("click", function () {

  const canvas = qrContainer.querySelector("canvas");

  if (canvas) {
    const link = document.createElement("a");

    link.download = "shivam-qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

});
