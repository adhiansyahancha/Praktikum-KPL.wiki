const textareaElement = document.getElementById("editor-kecil");
const spanLetterElement = document.getElementById("hf");
const spanUpperElement = document.getElementById("hb");
const spanLowerElement = document.getElementById("hk");
const buttonUpperElement = document.getElementById("huruf-besar");
const buttonLowerElement = document.getElementById("huruf-kecil");

textareaElement.addEventListener("input", (event) => {
    const str = event.target.value;

    let hfCounter = 0;
    let hbCounter = 0;

    const rxUpper = /[A-Z]/;
    const rxWhites = /\s/;
    for (const c of str) {
        if (rxWhites.test(c)) {
            continue;
        }

        if (rxUpper.test(c)) {
            hbCounter += 1;
        }

        hfCounter += 1;
    }

    spanLetterElement.textContent = hfCounter;
    spanUpperElement.textContent = hbCounter;
    spanLowerElement.textContent = hfCounter - hbCounter;
});

buttonUpperElement.addEventListener("click", (event) => {
    const editorText = textareaElement.value;
    textareaElement.value = editorText.toUpperCase();
});

buttonLowerElement.addEventListener("click", (event) => {
    const editorText = textareaElement.value;
    textareaElement.value = editorText.toLowerCase();
});