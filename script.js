
let age = document.getElementById("age").valueAsNumber
let VIP = document.getElementById('VIP').checked;

if (VIP) {
    alert ('Yes du är VIP, du har tillgång till alla områden och behöver inte ange din ålder.');
} else {
    if (age >= 18) {
        alert ('Du är vuxen, välkommen in!');
    } else {
        alert ('Du är inte VIP och du är under 18 år, inträde nekas.');
    }
}