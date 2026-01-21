function convertCodeToText(content) {
	let converted = "";
	for (let i = 0; i < content.length; i++) {
		if (content[i] === "<") {
			converted += "&lt;";
		} else if (content[i] === ">"){
			converted += "&gt;";
		} else {
			converted += content[i];
		}
	}
	
	return converted;
}

class pageElement {
	constructor(type, content="none") {
		this.type = type;
		this.content = content;
		this.elementObject = document.createElement(type);
	}
	
	getElement() {
		return this.elementObject;
	}
	
	getType() {
		return this.type;
	}
	
	insertContent(content="none") {
		this.elementObject.innerHTML = content;
	}
	
	addChild(child) {
		this.elementObject.append(child.elementObject);
	}
	
	render() {
		document.body.insertAdjacentElement("beforeend", this.elementObject);
	}
}

class section extends pageElement {
	constructor() {
		super("div");
	}
}

class textElement extends pageElement {
	constructor(content="none") {
		super("div");
		this.content = content;
		this.elementObject.innerHTML = this.content;
	}
	
	changeText(content) {
		this.content = content;
		this.elementObject.innerHTML = this.content;
	}
}

class titleElement extends pageElement {
	constructor(content="Title Element") {
		super("h1", content);
	}
}

class descriptionElement extends pageElement {
	constructor(content="Description Element") {
		super("p", content);
		this.elementObject.innerHTML = content;
	}
}

class attribute extends pageElement {
	constructor(name="attribute", values="values", description="description") {
		super("li", "Test Attribute");
		this.name = name;
		this.values = values;
		this.description = description;
		this.elementObject.innerHTML = "<b>" + this.name + "</b> : " + this.values + " : " + this.description;
	}
	
	getName() {
		return this.name;
	}
	
	getValues() {
		return this.values;
	}
	
	getDescription() {
		return this.description;
	}
	
	update() {
		this.elementObject.innerHTML = "<b>" + this.name + "</b> : " + this.values + " : " + this.description;
	}
}

class attributeList extends pageElement {
	constructor(name="name", title="title") {
		super("ul")
		this.name = name;
		let tempTitle = document.createElement("b");
		tempTitle.innerHTML = title;
		this.title = tempTitle;
		this.elementObject.append(this.title);
		this.elementObject.id = this.name;
	}
	
	getName() {
		return this.name;
	}
	
	addAttribute(newAttribute) {
		this.addChild(newAttribute);
	}
	
	removeLastAttribute() {
		this.elementObject.lastElementChild.remove();
	}
}

class example extends pageElement {
	constructor(value="none", description="Description Content", codeContent="none") {
		super("li");
		this.value = value;
		this.mainText = new textElement("<b>Value: " + value + "</b>");
		this.description = new descriptionElement(description);
		this.codeContent = codeContent;
		this.mainCode = new codeSection(this.codeContent);
		this.mainRender = new renderSection(this.codeContent);
		this.addChild(this.mainText);
		this.addChild(this.description);
		this.addChild(this.mainCode);
		this.addChild(this.mainRender);
		let codeInput = new textBox("Code Input ...");
		let attributeName = new textBox("Attribute Name ...");
		let attributeValue = new textBox("Attribute Values ...");
		let attributeDescription = new textBox("Attribute Description ...");
		this.addChild(codeInput);
		this.addChild(attributeName);
		this.addChild(attributeValue);
		this.addChild(attributeDescription);
		
	}
}

class exampleList extends pageElement {
	constructor(title) {
		super("ol");
	}
}

class codeSection extends section {
	constructor(codeContent="none") {
		super();
		this.mainText = new textElement("<b>Code: </b>");
		this.codeContent = new textElement(convertCodeToText(codeContent));
		this.codeContent.elementObject.classList.add("codecontent");
		this.addChild(this.mainText);
		this.addChild(this.codeContent);
	}
}

class renderSection extends section {
	constructor(codeContent="none") {
		super();
		this.mainText = new textElement("<b>Render: </b>");
		this.codeContent = new textElement(codeContent);;
		this.codeContent.elementObject.classList.add("renderedcode");
		this.addChild(this.mainText);
		this.addChild(this.codeContent);
	}
}

class textBox extends pageElement {
	constructor(placeholder="placeholder") {
		super("textarea");
		this.elementObject.classList.add("codeinput");
		this.elementObject.cols = "50";
		this.elementObject.rows = "8";
		this.elementObject.placeholder = placeholder;
	}
}