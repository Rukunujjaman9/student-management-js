// Main data array
let studentData = [];
let editIdx = null;

// Select elements once to use later
const nameField = document.getElementById('nameInput');
const ageField = document.getElementById('ageInput');
const gradeField = document.getElementById('gradeInput');
const saveBtn = document.getElementById('actionBtn');

// Function to update the table UI
function updateUI() {
    const listBody = document.getElementById('dataList');
    listBody.innerHTML = ''; // clear table first

    studentData.forEach((item, index) => {
        const row = `<tr>
            <td>${item.name}</td>
            <td>${item.age}</td>
            <td>${item.grade}</td>
            <td>
                <button class="edit-btn" onclick="startEdit(${index})">Edit</button>
                <button class="delete-btn" onclick="removeItem(${index})">Delete</button>
            </td>
        </tr>`;
        listBody.innerHTML += row;
    });
}

// Function triggered by the main button
function handleSave() {
    const name = nameField.value.trim();
    const age = ageField.value.trim();
    const grade = gradeField.value.trim();

    if (!name || !age || !grade) {
        alert("Please fill out all fields!");
        return;
    }

    const currentObject = { name, age, grade };

    if (editIdx === null) {
        // Create mode
        studentData.push(currentObject);
    } else {
        // Update mode
        studentData[editIdx] = currentObject;
        editIdx = null; // reset edit state
        saveBtn.innerText = "Add Student";
        saveBtn.style.backgroundColor = "#4f46e5";
    }

    // Reset inputs and refresh table
    nameField.value = '';
    ageField.value = '';
    gradeField.value = '';
    updateUI();
}

function startEdit(index) {
    const target = studentData[index];
    nameField.value = target.name;
    ageField.value = target.age;
    gradeField.value = target.grade;
    
    editIdx = index;
    saveBtn.innerText = "Save Changes";
    saveBtn.style.backgroundColor = "#16a34a";
}

function removeItem(index) {
    if (confirm("Do you want to delete this record?")) {
        studentData.splice(index, 1);
        updateUI();
    }
}