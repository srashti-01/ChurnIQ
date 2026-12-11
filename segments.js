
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
// 2. SAMPLE CUSTOMER DATA
// ======================================

const customers = [

    {
        id: 1001,
        name: "Aarav Sharma",
        email: "aarav@gmail.com",
        plan: "Premium",
        charges: 1499,
        tenure: 30,
        risk: "Low",
        engagement: "High"
    },

    {
        id: 1002,
        name: "Priya Verma",
        email: "priya@gmail.com",
        plan: "Basic",
        charges: 499,
        tenure: 3,
        risk: "High",
        engagement: "Low"
    },

    {
        id: 1003,
        name: "Rahul Singh",
        email: "rahul@gmail.com",
        plan: "Standard",
        charges: 899,
        tenure: 15,
        risk: "Medium",
        engagement: "Medium"
    },

    {
        id: 1004,
        name: "Ananya Gupta",
        email: "ananya@gmail.com",
        plan: "Premium",
        charges: 1599,
        tenure: 40,
        risk: "Low",
        engagement: "High"
    },

    {
        id: 1005,
        name: "Rohan Patel",
        email: "rohan@gmail.com",
        plan: "Basic",
        charges: 599,
        tenure: 2,
        risk: "High",
        engagement: "Low"
    },

    {
        id: 1006,
        name: "Sneha Jain",
        email: "sneha@gmail.com",
        plan: "Standard",
        charges: 999,
        tenure: 28,
        risk: "Low",
        engagement: "High"
    },

    {
        id: 1007,
        name: "Karan Mehta",
        email: "karan@gmail.com",
        plan: "Premium",
        charges: 1799,
        tenure: 8,
        risk: "Medium",
        engagement: "High"
    },

    {
        id: 1008,
        name: "Neha Agarwal",
        email: "neha@gmail.com",
        plan: "Basic",
        charges: 499,
        tenure: 18,
        risk: "Low",
        engagement: "Low"
    },

    {
        id: 1009,
        name: "Ishita Mishra",
        email: "ishita@gmail.com",
        plan: "Standard",
        charges: 899,
        tenure: 5,
        risk: "Medium",
        engagement: "High"
    },

    {
        id: 1010,
        name: "Vikram Joshi",
        email: "vikram@gmail.com",
        plan: "Premium",
        charges: 1399,
        tenure: 32,
        risk: "High",
        engagement: "Medium"
    },

    {
        id: 1011,
        name: "Meera Kapoor",
        email: "meera@gmail.com",
        plan: "Basic",
        charges: 399,
        tenure: 20,
        risk: "Low",
        engagement: "Low"
    },

    {
        id: 1012,
        name: "Aditya Rao",
        email: "aditya@gmail.com",
        plan: "Standard",
        charges: 1099,
        tenure: 26,
        risk: "Low",
        engagement: "High"
    }

];


// ======================================
// 3. SEGMENT DEFINITIONS
// ======================================

const segmentNames = [
    "High Value",
    "Loyal",
    "New",
    "At Risk",
    "Low Engagement"
];

const segmentColors = [
    "#8b5cf6",
    "#10b981",
    "#3b82f6",
    "#f43f5e",
    "#f59e0b"
];


// ======================================
// 4. CUSTOMER SEGMENTATION LOGIC
// ======================================

function assignSegment(customer) {

    // Priority 1: At Risk
    if (customer.risk === "High") {
        return "At Risk";
    }

    // Priority 2: Low Engagement
    if (customer.engagement === "Low") {
        return "Low Engagement";
    }

    // Priority 3: New Customers
    if (customer.tenure <= 6) {
        return "New";
    }

    // Priority 4: High Value
    if (customer.charges >= 1200) {
        return "High Value";
    }

    // Priority 5: Loyal
    if (customer.tenure >= 24) {
        return "Loyal";
    }

    // Remaining customers
    return "New";
}


// Assign a segment to every customer

customers.forEach(customer => {
    customer.segment = assignSegment(customer);
});


// ======================================
// 5. CALCULATE SEGMENT COUNTS
// ======================================

function getSegmentCounts() {

    const counts = {};

    segmentNames.forEach(segment => {
        counts[segment] = customers.filter(
            customer => customer.segment === segment
        ).length;
    });

    return counts;

}

const counts = getSegmentCounts();


// ======================================
// 6. UPDATE OVERVIEW CARDS
// ======================================

document.getElementById("totalCustomers")
    .textContent = customers.length;

document.getElementById("highValueCount")
    .textContent = counts["High Value"];

document.getElementById("loyalCount")
    .textContent = counts["Loyal"];

document.getElementById("atRiskCount")
    .textContent = counts["At Risk"];


document.getElementById("cardHighValue")
    .textContent = counts["High Value"];

document.getElementById("cardLoyal")
    .textContent = counts["Loyal"];

document.getElementById("cardNew")
    .textContent = counts["New"];

document.getElementById("cardAtRisk")
    .textContent = counts["At Risk"];

