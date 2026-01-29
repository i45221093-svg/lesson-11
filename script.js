let userPassword = 1398;
let balance = 500000;

let lang = prompt("1) O'zbek 2) Русский");


if (lang === "1") {
  let password = Number(prompt("Parolni kiriting"));

  if (password === userPassword) {
    let service = prompt("1) Pul yechish\n2) mablag' ko‘rish");

    if (service === "1") {
      let moneyValue = Number(prompt("Necha pul yechamiz?"));

      if (moneyValue > 0 && moneyValue <= balance) {
        balance -= moneyValue;
        alert("Pul yechildi! Qolgan mablag': " + balance + " so'm");
      } else {
        alert("Mablag'  yetarli emas!");
      }

    } else if (service === "2") {
      alert("Sizning mablag': " + balance + " so'm");
    } else {
      alert("Noto‘g‘ri xizmat tanlandi!");
    }

  } else {
    alert("Parol noto‘g‘ri!");
  }
}


else if (lang === "2") {
  let password = Number(prompt("Введите пароль"));

  if (password === userPassword) {
    let service = prompt("1) Снять деньги 2) Проверить баланс");

    if (service === "1") {
      let moneyValue = Number(prompt("Сколько денег снять?"));

      if (moneyValue > 0 && moneyValue <= balance) {
        balance -= moneyValue;
        alert("Деньги успешно сняты! Остаток: " + balance + " сум");
      } else {
        alert("Недостаточно средств!");
      }

    } else if (service === "2") {
      alert("Ваш баланс: " + balance + " сум");
    } else {
      alert("Неверно выбрана услуга!");
    }

  } else {
    alert("Неверный пароль!");
  }
}

else {
  alert("Noto‘g‘ri til tanlandi!");
}
