// Job Data

const jobs = [

    {
        id: 1,
        title: "Frontend Developer",
        company: "Tech Solutions",
        location: "Colombo",
        category: "IT",
        salary: "Rs. 80,000 - 120,000",
        type: "Full Time"
    },

    {
        id: 2,
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "Remote",
        category: "Design",
        salary: "Rs. 60,000 - 90,000",
        type: "Remote"
    },

    {
        id: 3,
        title: "Data Analyst",
        company: "DataTech",
        location: "Colombo",
        category: "IT",
        salary: "Rs. 90,000 - 130,000",
        type: "Full Time"
    },

    {
        id: 4,
        title: "Marketing Executive",
        company: "Global Marketing",
        location: "Jaffna",
        category: "Marketing",
        salary: "Rs. 50,000 - 75,000",
        type: "Full Time"
    },

    {
        id: 5,
        title: "Account Assistant",
        company: "Finance Group",
        location: "Vavuniya",
        category: "Finance",
        salary: "Rs. 45,000 - 65,000",
        type: "Part Time"
    },

    {
        id: 6,
        title: "Web Developer",
        company: "Digital World",
        location: "Remote",
        category: "IT",
        salary: "Rs. 100,000 - 150,000",
        type: "Remote"
    }

];


// Display Jobs

function displayJobs(jobList) {

    const container = document.getElementById("jobContainer");

    container.innerHTML = "";

    if (jobList.length === 0) {

        container.innerHTML =
            "<p>No jobs found. Try another search.</p>";

        return;
    }

    jobList.forEach(job => {

        const isSaved = getSavedJobs().includes(job.id);

        const card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `

            <h3>${job.title}</h3>

            <p class="company">
                ${job.company}
            </p>

            <p class="job-info">
                Location: ${job.location}
            </p>

            <p class="job-info">
                Salary: ${job.salary}
            </p>

            <p class="job-info">
                Job Type: ${job.type}
            </p>

            <span class="job-category">
                ${job.category}
            </span>

            <div class="job-actions">

                <button
                    class="apply-btn"
                    onclick="openModal(${job.id})">
                    Apply Now
                </button>

                <button
                    class="save-btn ${isSaved ? 'saved' : ''}"
                    onclick="toggleSave(${job.id})">
                    ${isSaved ? 'Saved' : 'Save Job'}
                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


// Search and Filter Jobs

function searchJobs() {

    const searchValue =
        document.getElementById("searchInput")
        .value.toLowerCase();

    const categoryValue =
        document.getElementById("categoryFilter").value;

    const locationValue =
        document.getElementById("locationFilter").value;

    const filteredJobs = jobs.filter(job => {

        const matchesSearch =
            job.title.toLowerCase().includes(searchValue) ||
            job.company.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            job.category === categoryValue;

        const matchesLocation =
            locationValue === "All" ||
            job.location === locationValue;

        return matchesSearch &&
               matchesCategory &&
               matchesLocation;

    });

    displayJobs(filteredJobs);

}


// Search while typing

document.getElementById("searchInput")
    .addEventListener("input", searchJobs);


// Filter when selection changes

document.getElementById("categoryFilter")
    .addEventListener("change", searchJobs);

document.getElementById("locationFilter")
    .addEventListener("change", searchJobs);


// Get Saved Jobs

function getSavedJobs() {

    return JSON.parse(
        localStorage.getItem("savedJobs") || "[]"
    );

}


// Save and Remove Favourite Jobs

function toggleSave(id) {

    let savedJobs = getSavedJobs();

    if (savedJobs.includes(id)) {

        savedJobs = savedJobs.filter(jobId => jobId !== id);

        alert("Job removed from saved list!");

    } else {

        savedJobs.push(id);

        alert("Job saved successfully!");

    }

    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );

    searchJobs();

}


// Application Modal

let selectedJobId = null;

function openModal(id) {

    selectedJobId = id;

    document.getElementById("applicationModal")
        .style.display = "flex";

}


function closeModal() {

    document.getElementById("applicationModal")
        .style.display = "none";

}


// Submit Application

document.getElementById("applicationForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("applicantName").value;

        const email =
            document.getElementById("applicantEmail").value;

        const phone =
            document.getElementById("applicantPhone").value;

        const message =
            document.getElementById("applicantMessage").value;

        const job = jobs.find(job => job.id === selectedJobId);

        const application = {

            name: name,
            email: email,
            phone: phone,
            message: message,
            jobTitle: job.title,
            company: job.company,
            date: new Date().toLocaleDateString()

        };

        let applications = JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

        applications.push(application);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        alert("Your application submitted successfully!");

        this.reset();

        closeModal();

    });


// Display Jobs When Page Loads

displayJobs(jobs);