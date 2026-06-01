document.getElementById("enterBtn").addEventListener("click", myFunction);

function myFunction() {
console.log("Funktionen körs")

	let age = document.getElementById("age").valueAsNumber;
	let vip = document.getElementById("vip").checked;

	if (vip) {
		alert("Welcome my best VIP customer.")
	} else {
		if (age >= 18) {
			alert("Access granted!")
		} else {
			alert("Access denied!")
		}
	}
}