document.getElementById("cardLowEngagement")
    .textContent = counts["Low Engagement"];


// ======================================
// 7. DOUGHNUT CHART
// ======================================

const segmentChart = new Chart(
    document.getElementById("segmentChart"),
    {
        type: "doughnut",

        data: {
            labels: segmentNames,

            datasets: [{
                data: segmentNames.map(
                    segment => counts[segment]
                ),

                backgroundColor: segmentColors,
                borderWidth: 0,
                hoverOffset: 7
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "68%",

            plugins: {
                legend: {
                    display: false
                }
            }
        }
    }
);


// ======================================
// 8. CUSTOM CHART LEGEND
// ======================================

const chartLegend =
    document.getElementById("chartLegend");

segmentNames.forEach((segment, index) => {

    const item = document.createElement("span");

    const dot = document.createElement("i");

    dot.className = "legend-dot";

    dot.style.background = segmentColors[index];

    item.append(dot, document.createTextNode(segment));

    chartLegend.appendChild(item);

});


// ======================================
// 9. BAR CHART
// ======================================

const comparisonChart = new Chart(
    document.getElementById("comparisonChart"),
    {
        type: "bar",

        data: {
            labels: segmentNames,

            datasets: [{
                label: "Customers",

                data: segmentNames.map(
                    segment => counts[segment]
                ),

                backgroundColor: segmentColors,

                borderRadius: 6,
                barThickness: 24
            }]
        },

        options: {
            indexAxis: "y",

            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                x: {
                    beginAtZero: true,

                    ticks: {
                        precision: 0,
                        color: "#94a3b8",
                        font: {
                            size: 10
                        }
                    },

                    grid: {
                        color: "#f1f5f9"
                    }
                },

                y: {
                    ticks: {
                        color: "#64748b",
                        font: {
                            size: 10
                        }
                    },

                    grid: {
                        display: false
                    }
                }
            }
        }
    }
);


// ======================================
// 10. DISPLAY CUSTOMER TABLE
// ======================================

const tableBody =
    document.getElementById("segmentTableBody");

const resultCount =
    document.getElementById("segmentResultCount");


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


function displayCustomers(data) {

    tableBody.innerHTML = "";

    if (data.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:30px;">
                    No customers found.
                </td>
            </tr>
        `;

    }

    data.forEach(customer => {

        const row = document.createElement("tr");

        const badgeClass =
            customer.segment.toLowerCase()
                .replace(/\s+/g, "-");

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
                ₹${customer.charges.toLocaleString("en-IN")}
            </td>

            <td>${customer.tenure} months</td>

            <td>
                <span class="risk ${customer.risk.toLowerCase()}">
                    ${escapeHTML(customer.risk)}
                </span>
            </td>

            <td>
                <span class="segment-badge ${badgeClass}">
                    ${escapeHTML(customer.segment)}
                </span>
            </td>

        `;

        tableBody.appendChild(row);

    });

    resultCount.textContent =
        `Showing ${data.length} of ${customers.length} customers`;

}

displayCustomers(customers);


// ======================================
// 11. SEARCH AND FILTER
// ======================================

const searchInput =
    document.getElementById("searchSegment");

const segmentFilter =
    document.getElementById("segmentFilter");


function filterCustomers() {

    const search =
        searchInput.value.toLowerCase().trim();

    const selectedSegment =
        segmentFilter.value;

    const filtered = customers.filter(customer => {

        const matchesSearch =
            customer.name.toLowerCase().includes(search) ||
            customer.email.toLowerCase().includes(search);

        const matchesSegment =
            selectedSegment === "all" ||
            customer.segment === selectedSegment;

        return matchesSearch && matchesSegment;

    });

    displayCustomers(filtered);

}


searchInput.addEventListener("input", filterCustomers);

segmentFilter.addEventListener("change", filterCustomers);


// ======================================
// 12. CLICK SEGMENT CARDS TO FILTER
// ======================================

const segmentCards =
    document.querySelectorAll(".segment-card");

segmentCards.forEach(card => {

    card.addEventListener("click", function() {

        const selected = this.dataset.segment;

        segmentCards.forEach(item => {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

        segmentFilter.value = selected;

        filterCustomers();

    });

});


// ======================================
// 13. CLEAR FILTERS
// ======================================

document.getElementById("clearFilter")
    .addEventListener("click", function() {

        searchInput.value = "";

        segmentFilter.value = "all";

        segmentCards.forEach(card => {
            card.classList.remove("selected");
        });

        displayCustomers(customers);

    });


// ======================================
// 14. EXPORT CSV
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
            "Engagement",
            "Segment"
        ];

        const rows = customers.map(customer => [
            customer.id,
            customer.name,
            customer.email,
            customer.plan,
            customer.charges,
            customer.tenure,
            customer.risk,
            customer.engagement,
            customer.segment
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

        link.download = "customer_segments.csv";

        link.click();

        URL.revokeObjectURL(url);

    });
