
// Sample monthly report data
const monthlyReports = [
    { month: "May", total: 420, retained: 378, churned: 42 },
    { month: "June", total: 450, retained: 405, churned: 45 },
    { month: "July", total: 480, retained: 422, churned: 58 },
    { month: "August", total: 510, retained: 449, churned: 61 },
    { month: "September", total: 540, retained: 470, churned: 70 },
    { month: "October", total: 570, retained: 490, churned: 80 },
    { month: "November", total: 600, retained: 510, churned: 90 },
    { month: "December", total: 630, retained: 535, churned: 95 }
];

const periodFilter = document.getElementById("periodFilter");
const tableBody = document.getElementById("reportTableBody");

let performanceChart;

// Calculate churn and retention percentages
function getRates(report) {
    const churnRate = (report.churned / report.total) * 100;
    const retentionRate = (report.retained / report.total) * 100;

    return {
        churnRate: churnRate.toFixed(1),
        retentionRate: retentionRate.toFixed(1)
    };
}

// Get selected report data
function getFilteredReports() {
    const selectedPeriod = periodFilter.value;

    if (selectedPeriod === "last3") {
        return monthlyReports.slice(-3);
    }

    if (selectedPeriod === "last6") {
        return monthlyReports.slice(-6);
    }

    return monthlyReports;
}

// Update summary cards
function updateSummary(reports) {
    const totalCustomers = reports.reduce(
        (sum, report) => sum + report.total, 0
    );

    const retainedCustomers = reports.reduce(
        (sum, report) => sum + report.retained, 0
    );

    const churnedCustomers = reports.reduce(
        (sum, report) => sum + report.churned, 0
    );

    const averageChurn = totalCustomers
        ? (churnedCustomers / totalCustomers) * 100
        : 0;

    document.getElementById("totalCustomers").textContent =
        totalCustomers.toLocaleString("en-IN");

    document.getElementById("retainedCustomers").textContent =
        retainedCustomers.toLocaleString("en-IN");

    document.getElementById("churnedCustomers").textContent =
        churnedCustomers.toLocaleString("en-IN");

    document.getElementById("averageChurn").textContent =
        averageChurn.toFixed(1) + "%";

    document.getElementById("reportDate").textContent =
        reports.length + " months selected";
}

// Update monthly report table
function updateTable(reports) {
    tableBody.innerHTML = "";

    reports.forEach(report => {
        const rates = getRates(report);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${report.month}</td>
            <td>${report.total.toLocaleString("en-IN")}</td>
            <td>${report.retained.toLocaleString("en-IN")}</td>
            <td>${report.churned.toLocaleString("en-IN")}</td>
            <td>${rates.churnRate}%</td>
            <td>${rates.retentionRate}%</td>
        `;

        tableBody.appendChild(row);
    });
}

// Create or update performance chart
function updateChart(reports) {
    const ctx = document
        .getElementById("performanceChart")
        .getContext("2d");

    if (performanceChart) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(ctx, {
        type: "bar",

        data: {
            labels: reports.map(report => report.month),

            datasets: [
                {
                    label: "Retained Customers",
                    data: reports.map(report => report.retained),
                    backgroundColor: "#35b982",
                    borderRadius: 5
                },
                {
                    label: "Churned Customers",
                    data: reports.map(report => report.churned),
                    backgroundColor: "#ed7777",
                    borderRadius: 5
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "top"
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });
}

// Update the complete report page
function updateReport() {
    const reports = getFilteredReports();

    updateSummary(reports);
    updateTable(reports);
    updateChart(reports);
}

// Export filtered report as CSV
function exportCSV() {
    const reports = getFilteredReports();

    const headers = [
        "Month",
        "Total Customers",
        "Retained Customers",
        "Churned Customers",
        "Churn Rate",
        "Retention Rate"
    ];

    const rows = reports.map(report => {
        const rates = getRates(report);

        return [
            report.month,
            report.total,
            report.retained,
            report.churned,
            rates.churnRate + "%",
            rates.retentionRate + "%"
        ];
    });

    const csvContent = [
        headers.join(","),
        ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "churn_monthly_report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}

// Event listeners
periodFilter.addEventListener("change", updateReport);

document.getElementById("exportBtn").addEventListener(
    "click",
    exportCSV
);

// Initial page load
updateReport();

window.addEventListener("load", function () {
    window.scrollTo(0, 0);
});
