function addStudent() {

    let name =
        document.getElementById("name").value;

    let department =
        document.getElementById("department").value;

    let email =
        document.getElementById("email").value;

    if(name === "" || department === "" || email === "") {

        alert("Please fill all fields");

        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${name} - ${department} - ${email}
    `;

    document
        .getElementById("studentList")
        .appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("email").value = "";
}