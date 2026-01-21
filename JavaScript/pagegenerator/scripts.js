const numOfAttr = document.getElementById("attributes");;
const attrNum = document.getElementById("numberOfAttributes");
attrNum.addEventListener("input", () => {
	numOfAttr.innerHTML = attrNum.value;
	console.log(numOfAttr.innerHTML);
});

const codeDiv = document.createElement("div");
document.body.insertAdjacentElement("beforeend", codeDiv);



function testing() {
	const heading = document.createElement("h1");
	const pageTitle = document.getElementById("pageTitle");
	heading.innerHTML = pageTitle.value;
	
	document.body.insertAdjacentElement("beforeend", heading);
	
	const description = document.createElement("p");
	const pageDescription = document.getElementById("pageDescription");
	description.innerHTML = pageDescription.value;
	
	document.body.insertAdjacentElement("beforeend", description);
}

//Creates a list for the number of attributes
function listAttr() {
	const attributes = document.createElement("ul");
	attributes.id = "attributesList";
	const numberofAttributes = Number(numOfAttr.innerHTML);
	console.log("Number of Attributes: " + numberofAttributes);
	for (let i = 0; i < numberofAttributes; i++) {
		const item = document.createElement("li");
		item.innerHTML = "test list item";
		attributes.appendChild(item);
	}
	codeDiv.appendChild(attributes);
}


function createListItem() {
	
}