const elementType = document.getElementById("elementSelect");
const generatedDiv = document.createElement("div");
document.body.insertAdjacentElement("beforeend", generatedDiv);

function generate() {
	const selectedElement = elementType.selectedOptions[0].text;
	const generated = document.createElement(selectedElement);
	const elementContent = document.getElementById("elementContent").value;
	console.log(generated);
	generated.innerHTML = elementContent;
	generatedDiv.appendChild(generated);
	console.log(generated);
}

