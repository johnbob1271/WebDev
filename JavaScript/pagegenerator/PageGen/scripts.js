const elementType = document.getElementById("elementSelect");
const generatedDiv = document.createElement("div");
document.body.insertAdjacentElement("beforeend", generatedDiv);
const attributes = new Array();

const numOfAttr = document.getElementById("attributes");;
const attrNum = document.getElementById("numberOfAttributes");
let previousNumberOfAttributes = 0;
attrNum.addEventListener("input", () => {
	updateAttributeList();
	previousNumberOfAttributes = attrNum.value
	numOfAttr.innerHTML = attrNum.value;
});

let testTitle = new titleElement("This is a title");
testTitle.insertContent();
generatedDiv.append(testTitle.elementObject);

let testDescription = new descriptionElement("This is a description");
testDescription.insertContent();
generatedDiv.append(testDescription.elementObject);


const buttonList = new attributeList("buttonAttributes", "Attribute : Values : Description");

generatedDiv.append(buttonList.elementObject);


function updateAttributeList() {
	if (parseInt(attrNum.value) == 0) {
		if (buttonList.title.innerHTML !== "Description") {
			buttonList.title.innerHTML = "Description";
		}
	} else if (parseInt(attrNum.value) > 0) {
		if (buttonList.title.innerHTML !== "Attribute : Values : Description") {
			buttonList.title.innerHTML = "Attribute : Values : Description";
		}
	}
	if (parseInt(attrNum.value) < parseInt(previousNumberOfAttributes)) {
		let diff = previousNumberOfAttributes - attrNum.value;
		for (let i = 0; i < diff; i++) {
			buttonList.removeLastAttribute();
		}
	} else if (parseInt(attrNum.value) > parseInt(previousNumberOfAttributes)) {
		let diff = attrNum.value - previousNumberOfAttributes;
		for (let i = 0; i < diff; i++) {
			let testCodeInput = "<h1>Testing the code input</h1>";
			let newAttribute = new attribute();
			let exampleTest = new example("true", "This autofocuses the button when the page loads.", testCodeInput);
			exampleTest.description.elementObject.classList.add("attributeDescription");
			let exampleListTest = new exampleList();
			
			exampleListTest.addChild(exampleTest);
			newAttribute.addChild(exampleListTest);
			buttonList.addAttribute(newAttribute);
		}
	}
}

function generateAll() {
	let retreivedTitle = document.getElementById("titleContent").value;
	let retreivedDescription = document.getElementById("descriptionContent").value;
	testTitle.insertContent(retreivedTitle);
	testDescription.insertContent(retreivedDescription);
	
	for (let i = 1; i < buttonList.elementObject.children.length; i++) {
		let inputBox = buttonList.elementObject.children[i].querySelector(".codeinput");
		if (inputBox.value !== "") {
			buttonList.elementObject.children[i].querySelector(".codecontent").innerHTML = convertCodeToText(inputBox.value) + "<br>";
			buttonList.elementObject.children[i].querySelector(".renderedcode").innerHTML = inputBox.value + "<br>";
		}
		
		console.log(buttonList.elementObject.children[i].getElementsByClassName("codeinput"));
	}
}

function cleanup() {
	let retreivedTextAreas = document.getElementsByClassName("codeinput");
	let numElements = retreivedTextAreas.length;
	for (let i = 0; i < numElements; i++) {
		retreivedTextAreas[0].remove();
	}
}