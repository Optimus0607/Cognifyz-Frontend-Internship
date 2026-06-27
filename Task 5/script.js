const button = document.getElementById("loadBtn");

button.addEventListener("click", loadUsers);

function loadUsers(){

document.getElementById("loader").innerHTML =
"<p>Loading users...</p>";

fetch("https://jsonplaceholder.typicode.com/users")

.then(response => response.json())

.then(data => {

let output = "";

data.forEach(user => {

output += `
<div class="card">
<h3>${user.name}</h3>
<p><strong>Email:</strong> ${user.email}</p>
<p><strong>Phone:</strong> ${user.phone}</p>
<p><strong>City:</strong> ${user.address.city}</p>
<p><strong>Company:</strong> ${user.company.name}</p>
</div>
`;

});

document.getElementById("loader").innerHTML = "";
document.getElementById("userContainer").innerHTML = output;

})

.catch(error => {

document.getElementById("loader").innerHTML =
"<p>Error loading data!</p>";

console.log(error);

});

}