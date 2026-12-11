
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
// 2. CHART DEFAULT SETTINGS
// ======================================

Chart.defaults.font.family = "Inter";
Chart.defaults.color = "#94a3b8";


// ======================================
// 3. MONTHLY CHURN TREND
// ======================================

const trendChart = new Chart(
    document.getElementById("trendChart"),
    {
        type: "line",

        data: {
            labels: [
                "Jan", "Feb", "Mar", "Apr",
                "May", "Jun", "Jul", "Aug",
                "Sep", "Oct", "Nov", "Dec"
            ],

            datasets: [{
                label: "Churn Rate",

                data: [
                    12, 14, 13, 16, 15, 18,
                    17, 19, 16, 20, 18, 18.4
                ],

                borderColor: "#4f46e5",
                backgroundColor: "rgba(79,70,229,0.10)",

                fill: true,
                tension: 0.4,
                borderWidth: 2.5,

                pointRadius: 3,
                pointBackgroundColor: "#4f46e5"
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
                        callback: value => value + "%",
                        font: { size: 10 }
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
                        font: { size: 10 }
                    }
                }
            }
        }
    }
);


// ======================================
// 4. CHURN REASONS DOUGHNUT CHART
// ======================================

const churnReasons = [
    "Pricing",
    "Poor Support",
    "Competition",
    "Service Issues",
    "Other"
];

const reasonValues = [35, 25, 18, 12, 10];

const reasonColors = [
    "#4f46e5",
    "#f97316",
    "#0ea5e9",
    "#10b981",
    "#a78bfa"
];


new Chart(
    document.getElementById("reasonChart"),
    {
        type: "doughnut",

        data: {
            labels: churnReasons,

            datasets: [{
                data: reasonValues,

                backgroundColor: reasonColors,

                borderWidth: 0,
                hoverOffset: 7
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: "70%",

            plugins: {
                legend: {
                    display: false
                }
            }
        }
    }
);


// ======================================
// 5. REASONS CHART LEGEND
// ======================================

const reasonLegend =
    document.getElementById("reasonLegend");

churnReasons.forEach((reason, index) => {

    const item = document.createElement("div");

    const dot = document.createElement("span");

    dot.className = "reason-dot";

    dot.style.background = reasonColors[index];

    const label = document.createElement("span");

    label.textContent = reason;

    const value = document.createElement("strong");

    value.textContent = reasonValues[index] + "%";

    item.append(dot, label, value);

    reasonLegend.appendChild(item);

});


// ======================================
// 6. CHURN BY SUBSCRIPTION PLAN
// ======================================

new Chart(
    document.getElementById("planChart"),
    {
        type: "bar",

        data: {
            labels: [
                "Basic",
                "Standard",
                "Premium"
            ],

            datasets: [{
                label: "Churn Rate",

                data: [28, 17, 10],

                backgroundColor: [
                    "#f97316",
                    "#4f46e5",
                    "#10b981"
                ],

                borderRadius: 6,
                barThickness: 35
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
                    max: 35,

                    ticks: {
                        callback: value => value + "%",
                        font: { size: 10 }
                    },

                    grid: {
                        color: "#f1f5f9"
                    }
                },

                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    }
);


// ======================================
// 7. CHURN BY CONTRACT TYPE
// ======================================

new Chart(
    document.getElementById("contractChart"),
    {
        type: "bar",

        data: {
            labels: [
                "Monthly",
                "One Year",
                "Two Years"
            ],

            datasets: [{
                label: "Churn Rate",

                data: [32, 15, 7],

                backgroundColor: [
                    "#f97316",
                    "#6366f1",
                    "#10b981"
                ],

                borderRadius: 6,
                barThickness: 35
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
                    max: 40,

                    ticks: {
                        callback: value => value + "%",
                        font: { size: 10 }
                    },

                    grid: {
                        color: "#f1f5f9"
                    }
                },

                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    }
);


// ======================================
// 8. BUSINESS INSIGHTS
// ======================================

const insights = [

    {
        icon: "₹",
        title: "Pricing is a key churn factor",

        description:
            "Pricing accounts for 35% of the illustrative churn reasons. Reviewing pricing options may help improve customer retention."
    },

    {
        icon: "↗",
        title: "Basic plan has higher churn",

        description:
            "The sample plan comparison shows a 28% churn rate for Basic customers compared with 10% for Premium customers."
    },

    {
        icon: "◷",
        title: "Monthly contracts need attention",

        description:
            "The illustrative monthly contract churn rate is 32%, higher than the longer-term contract categories."
    },

    {
        icon: "♧",
        title: "Customer support matters",

        description:
            "Poor support represents 25% of the sample churn reasons. Improving support quality could help customer satisfaction."
    },

    {
        icon: "♥",
        title: "Retention opportunities exist",

        description:
            "Identifying customers who show early signs of dissatisfaction can help teams prioritize retention efforts."
    },

    {
        icon: "✦",
        title: "Focus on customer experience",

        description:
            "Combining fair pricing, reliable service and responsive support can strengthen long-term customer relationships."
    }

];


const businessInsightList =
    document.getElementById("businessInsightList");


insights.forEach(insight => {

    const card = document.createElement("div");

    card.className = "business-insight-item";

    const icon = document.createElement("div");

    icon.className = "insight-symbol";

    icon.textContent = insight.icon;

    const title = document.createElement("h4");

    title.textContent = insight.title;

    const description = document.createElement("p");

    description.textContent = insight.description;

    card.append(icon, title, description);

    businessInsightList.appendChild(card);

});


// ======================================
// 9. EXPORT INSIGHTS AS CSV
// ======================================

document.getElementById("exportInsights")
    .addEventListener("click", function() {

        const rows = [
            ["Category", "Metric", "Value"],

            ["Overall", "Churn Rate", "18.4%"],
            ["Overall", "Retention Rate", "81.6%"],
            ["Revenue", "Revenue Lost", "240000"],

            ...churnReasons.map((reason, index) => [
                "Churn Reason",
                reason,
                reasonValues[index] + "%"
            ]),

            ["Plan", "Basic Churn", "28%"],
            ["Plan", "Standard Churn", "17%"],
            ["Plan", "Premium Churn", "10%"],

            ["Contract", "Monthly Churn", "32%"],
            ["Contract", "One Year Churn", "15%"],
            ["Contract", "Two Year Churn", "7%"]
        ];

        const csv = rows.map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        ).join("\n");

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "customer_insights.csv";

        link.click();

        URL.revokeObjectURL(url);

    });
