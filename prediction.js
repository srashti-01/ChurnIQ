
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
// 2. GET HTML ELEMENTS
// ======================================

const predictionForm =
    document.getElementById("predictionForm");

const emptyResult =
    document.getElementById("emptyResult");

const predictionOutput =
    document.getElementById("predictionOutput");

const riskFactors =
    document.getElementById("riskFactors");

const recommendations =
    document.getElementById("recommendations");


// ======================================
// 3. PREDICTION FUNCTION
// ======================================

function predictChurn(customer) {

    let score = 10;

    let factors = [];

    // Customer tenure
    if (customer.tenure < 6) {
        score += 25;
        factors.push("Short customer tenure");
    }
    else if (customer.tenure < 12) {
        score += 15;
        factors.push("Relatively short tenure");
    }

    // Contract type
    if (customer.contract === "Monthly") {
        score += 20;
        factors.push("Month-to-month contract");
    }
    else if (customer.contract === "Yearly") {
        score += 8;
    }

    // Monthly charges
    if (customer.charges > 1200) {
        score += 15;
        factors.push("High monthly charges");
    }
    else if (customer.charges > 800) {
        score += 8;
    }

    // Customer support
    if (customer.support >= 4) {
        score += 15;
        factors.push("Frequent support calls");
    }
    else if (customer.support >= 2) {
        score += 7;
    }

    // Payment method
    if (customer.payment === "Electronic Check") {
        score += 10;
        factors.push("Electronic check payment method");
    }

    // Online security
    if (customer.security === "No") {
        score += 10;
        factors.push("Online security not enabled");
    }

    // Internet service
    if (customer.internet === "Fiber") {
        score += 5;
    }

    // Subscription plan
    if (customer.plan === "Basic") {
        score += 5;
    }

    // Keep score within 5 to 95
    score = Math.min(95, Math.max(5, score));


    // Risk classification
    let risk;

    if (score >= 60) {
        risk = "High";
    }
    else if (score >= 35) {
        risk = "Medium";
    }
    else {
        risk = "Low";
    }

    return {
        score,
        risk,
        factors
    };

}


// ======================================
// 4. DISPLAY PREDICTION
// ======================================

function displayPrediction(customer, result) {

    emptyResult.style.display = "none";

    predictionOutput.classList.add("show");

    document.getElementById("probability")
        .textContent = result.score + "%";

    document.getElementById("resultName")
        .textContent = customer.name;

    document.getElementById("riskLevel")
        .textContent = result.risk;

    document.getElementById("resultTenure")
        .textContent = customer.tenure + " Months";


    const riskCircle =
        document.getElementById("riskCircle");

    const riskLabel =
        document.getElementById("riskLabel");

    const description =
        document.getElementById("resultDescription");


    // Risk colors
    const colors = {
        High: "#e11d48",
        Medium: "#f59e0b",
        Low: "#059669"
    };

    const color = colors[result.risk];

    riskCircle.style.background =
        `conic-gradient(${color} ${result.score * 3.6}deg, #f1f5f9 0deg)`;

    riskLabel.textContent =
        result.risk.toUpperCase() + " RISK";

    riskLabel.style.background =
        result.risk === "High" ? "#fff1f2" :
        result.risk === "Medium" ? "#fff7ed" :
        "#ecfdf5";

    riskLabel.style.color = color;

    description.textContent =
        result.risk === "High"
        ? "This customer has several risk indicators and may need immediate attention."
        : result.risk === "Medium"
        ? "This customer shows some churn indicators. Monitor their activity."
        : "This customer currently shows relatively fewer churn indicators.";


    // ==================================
    // DISPLAY RISK FACTORS
    // ==================================

    riskFactors.innerHTML = "";

    if (result.factors.length === 0) {

        riskFactors.innerHTML = `
            <div class="factor-item neutral">
                <span>No major demo risk factors detected</span>
                <strong>Low</strong>
            </div>
        `;

    }
    else {

        result.factors.forEach(factor => {

            const item = document.createElement("div");

            item.className = "factor-item";

            const label = document.createElement("span");
            label.textContent = factor;

            const value = document.createElement("strong");
            value.textContent = "Risk Factor";

            item.append(label, value);

            riskFactors.appendChild(item);

        });

    }


    // ==================================
    // RETENTION RECOMMENDATIONS
    // ==================================

    let suggestions = [];

    if (customer.tenure < 6) {
        suggestions.push(
            "Offer a welcome benefit and improve onboarding experience."
        );
    }

    if (customer.charges > 1200) {
        suggestions.push(
            "Consider personalized discounts or affordable subscription options."
        );
    }

    if (customer.support >= 2) {
        suggestions.push(
            "Contact the customer and resolve recurring service issues."
        );
    }

    if (customer.contract === "Monthly") {
        suggestions.push(
            "Offer incentives for switching to a longer-term contract."
        );
    }

    if (customer.security === "No") {
        suggestions.push(
            "Explain the benefits of enabling online security."
        );
    }

    if (suggestions.length === 0) {
        suggestions.push(
            "Maintain good service quality and continue monitoring customer satisfaction."
        );
    }

    recommendations.innerHTML = "";

    const list = document.createElement("ul");

    suggestions.forEach(suggestion => {
        const item = document.createElement("li");
        item.textContent = suggestion;
        list.appendChild(item);
    });

    recommendations.appendChild(list);

}


// ======================================
// 5. FORM SUBMISSION
// ======================================

predictionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customer = {

        name: document.getElementById("customerName").value.trim(),

        tenure: Number(document.getElementById("tenure").value),

        charges: Number(document.getElementById("charges").value),

        plan: document.getElementById("plan").value,

        contract: document.getElementById("contract").value,

        payment: document.getElementById("payment").value,

        internet: document.getElementById("internet").value,

        support: Number(document.getElementById("support").value),

        security: document.getElementById("security").value

    };


    // Input validation
    if (
        !customer.name ||
        customer.tenure < 0 ||
        customer.charges < 0 ||
        customer.support < 0 ||
        customer.support > 20 ||
        !Number.isFinite(customer.tenure) ||
        !Number.isFinite(customer.charges) ||
        !Number.isInteger(customer.support)
    ) {
        alert("Please enter valid customer information.");
        return;
    }


    const result = predictChurn(customer);

    displayPrediction(customer, result);

});


// ======================================
// 6. RESET FORM
// ======================================

document.getElementById("resetBtn")
    .addEventListener("click", function() {

        setTimeout(() => {

            predictionOutput.classList.remove("show");

            emptyResult.style.display = "block";

            riskFactors.innerHTML = `
                <div class="factor-placeholder">
                    Run a prediction to view risk factors.
                </div>
            `;

            recommendations.innerHTML = `
                <p>
                    Personalized suggestions will appear
                    after customer analysis.
                </p>
            `;

        }, 0);

    });
