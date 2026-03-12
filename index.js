const textareaElement = document.getElementById("editor-kecil");
const spanUpperElement = document.getElementById("hf");
const buttonUpperElement = document.getElementById("huruf-besar");
const buttonLowerElement = document.getElementById("huruf-kecil");

textareaElement.addEventListener("input", (event) => {
    const textLength = event.target.value.length;
    spanUpperElement.textContent = textLength;
});

buttonUpperElement.addEventListener("click", (event) => {
    const editorText = textareaElement.value;
    textareaElement.value = editorText.toUpperCase();
});

buttonLowerElement.addEventListener("click", (event) => {
    const editorText = textareaElement.value;
    textareaElement.value = editorText.toLowerCase();
});