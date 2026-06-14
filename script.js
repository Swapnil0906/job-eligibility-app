let name = "Rahul";
let age = 22;
let education = "Graduate";
let skillScore = 85;
let projects = 3;
let relocate = "Yes";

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

function generateReport() {
    let eligibility = checkEligibility(age, skillScore, projects);
    let salary = calculateSalary(skillScore, relocate, education);
    let confidence = getConfidence(projects);

    console.log(`Candidate: ${name}`);
    console.log(`Eligibility: ${eligibility}`);
    console.log(`Salary: ${salary}`);
    console.log(`Confidence: ${confidence}`);
}

generateReport();

for (let i = 1; i <= 3; i++) {
    console.log(`Processing Candidate ${i}`);
}

function runApp() {
    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);

    let result = checkEligibility(age, 70, 2);

    document.getElementById("output").innerText =
        `${name} is ${result}`;
}