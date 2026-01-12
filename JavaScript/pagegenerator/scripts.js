const numOfAttr = document.getElementById("attributes");;
const attrNum = document.getElementById("numberOfAttributes");
attrNum.addEventListener("input", () => {
	numOfAttr.innerHTML = attrNum.value;
});


function testing() {
	const heading = document.createElement("h1");
	const code = document.getElementById("code");
	heading.innerHTML = code.value;
	
	document.body.insertAdjacentElement("beforeend", heading);
}