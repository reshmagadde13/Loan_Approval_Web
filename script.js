function checkLoan() {
  let income = Number(document.getElementById("income").value);
  let credit = Number(document.getElementById("credit").value);
  let debt = Number(document.getElementById("debt").value);
  let result = document.getElementById("result");

  let minIncome = 25000;
  let minCredit = 700;
  let excellentCredit = 750;

  // Calculate DTI
  let dti = (debt / income) * 100;

  let message = "";

  // CHECK CONDITIONS
  if (income >= minIncome && credit >= minCredit && dti < 40) {
    if (credit >= excellentCredit) {
      message = " Loan Approved (Excellent Profile)<br>";
      message += " Best interest rates available";
    } else {
      message = " Loan Approved (Good Profile)<br>";
      message += "Standard interest rates apply";
    }
    result.style.color = "green";
  } else {
    message = " Loan Not Approved<br><br>";

    if (credit < 600) {
      message += " Credit Score too low (Need at least 600+)<br>";
    } else if (credit < minCredit) {
      message += " Improve Credit Score to 700+ for approval<br>";
    }

    if (income < minIncome) {
      message += ` Minimum income required: ₹${minIncome}<br>`;
    }

    if (dti >= 40) {
      message += ` Reduce DTI below 40% (Your DTI: ${dti.toFixed(1)}%)<br>`;
    }

    result.style.color = "red";
  }

  result.innerHTML = message;
}
