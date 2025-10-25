const terminal = document.getElementById("terminal");

// Content lines
const content = [
    "Initializing Terminal CV...",
    "Loading...",
    "",
    "Name: Jabir Salehin",
    "Age: 20",
    "Height: 5'8\"",
    "",
    "Quote / Song / Travel:",
    "Mostly I write quotes, songs, and I traveled all over Bangladesh.",
    "I am smart, photoshoot & videoshoot enthusiast.",
    "",
    "Skills:",
    "- Travel",
    "- Sports",
    "- Photography",
    "- Videography",
    "- Designer",
    "- Mostly Artists, Singer, Quoter",
    "",
    "Achievements:",
    "- Business opening",
    "- Freelancer for 6 years",
    "- Meta AI Resolve",
    "",
    "Target:",
    "Businessman With AI",
    "",
    "Research:",
    "Meta AI Immunization System",
    "",
    "Social Media:",
    "- Facebook: Jabir Salehin - https://www.facebook.com/share/1CnGkHDTc5/",
    "- Instagram: Jabir Salehin - https://www.instagram.com/jabir_salehin?igsh=d202bmxjbDhkaTZj",
    "- LinkedIn: Jabir Salehin - https://bd.linkedin.com/in/jabir-salehin",
    "",
    "Dynamic skill bars:",
    "HTML: 90%",
    "CSS: 85%",
    "JavaScript: 80%",
    "React: 75%",
    "Python: 70%",
    "",
    "CV loaded successfully."
];

let lineIndex = 0;

function typeLine(line, i = 0) {
    if(i < line.length) {
        terminal.innerHTML += line.charAt(i);
        setTimeout(() => typeLine(line, i+1), 30);
    } else {
        terminal.innerHTML += "<br>";
        lineIndex++;
        if(lineIndex < content.length){
            setTimeout(() => typeLine(content[lineIndex]), 200);
        } else {
            // Add blinking cursor at the end
            const cursor = document.createElement("span");
            cursor.className = "cursor";
            terminal.appendChild(cursor);

            // Generate ASCII skill bars
            createSkillBars();
        }
    }
}

// Start typing
typeLine(content[lineIndex]);

// Function to create dynamic ASCII skill bars
function createSkillBars() {
    const skills = [
        {name:"HTML", value:90},
        {name:"CSS", value:85},
        {name:"JavaScript", value:80},
        {name:"React", value:75},
        {name:"Python", value:70}
    ];

    skills.forEach(skill => {
        const skillLine = document.createElement("div");
        skillLine.className = "skill-bar";
        skillLine.innerHTML = `${skill.name}: `;
        
        const bar = document.createElement("div");
        bar.style.width = "0%";
        skillLine.appendChild(bar);
        terminal.appendChild(skillLine);

        // Animate bar
        setTimeout(() => {
            bar.style.width = skill.value + "%";
        }, 100);
    });
}
