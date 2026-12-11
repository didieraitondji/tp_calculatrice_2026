let ecranSup = document.querySelector(".ecran_sup");
let ecranInf = document.querySelector(".ecran_inf");

let lesChiffres = document.querySelectorAll(".num");

lesChiffres.forEach((e) => {
  e.addEventListener("click", () => {
    let infContent = ecranInf.textContent;

    if (infContent === "0" || infContent === "00") {
      infContent = "";
    }
    ecranInf.innerText = infContent + e.textContent;
  });
});

// configuration du btn AC
let setAC = document.querySelector(".ac");

setAC.addEventListener("click", () => {
  ecranSup.innerText = "0";
  ecranInf.innerText = "0";
});

// configuration du btn +/-
let plusMoins = document.querySelectorAll(".plus-moins");

plusMoins.forEach((e) => {
  e.addEventListener("click", () => {
    let infContent = ecranInf.textContent;
    if (infContent !== "0" && infContent !== "00") {
      if (infContent[0] === "-") {
        infContent = infContent.split("-")[1];
      } else {
        infContent = "-" + infContent;
      }
      ecranInf.innerText = infContent;
    }
  });
});

// configuration du btn de virgule

let btnVirgule = document.querySelector(".virgule");
btnVirgule.addEventListener("click", () => {
  let infContent = ecranInf.textContent;
  let eltAfterChaine = "";
  for (let i = infContent.length - 1; i >= 0; i--) {
    if (
      infContent[i] !== "+" &&
      infContent[i] !== "-" &&
      infContent[i] !== "*" &&
      infContent[i] !== "/"
    ) {
      eltAfterChaine = eltAfterChaine + infContent[i];
    } else {
      break;
    }
  }

  if (eltAfterChaine.split(".").length === 1) {
    console.log(eltAfterChaine.split(".").length);
    ecranInf.textContent = infContent + ".";
  }
});

// configuration du btn +
let plus = document.querySelector(".plus");
plus.addEventListener("click", () => {
  let infContent = ecranInf.textContent;
  let d = infContent[infContent.length - 1];
  if (d !== "+" && d !== "-" && d !== "*" && d !== "/") {
    ecranInf.textContent = infContent + "+";
  } else {
    infContent[infContent.length - 1] = "+";
    ecranInf.textContent = infContent;
  }
});

// configuration du btn -
let moins = document.querySelector(".moins");
moins.addEventListener("click", () => {
  let infContent = ecranInf.textContent;
  let d = infContent[infContent.length - 1];
  if (d !== "+" && d !== "-" && d !== "*" && d !== "/") {
    ecranInf.textContent = infContent + "-";
  } else {
    infContent[infContent.length - 1] = "-";
    ecranInf.textContent = infContent;
  }
});

// configuration du btn =
let eguale = document.querySelector(".eguale");
eguale.addEventListener("click", () => {
  let infContent = ecranInf.textContent;
  ecranSup.textContent = infContent;

  ecranInf.textContent = eval(infContent);
});
