
// ======================================
// 1. CURRENT DATE
// ======================================

document.getElementById("currentDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });


// ======================================
// 2. CUSTOMER DATABASE (SAMPLE DATA)
// ======================================

let customers = [

    {
        id: 1001,
        name: "Aarav Sharma",
        email: "aarav@gmail.com",
        plan: "Premium",
        charges: 1299,
        tenure: 24,
        risk: "Low",
        status: "Active"
    },

    {
        id: 1002,
        name: "Priya Verma",
        email: "priya@gmail.com",
        plan: "Basic",
        charges: 499,
        tenure: 3,
        risk: "High",
        status: "At Risk"
    },

    {
        id: 1003,
        name: "Rahul Singh",
        email: "rahul@gmail.com",
        plan: "Standard",
        charges: 899,
        tenure: 12,
        risk: "Medium",
        status: "Active"
    },

    {
        id: 1004,
        name: "Ananya Gupta",
        email: "ananya@gmail.com",
        plan: "Premium",
        charges: 1499,
        tenure: 36,
        risk: "Low",
        status: "Active"
    },

    {
        id: 1005,
        name: "Rohan Patel",
        email: "rohan@gmail.com",
        plan: "Basic",
        charges: 599,
        tenure: 2,
        risk: "High",
        status: "At Risk"
    },

    {
        id: 1006,
        name: "Sneha Jain",
        email: "sneha@gmail.com",
        plan: "Standard",
        charges: 999,
        tenure: 18,
        risk: "Low",
        status: "Active"
    },

    {
        id: 1007,
        name: "Karan Mehta",
        email: "karan@gmail.com",
        plan: "Premium",
        charges: 1599,
        tenure: 5,
        risk: "High",
        status: "Churned"
    },

    {
        id: 1008,
        name: "Neha Agarwal",
        email: "neha@gmail.com",
        plan: "Basic",
        charges: 499,
        tenure: 9,
        risk: "Medium",
        status: "Active"
    }

];


// ======================================
// 3. HTML ESCAPING
// ======================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ======================================
// 4. DISPLAY CUSTOMERS
// ======================================

const tableBody =
    document.getElementById("customersTableBody");

const resultCount =
    document.getElementById("resultCount");

function displayCustomers(data) {

    tableBody.innerHTML = "";

    if (data.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;padding:30px;">
                    No customers found.
                </td>
            </tr>
        `;

    }

    data.forEach(customer => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <span class="customer-name">
                    ${escapeHTML(customer.name)}
                </span>
                <br>
                <small>${escapeHTML(customer.email)}</small>
            </td>

            <td>${escapeHTML(customer.plan)}</td>

            <td>
                ₹${Number(customer.charges).toLocaleString("en-IN")}
            </td>

            <td>${customer.tenure} months</td>

            <td>
                <span class="risk ${customer.risk.toLowerCase()}">
                    ${escapeHTML(customer.risk)}
                </span>
            </td>

            <td>
                <span class="status">
                    ${escapeHTML(customer.status)}
                </span>
            </td>

            <td>
                <button class="action-btn"
                    data-customer-id="${customer.id}">
                    View Details
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

    resultCount.textContent =
        `Showing ${data.length} of ${customers.length} customers`;

}

displayCustomers(customers);


// ======================================
// 5. SEARCH AND FILTER CUSTOMERS
// ======================================

const searchInput =
    document.getElementById("searchCustomer");

const planFilter =
    document.getElementById("planFilter");

const statusFilter =
    document.getElementById("statusFilter");

const riskFilter =
    document.getElementById("riskFilter");


function filterCustomers() {

    const search =
        searchInput.value.toLowerCase().trim();

    const selectedPlan = planFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedRisk = riskFilter.value;

    const filtered = customers.filter(customer => {

        const matchesSearch =
            customer.name.toLowerCase().includes(search) ||
            customer.email.toLowerCase().includes(search);

        const matchesPlan =
            selectedPlan === "all" ||
            customer.plan === selectedPlan;

        const matchesStatus =
            selectedStatus === "all" ||
            customer.status === selectedStatus;

        const matchesRisk =
            selectedRisk === "all" ||
            customer.risk === selectedRisk;

        return (
            matchesSearch &&
            matchesPlan &&
            matchesStatus &&
            matchesRisk
        );

    });

    displayCustomers(filtered);

}

searchInput.addEventListener("input", filterCustomers);
planFilter.addEventListener("change", filterCustomers);
statusFilter.addEventListener("change", filterCustomers);
riskFilter.addEventListener("change", filterCustomers);


// ======================================
// 6. CUSTOMER DETAILS MODAL
// ======================================

const customerModal =
    document.getElementById("customerModal");

const customerDetails =
    document.getElementById("customerDetails");

tableBody.addEventListener("click", function(event) {

    const button = event.target.closest("[data-customer-id]");

    if (!button) return;

    const id = Number(button.dataset.customerId);

    const customer = customers.find(item => item.id === id);

    if (!customer) return;

    const initials = customer.name
        .split(" ")
        .map(word => word[0])
        .join("")
        .slice(0, 2);

    customerDetails.innerHTML = `

        <div class="detail-profile">

            <div class="detail-avatar">
                ${escapeHTML(initials)}
            </div>

            <h3>${escapeHTML(customer.name)}</h3>

            <p>${escapeHTML(customer.email)}</p>

            <br>

            <span class="risk ${customer.risk.toLowerCase()}">
                ${escapeHTML(customer.risk)} Risk
            </span>

        </div>

        <div class="detail-grid">

            <div class="detail-item">
                <small>Customer ID</small>
                <strong>#${customer.id}</strong>
            </div>

            <div class="detail-item">
                <small>Subscription Plan</small>
                <strong>${escapeHTML(customer.plan)}</strong>
            </div>

            <div class="detail-item">
                <small>Monthly Charges</small>
                <strong>₹${Number(customer.charges).toLocaleString("en-IN")}</strong>
            </div>

            <div class="detail-item">
                <small>Customer Tenure</small>
                <strong>${customer.tenure} Months</strong>
            </div>

            <div class="detail-item">
                <small>Churn Risk</small>
                <strong>${escapeHTML(customer.risk)}</strong>
            </div>

            <div class="detail-item">
                <small>Customer Status</small>
                <strong>${escapeHTML(customer.status)}</strong>
            </div>

        </div>

    `;

    customerModal.classList.add("show");

});


// Close details modal

document.getElementById("closeModal")
    .addEventListener("click", () => {
        customerModal.classList.remove("show");
    });


// ======================================
// 7. ADD NEW CUSTOMER
// ======================================

const addModal =
    document.getElementById("addModal");

document.getElementById("addCustomerBtn")
    .addEventListener("click", () => {
        addModal.classList.add("show");
    });


document.getElementById("closeAddModal")
    .addEventListener("click", () => {
        addModal.classList.remove("show");
    });


document.getElementById("addCustomerForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("newName").value.trim();

        const email =
            document.getElementById("newEmail").value.trim();

        const plan =
            document.getElementById("newPlan").value;

        const charges =
            Number(document.getElementById("newCharges").value);

        const tenure =
            Number(document.getElementById("newTenure").value);

        if (customers.some(customer =>
            customer.email.toLowerCase() === email.toLowerCase()
        )) {
            alert("This email already exists!");
            return;
        }

        const newCustomer = {

            id: Math.max(1000, ...customers.map(c => c.id)) + 1,

            name,
            email,
            plan,
            charges,
            tenure,

            // Temporary demo risk rule
            risk: tenure < 6 ? "High" :
                  tenure < 12 ? "Medium" : "Low",

            status: "Active"

        };

        customers.unshift(newCustomer);

        this.reset();

        addModal.classList.remove("show");

        filterCustomers();

        alert("Customer added successfully!");

    });


// ======================================
// 8. EXPORT CUSTOMERS TO CSV
// ======================================

document.getElementById("exportBtn")
    .addEventListener("click", function() {

        const headers = [
            "Customer ID",
            "Name",
            "Email",
            "Plan",
            "Monthly Charges",
            "Tenure",
            "Churn Risk",
            "Status"
        ];

        const rows = customers.map(c => [
            c.id,
            c.name,
            c.email,
            c.plan,
            c.charges,
            c.tenure,
            c.risk,
            c.status
        ]);

        const csv = [headers, ...rows]
            .map(row =>
                row.map(value =>
                    `"${String(value).replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "customers.csv";

        link.click();

        URL.revokeObjectURL(url);

    });


// ======================================
// 9. CLOSE MODALS ON OUTSIDE CLICK
// ======================================

[customerModal, addModal].forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            modal.classList.remove("show");
        }

    });

});
