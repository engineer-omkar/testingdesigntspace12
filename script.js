const internData = [
    {
        ref: "INT-2026-001",
        name: "Omkar Bhosale",
        role: "Frontend Intern",
        department: "Web Development",
        duration: "Jan 2026 - Jun 2026",
        status: "Active"
    },

    {
        ref: "INT-2026-002",
        name: "Aditi Sharma",
        role: "UI/UX Intern",
        department: "Design",
        duration: "Jan 2026 - Jun 2026",
        status: "Active"
    },

    {
        ref: "INT-2026-003",
        name: "Rahul Patil",
        role: "Backend Intern",
        department: "Software Development",
        duration: "Jan 2026 - Jun 2026",
        status: "Active"
    }
];

function verifyIntern(){

    const refValue = document.getElementById("refInput").value.trim();
    const resultBox = document.getElementById("resultBox");

    const person = internData.find(p => p.ref === refValue);

    if(person){
        resultBox.innerHTML = `
            <p><strong>Name:</strong> ${person.name}</p>
            <p><strong>Reference No:</strong> ${person.ref}</p>
            <p><strong>Role:</strong> ${person.role}</p>
            <p><strong>Department:</strong> ${person.department}</p>
            <p><strong>Duration:</strong> ${person.duration}</p>
            <p><strong>Status:</strong> ${person.status}</p>
        `;
    } else {
        resultBox.innerHTML = `<p style="color:red;">No Record Found</p>`;
    }
}