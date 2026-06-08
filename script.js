let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const search = document.getElementById("search");

displayStudents();

form.addEventListener("submit", function(e){
    e.preventDefault();

    const student = {
        id: document.getElementById("studentId").value,
        name: document.getElementById("name").value,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    if(editIndex === -1){
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    localStorage.setItem("students", JSON.stringify(students));

    form.reset();
    displayStudents();
});

function displayStudents(filteredStudents = students){

    table.innerHTML = "";

    filteredStudents.forEach((student,index)=>{

        let row = `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.branch}</td>
            <td>${student.year}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>
                <button class="editBtn" onclick="editStudent(${index})">Edit</button>
                <button class="deleteBtn" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;

        table.innerHTML += row;
    });
}

function editStudent(index){

    const student = students[index];

    document.getElementById("studentId").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("branch").value = student.branch;
    document.getElementById("year").value = student.year;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;

    editIndex = index;
}

function deleteStudent(index){

    if(confirm("Are you sure you want to delete this student?")){

        students.splice(index,1);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();
    }
}

search.addEventListener("keyup", function(){

    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>
        student.id.toLowerCase().includes(value) ||
        student.name.toLowerCase().includes(value) ||
        student.branch.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});