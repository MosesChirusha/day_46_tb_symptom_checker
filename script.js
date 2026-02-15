function checkTB() {

  const selects = document.querySelectorAll("#tbForm select");
  let score = 0;

  selects.forEach(s => {
    const weight = Number(s.dataset.weight);
    const val = Number(s.value);
    score += weight * val;
  });

  const result = document.getElementById("result");

  if (score >= 9) {
    result.className = "result high";
    result.innerHTML =
      "⚠️ High symptom risk. Please visit a health clinic for TB testing as soon as possible. Early testing protects you and others.";
  }

  else if (score >= 5) {
    result.className = "result medium";
    result.innerHTML =
      "⚠️ Moderate symptom risk. You should consult a healthcare provider and describe your symptoms.";
  }

  else if (score >= 2) {
    result.className = "result low";
    result.innerHTML =
      "ℹ️ Some warning signs present. Monitor symptoms and seek medical advice if they continue.";
  }

  else {
    result.className = "result safe";
    result.innerHTML =
      "✅ Few TB warning signs detected. Stay aware and seek care if symptoms develop.";
  }
}
