var form = document.getElementById("form")

var nameInput = document.getElementById("name")
var emailInput = document.getElementById("email")
var phoneInput = document.getElementById("phone")
var passwordInput = document.getElementById("password")

var toggle = document.getElementById("toggle")

var strength = document.getElementById("strength")

var submissions = []

if(localStorage.getItem("submissions") != null)
{
submissions = JSON.parse(localStorage.getItem("submissions"))
}


nameInput.addEventListener("input", function(){

if(nameInput.value.length < 3)
{
document.getElementById("nameError").innerText = "Name must be at least 3 letters"
}
else
{
document.getElementById("nameError").innerText = ""
}

})


emailInput.addEventListener("input", function(){

if(emailInput.value.indexOf("@") == -1)
{
document.getElementById("emailError").innerText = "Email must contain @"
}
else
{
document.getElementById("emailError").innerText = ""
}

})


phoneInput.addEventListener("input", function(){

if(phoneInput.value.length != 10)
{
document.getElementById("phoneError").innerText = "Phone must be 10 digits"
}
else
{
document.getElementById("phoneError").innerText = ""
}

})


passwordInput.addEventListener("input", function(){

var value = passwordInput.value

var score = 0

if(value.length >= 6)
{
score = score + 1
}

if(value.match(/[A-Z]/))
{
score = score + 1
}

if(value.match(/[0-9]/))
{
score = score + 1
}

var width = score * 33

strength.style.width = width + "%"

if(width < 40)
{
strength.style.background = "red"
}
else if(width < 70)
{
strength.style.background = "orange"
}
else
{
strength.style.background = "green"
}

})


toggle.addEventListener("click", function(){

if(passwordInput.type == "password")
{
passwordInput.type = "text"
toggle.innerText = "Hide"
}
else
{
passwordInput.type = "password"
toggle.innerText = "Show"
}

})


form.addEventListener("submit", function(e){

e.preventDefault()

var data = {
name : nameInput.value,
email : emailInput.value,
phone : phoneInput.value
}

submissions.push(data)

localStorage.setItem("submissions", JSON.stringify(submissions))

alert("Form submitted")

form.reset()

strength.style.width = "0%"

})