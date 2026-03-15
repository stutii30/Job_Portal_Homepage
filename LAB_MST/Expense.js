let expenses = [];
let eindex = -1;

function addexpense() {

    let name = document.querySelector("#name").value;
    let amt = document.querySelector("#amt").value;
    let category = document.querySelector("#category").value;

    if (name === "" || amt === "" || category === "") {
        alert("Please fill all the fields");
        return;
    }

    const e = {
        name: name,
        amt: Number(amt),
        category: category
    };

    expenses.push(e);

    displayexpense();
    calculatetotal();

    document.querySelector("#name").value = "";
    document.querySelector("#amt").value = "";
    document.querySelector("#category").value = "";
}

function displayexpense() {

    let table = document.querySelector("#etable");
    table.innerHTML = "";

    expenses.forEach((exp, index) => {

        let row = `
        <tr>
            <td>${exp.name}</td>
            <td>${exp.amt}</td>
            <td>${exp.category}</td>
            <td>
                <button onclick="Editexpense(${index})">Edit</button>
                <button onclick="deleteExpense(${index})">Delete</button>
            </td>
        </tr>
        `;

        table.innerHTML += row;
    });
}

function deleteExpense(index) {

    expenses.splice(index, 1);

    displayexpense();
    calculatetotal();
}

function Editexpense(index){

    eindex = index;

    let exp = expenses[index];

    document.querySelector("#name").value = exp.name;
    document.querySelector("#amt").value = exp.amt;
    document.querySelector("#category").value = exp.category;
}

function updateExpense(){

    if(eindex === -1) return;

    let name = document.querySelector("#name").value;
    let amt = document.querySelector("#amt").value;
    let category = document.querySelector("#category").value;

    expenses[eindex] = {
        name: name,
        amt: Number(amt),
        category: category
    };

    eindex = -1;

    displayexpense();
    calculatetotal();

    document.querySelector("#name").value = "";
    document.querySelector("#amt").value = "";
    document.querySelector("#category").value = "";
}

function calculatetotal(){

    let total = expenses.reduce((sum, exp) => sum + exp.amt, 0);

    document.querySelector("#total").innerText = total;
}