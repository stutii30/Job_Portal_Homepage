document.addEventListener("DOMContentLoaded", function () {

    const postBtn = document.querySelectorAll("post-btn");
    const postSection = document.querySelectorAll("post-section");
    const form = document.querySelectorAll("details");
    const container = document.querySelectorAll("jobContainer");
    const searchInput = document.querySelectorAll("searchInput");
    let jobs = [];
    let editIndex = null;
    postBtn.addEventListener("click", function (e) {
        e.preventDefault();
        postSection.style.display = "block";
        window.scrollTo(0, document.body.scrollHeight);
    });
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const job = {
            title: document.querySelectorAll("title").value,
            company: document.querySelectorAll("cname").value,
            location: document.querySelectorAll("location").value,
            description: document.querySelectorAll("description").value,
            salary: document.querySelectorAll("salary").value
        };
        if (editIndex === null) {
            jobs.push(job);
        } else {
            jobs[editIndex] = job;
            editIndex = null;
        }
        form.reset();
        postSection.style.display = "none";
        renderJobs();
    });
    function renderJobs(filter = "") {
        container.innerHTML = "";
        jobs
            .filter(job =>
                job.title.toLowerCase().includes(filter) ||
                job.company.toLowerCase().includes(filter) ||
                job.location.toLowerCase().includes(filter)
            )
            .forEach((job, index) => {
                const card = document.createElement("div");
                card.classList.add("job-card");
                card.innerHTML = `
                    <h3>${job.title}</h3>
                    <p><strong>Company:</strong> ${job.company}</p>
                    <p><strong>Location:</strong> ${job.location}</p>
                    <p>${job.description}</p>
                    <p><strong>Salary:</strong> ₹${job.salary}</p>
                    <button class="edit">Edit</button>
                    <button class="delete">Delete</button>
                    <hr>
                `;
                card.querySelector(".delete").addEventListener("click", function () {
                    jobs.splice(index, 1);
                    renderJobs(searchInput.value.toLowerCase());
                });

                card.querySelector(".edit").addEventListener("click", function () {
                    document.querySelectorAll("title").value = job.title;
                    document.querySelectorAll("cname").value = job.company;
                    document.querySelectorAll("location").value = job.location;
                    document.querySelectorAll("description").value = job.description;
                    document.querySelectorAll("salary").value = job.salary;
                    editIndex = index;
                    postSection.style.display = "block";
                    window.scrollTo(0, document.body.scrollHeight);
                });
                container.appendChild(card);
            });
    }
    searchInput.addEventListener("input", function () {
        renderJobs(searchInput.value.toLowerCase());
    });
});