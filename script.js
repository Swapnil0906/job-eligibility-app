function checkEligibility(age, skillScore, projects) {
    if (age < 18) return "Not Eligible";
    if (skillScore < 60) return "Not Eligible";

    if (skillScore >= 80 && projects >= 3) {
        return "Eligible – Priority Candidate";
    }

    if (projects >= 2) {
        return "Eligible";
    }

    return "Not Eligible";
}

function calculateSalary(skillScore, relocate, education) {
    let min = 0;
    let max = 0;

    if (skillScore >= 60 && skillScore <= 70) {
        min = 4; max = 6;
    } else if (skillScore <= 85) {
        min = 6; max = 10;
    } else {
        min = 10; max = 18;
    }

    if (relocate === "Yes") {
        min += 1; max += 1;
    }

    if (education === "Postgraduate") {
        min += 1; max += 1;
    }

    return `₹${min}-${max} LPA`;
}

function getConfidence(projects) {
    if (projects >= 4) return "High";
    if (projects >= 2) return "Medium";
    return "Low";
}

function suggestImprovement(skillScore) {
    if (skillScore >= 60) return "You are already eligible";

    let gap = 60 - skillScore;

    if (gap <= 10) {
        return `You're very close! Just improve ${gap} more points to reach eligibility`;
    }

    return `Increase your skill score by ${gap} points to become eligible`;
}

function runApp() {
    let outputDiv = document.getElementById("output");

    // 🔄 Loading state
    outputDiv.innerHTML = "Analyzing...";
    outputDiv.style.opacity = 0.5;

    setTimeout(() => {

        let name = document.getElementById("name").value;
        let age = Number(document.getElementById("age").value);
        let education = document.getElementById("education").value;
        let skillScore = Number(document.getElementById("skill").value);
        let projects = Number(document.getElementById("projects").value);
        let relocate = document.getElementById("relocate").value;

        if (!name || age <= 0 || skillScore < 0 || skillScore > 100) {
            outputDiv.innerText = "Please enter valid inputs";
            outputDiv.style.opacity = 1;
            return;
        }

        let eligibility = checkEligibility(age, skillScore, projects);
        let salary = calculateSalary(skillScore, relocate, education);
        let confidence = getConfidence(projects);

        let eligibilityClass = eligibility.includes("Not") ? "result-bad" : "result-good";

        let score = calculateScore(skillScore, projects);

        let color = "red";
        if (score > 70) color = "green";
        else if (score > 50) color = "orange";

        let rating = "Poor";
        if (score > 70) rating = "Strong";
        else if (score > 50) rating = "Average";

        let result = `
        <strong>👤 Candidate:</strong> ${name} <br>
        <strong class="${eligibilityClass}">📌 Eligibility: ${eligibility}</strong> <br>
        <strong>💰 Salary:</strong> ${salary} <br>
        <strong>📊 Confidence:</strong> ${confidence} <br><br>

        <strong>🚀 Score:</strong> ${score}/100 (${rating})
        <div class="meter">
            <div class="meter-fill" style="width:${score}%; background:${color};"></div>
        </div>
        `;

        if (skillScore < 60) {
            result += `<br><b>Suggestion:</b> ${suggestImprovement(skillScore)}`;
        }

        // ✅ Final render
        outputDiv.innerHTML = result;
        outputDiv.style.opacity = 1;

    }, 400); // delay for effect
}

function calculateScore(skillScore, projects) {
    return Math.min(100, Math.floor((skillScore * 0.7) + (projects * 5)));
}

