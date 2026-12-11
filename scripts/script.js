const menuburger = document.getElementById("menuburger");

menuburger.style.display = "none";

function openMenu() {
	const menuburger = document.getElementById("menuburger");
	
	if (menuburger.style.display == "none") {
		menuburger.style.display = "";
	} else {
		menuburger.style.display = "none";
	}
}