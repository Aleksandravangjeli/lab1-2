const emri = document.getElementById("emri");
const lidhjaRadios = document.getElementsByName("lidhja");
const formati = document.getElementById("formati");
const ngjyra = document.getElementById("ngjyra");
const dedikimCheck = document.getElementById("dedikim");
const dedikimText = document.getElementById("Dedikim");
const total = document.getElementById("total");

const errEmri = document.getElementById("errEmri");
const errLidhja = document.getElementById("errLidhja");
const errFormati = document.getElementById("errFormati");

let errDedikim = document.getElementById("errDedikim");
if (!errDedikim) {
    errDedikim = document.createElement("span");
    errDedikim.id = "errDedikim";
    errDedikim.className = "error";
    dedikimText.insertAdjacentElement("afterend", errDedikim);
}

let llogaritjeAktive = false;


function llogaritTotal() {

    if (!llogaritjeAktive) return;

    let cmimi = 0;
    let valid = true;

    if (emri.value.trim() === "") {
        errEmri.textContent = "Ju lutem shkruani emrin";
        valid = false;
    } else {
        errEmri.textContent = "";
    }

    let lidhjaVal = "";
    for (let radio of lidhjaRadios) {
        if (radio.checked) {
            lidhjaVal = radio.value;
            break;
        }
    }
    if (lidhjaVal === "") {
        errLidhja.textContent = "Ju lutem zgjidhni tipin e lidhjes";
        valid = false;
    } else {
        errLidhja.textContent = "";
    }

    if (formati.value === "") {
        errFormati.textContent = "Ju lutem zgjidhni tipin e letrës";
        valid = false;
    } else {
        errFormati.textContent = "";
    }

    if (dedikimCheck.checked) {
        dedikimText.disabled = false;
        if (dedikimText.value.trim() === "") {
            errDedikim.textContent = "Ju lutem shkruani dedikimin";
            valid = false;
        } else {
            errDedikim.textContent = "";
        }
    } else {
        dedikimText.disabled = true;
        errDedikim.textContent = "";
    }

    if (!valid) {
        total.value = "";
        return;
    }

    switch (lidhjaVal) {
        case "thjeshte":
            cmimi += 1000;
            break;
        case "plastifikuar":
            cmimi += 1500;
            break;
        case "speciale":
            cmimi += 2000;
            break;
    }

    cmimi += parseInt(formati.value);

    if (ngjyra.checked) cmimi += 500;
    if (dedikimCheck.checked) cmimi += 1000;

    total.value = cmimi + " L";
}

emri.addEventListener("input", llogaritTotal);
formati.addEventListener("change", llogaritTotal);
ngjyra.addEventListener("change", llogaritTotal);
dedikimCheck.addEventListener("change", llogaritTotal);
dedikimText.addEventListener("input", llogaritTotal);
for (let radio of lidhjaRadios) {
    radio.addEventListener("change", llogaritTotal);
}

document.getElementById("llogaritBtn").addEventListener("click", () => {
    llogaritjeAktive = true;   
    llogaritTotal();           
});

document.getElementById("fshiBtn").addEventListener("click", () => {
    total.value = "";
    errEmri.textContent = "";
    errLidhja.textContent = "";
    errFormati.textContent = "";
    errDedikim.textContent = "";
    dedikimText.disabled = false;

    llogaritjeAktive = false;
});
