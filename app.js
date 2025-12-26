let adminPassword = "admin123";

let achievements = JSON.parse(localStorage.getItem("achievements")) || [

    // Preloaded Sample Data
    {
        name: "Aarav Kumar",
        class: "10 A",
        roll: 12,
        activity: "Science & Tech Club",
        achievement: "State-Level Science Fair Winner",
        date: "2023-08-12",
        remarks: "Won 1st place for solar-powered water filter project."
    },
    {
        name: "Aarav Kumar",
        class: "10 A",
        roll: 12,
        activity: "Football Team",
        achievement: "Inter-School Football Championship",
        date: "2024-01-22",
        remarks: "Team finished as runners-up."
    },
    {
        name: "Diya Sharma",
        class: "9 B",
        roll: 7,
        activity: "Art Club",
        achievement: "District-Level Art Competition",
        date: "2022-11-09",
        remarks: "Secured 2nd place for watercolor painting."
    },
    {
        name: "Rohan Singh",
        class: "11 C",
        roll: 22,
        activity: "Computer Club",
        achievement: "Tech Quiz Finalist",
        date: "2023-09-18",
        remarks: "Reached finals among 40+ schools."
    }
];

// ---- Show Sections ----
function showSection(id) {
    document.getElementById("adminSection").classList.add("hidden");
    document.getElementById("studentSection").classList.add("hidden");
    document.getElementById(id).classList.remove("hidden");
}

// ---- Login ----
function loginAdmin() {
    if (document.getElementById("adminPass").value === adminPassword) {
        document.getElementById("adminControls").classList.remove("hidden");
        alert("Admin Login Successful!");
    } else {
        alert("Incorrect Password!");
    }
}

// ---- Add Achievement ----
function addAchievement() {
    let data = {
        name: document.getElementById("studentName").value,
        class: document.getElementById("studentClass").value,
        roll: document.getElementById("studentRoll").value,
        activity: document.getElementById("activity").value,
        achievement: document.getElementById("achievement").value,
        date: document.getElementById("achieveDate").value,
        remarks: document.getElementById("remarks").value
    };

    achievements.push(data);
    localStorage.setItem("achievements", JSON.stringify(achievements));

    alert("Achievement Added Successfully!");
}

// ---- Search + Filters ----
function searchAchievements() {
    let name = document.getElementById("searchStudent").value.toLowerCase();
    let activity = document.getElementById("filterActivity").value;
    let year = document.getElementById("filterYear").value;
    let result = document.getElementById("result");

    result.innerHTML = "";

    let filtered = achievements.filter(a => {
        return (
            (name === "" || a.name.toLowerCase() === name) &&
            (activity === "" || a.activity === activity) &&
            (year === "" || a.date.startsWith(year))
        );
    });

    if (filtered.length === 0) {
        result.innerHTML = "<p>No achievements found.</p>";
        return;
    }

    filtered.forEach(item => {
        result.innerHTML += `
            <div class="student-card">
                <h3>${item.name} (${item.class}) - Roll: ${item.roll}</h3>
                <p><b>Activity:</b> ${item.activity}</p>
                <p><b>Achievement:</b> ${item.achievement}</p>
                <p><b>Date:</b> ${item.date}</p>
                <p><b>Remarks:</b> ${item.remarks}</p>
            </div>
        `;
    });
}