
// ===================================
// 1. CURRENT DATE
// ===================================

const dateElement = document.getElementById("currentDate");

dateElement.textContent = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
});


// ===================================
// 2. CHURN LINE CHART
// ===================================

const churnCanvas = document.getElementById("churnChart");

const monthlyLabels = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const churnValues = [
    12, 15, 13, 18, 16, 18.4,
    17, 19, 16, 20, 18, 18.4
];

const churnChart = new Chart(churnCanvas, {
    type: "line",

    data: {
        labels: monthlyLabels.slice(0, 6),

        datasets: [{
            label: "Churn Rate",
            data: churnValues.slice(0, 6),

            borderColor: "#4f46e5",
            backgroundColor: "rgba(79, 70, 229, 0.10)",

            fill: true,
            tension: 0.4,

            borderWidth: 2.5,

            pointBackgroundColor: "#4f46e5",
            pointRadius: 4,
            pointHoverRadius: 6
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                max: 25,

                ticks: {
                    callback: function(value) {
                        return value + "%";
                    },
                    font: {
                        size: 10
                    },
                    color: "#94a3b8"
                },

                grid: {
                    color: "#f1f5f9"
                }
            },

            x: {
                grid: {
                    display: false
                },

                ticks: {
                    color: "#94a3b8",
                    font: {
                        size: 10
                    }
                }
            }
        }
    }
});


// ===================================
// 3. CHANGE CHART PERIOD
// ===================================

document.getElementById("chartPeriod")
    .addEventListener("change", function() {

        const months = Number(this.value);

        churnChart.data.labels =
            monthlyLabels.slice(0, months);

        churnChart.data.datasets[0].data =
            churnValues.slice(0, months);

        churnChart.update();
    });


// ===================================
// 4. CUSTOMER DOUGHNUT CHART
// ===================================

const customerCanvas =
    document.getElementById("customerChart");

new Chart(customerCanvas, {

    type: "doughnut",

    data: {
        labels: ["Active Customers", "Churned Customers"],

        datasets: [{
            data: [81.6, 18.4],

            backgroundColor: [
                "#4f46e5",
                "#f97316"
            ],

            borderWidth: 0,
            hoverOffset: 8
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        cutout: "75%",

        plugins: {
            legend: {
                display: false
            }
        }
    }
});


// ===================================
// 5. CUSTOMER DATA
// ===================================

const customers = [

    {
        name: "Aarav Sharma",
        email: "aarav@gmail.com",
        plan: "Premium",
        charges: 1299,
        tenure: 24,
        risk: "Low",
        status: "Active"
    },

    {
        name: "Priya Verma",
        email: "priya@gmail.com",
        plan: "Basic",
        charges: 499,
        tenure: 3,
        risk: "High",
        status: "At Risk"
    },

    {
        name: "Rahul Singh",
        email: "rahul@gmail.com",
        plan: "Standard",
        charges: 899,
        tenure: 12,
        risk: "Medium",
        status: "Active"
    },

    {
        name: "Ananya Gupta",
        email: "ananya@gmail.com",
        plan: "Premium",
        charges: 1499,
        tenure: 36,
        risk: "Low",
        status: "Active"
    },

    {
        name: "Rohan Patel",
        email: "rohan@gmail.com",
        plan: "Basic",
        charges: 599,
        tenure: 2,
        risk: "High",
        status: "At Risk"
    }

];


// ===================================
// 6. DISPLAY CUSTOMER TABLE
// ===================================

const customerTable =
    document.getElementById("customerTable");

const customerCount =
    document.getElementById("customerCount");

function displayCustomers(data) {

    customerTable.innerHTML = "";

    data.forEach(customer => {

        const row = document.createElement("tr");

        const riskClass = customer.risk.toLowerCase();

        row.innerHTML = `
            <td>
                <span class="customer-name">
                    ${customer.name}
                </span>
                <br>
                <small>${customer.email}</small>
            </td>

            <td>${customer.plan}</td>

            <td>₹${customer.charges.toLocaleString("en-IN")}</td>

            <td>${customer.tenure} months</td>

            <td>
                <span class="risk ${riskClass}">
                    ${customer.risk}
                </span>
            </td>

            <td>
                <span class="status">
                    ${customer.status}
                </span>
            </td>
        `;

        customerTable.appendChild(row);

    });

    customerCount.textContent =
        `Showing ${data.length} customers`;

}

displayCustomers(customers);


// ===================================
// 7. SEARCH CUSTOMERS
// ===================================

const searchInput =
    document.getElementById("searchInput");

const riskFilter =
    document.getElementById("riskFilter");

function filterCustomers() {

    const searchValue =
        searchInput.value.toLowerCase();

    const selectedRisk =
        riskFilter.value;

    const filteredCustomers = customers.filter(customer => {

        const matchesSearch =
            customer.name.toLowerCase().includes(searchValue) ||
            customer.email.toLowerCase().includes(searchValue);

        const matchesRisk =
            selectedRisk === "all" ||
            customer.risk === selectedRisk;

        return matchesSearch && matchesRisk;

    });

    displayCustomers(filteredCustomers);

}

searchInput.addEventListener("input", filterCustomers);

riskFilter.addEventListener("change", filterCustomers);


// ===================================
// 8. EXPORT CUSTOMER DATA AS CSV
// ===================================

document.getElementById("exportBtn")
    .addEventListener("click", function() {

        const headers = [
            "Name",
            "Email",
            "Plan",
            "Monthly Charges",
            "Tenure",
            "Churn Risk",
            "Status"
        ];

        const rows = customers.map(customer => [
            customer.name,
            customer.email,
            customer.plan,
            customer.charges,
            customer.tenure,
            customer.risk,
            customer.status
        ]);

        const csvContent = [
            headers,
            ...rows
        ].map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "customer_data.csv";

        link.click();

        URL.revokeObjectURL(url);

    });
