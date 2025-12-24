function calculateAge() {
  let dob = document.getElementById("dob").value;

  if (dob === "") {
    alert("Please select your date of birth");
    return;
  }

  let birthDate = new Date(dob);
  let today = new Date(); 

  if (birthDate > today) {
    alert("Birth date cannot be in the future");
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    let previousMonth = new Date(today.getFullYear(),today.getMonth(), 0).getDate();
    days = days + previousMonth;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("years").innerText = years;
  document.getElementById("months").innerText = months;
  document.getElementById("days").innerText = days;
}
