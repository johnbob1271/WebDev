const numOfAttr = document.getElementById("attributes");;
const attrNum = document.getElementById("numberOfAttributes");
attrNum.addEventListener("input", () => {
	numOfAttr.innerHTML = attrNum.value;
});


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