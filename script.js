function generateOTP() {
  let otp = '';
  for (let i = 0; i < 4; i++) {
    otp += Math.floor(Math.random() * 10); // random digit 0-9
  }
  document.getElementById("otp").textContent = otp;
}
