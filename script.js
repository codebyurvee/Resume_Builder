 // Global State Object
const resumeData = {
    personal: {
        firstName: "", lastName: "", title: "", email: "", phone: "", location: "", summary: "", avatar: ""
    },
    experience: [],
    education: [],
    skills: [],
    strengths: [],
    languages: [],
    interests: [],
    declaration: "",
    certifications: [], // Placed for future scale
    themeColor: "#4f46e5"
};

window.onload = () => {
    console.log('Resume Builder loaded');
    setupEventListeners();
    loadDraft();
    console.log('Initialization complete');
};

// --- Event Listeners Initialization ---
function setupEventListeners() {
    // Skill Tag Input (ENTER Key)
    document.getElementById('input-skill').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill(this.value.trim());
            this.value = '';
        }
    });

    // Strength Tag Input (ENTER Key)
    document.getElementById('input-strength').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addStrength(this.value.trim());
            this.value = '';
        }
    });

    // Language Tag Input (ENTER Key)
    document.getElementById('input-language').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addLanguage(this.value.trim());
            this.value = '';
        }
    });

    // Interest Tag Input (ENTER Key)
    document.getElementById('input-interest').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addInterest(this.value.trim());
            this.value = '';
        }
    });

    // Profile Image Upload Processing
    document.getElementById('upload-photo-btn').addEventListener('click', () => {
        document.getElementById('avatar-input').click();
    });

    document.getElementById('avatar-input').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                resumeData.personal.avatar = event.target.result;
                // Display preview thumbnail locally in editor
                const previewEl = document.getElementById('editor-avatar-preview');
                previewEl.innerHTML = `<img src="${event.target.result}" class="w-full h-full object-cover" />`;
            };
            reader.readAsDataURL(file);
        }
    });

    // Accent Color Buttons
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            resumeData.themeColor = this.getAttribute('data-color');
            updateColorSelectionUI();
            applyThemeColor(); // Apply color immediately
        });
    });
}

// --- Save & Load Draft ---
function saveDraft() {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
}

function loadDraft() {
    const saved = localStorage.getItem("resumeData");
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            Object.assign(resumeData, parsed);
            
            // Ensure new fields exist (for backward compatibility)
            if (!resumeData.strengths) resumeData.strengths = ["Quick Learner", "Hardworking", "Good Communication", "Positive Attitude", "Team Player"];
            if (!resumeData.languages) resumeData.languages = ["Hindi (Native)", "English (Proficient)"];
            if (!resumeData.interests) resumeData.interests = ["Learning New Technologies", "Coding Practice", "Reading Tech Articles"];
            if (!resumeData.declaration) resumeData.declaration = "I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.";
        } catch(e) {
            console.error("Draft parsing failed.", e);
        }
    } else {
        // Default placeholders if no draft initially
        resumeData.personal = { 
            firstName: "Mohammad", 
            lastName: "Rehan", 
            title: "BCA Student | Aspiring Student Ambassador", 
            email: "rehan@example.com", 
            phone: "8002783417", 
            location: "Village Meghauna, PO Meghauna, PS Alouli, Khagaria, Bihar - 848203", 
            summary: "Motivated BCA student with strong technical skills in programming and web development. Quick learner with excellent communication abilities seeking Student Ambassador/Internship opportunities to contribute to organizational growth while enhancing my professional skills. Passionate about technology and eager to bridge the gap between students and institutions.", 
            avatar: "" 
        };
        resumeData.skills = ["HTML & CSS", "Python Programming", "SQL", "MS Word & Excel", "Internet & Computer Applications", "Communication Skills", "Public Speaking", "Team Collaboration", "Quick Learning"];
        resumeData.strengths = ["Quick Learner", "Hardworking", "Good Communication", "Positive Attitude", "Team Player"];
        resumeData.languages = ["Hindi (Native)", "English (Proficient)"];
        resumeData.interests = ["Learning New Technologies", "Coding Practice", "Reading Tech Articles"];
        resumeData.declaration = "I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.";
        resumeData.themeColor = "#2563eb"; // Professional Blue
        resumeData.experience = [
            { 
                jobTitle: "Robotic JCB Project", 
                company: "Academic Project", 
                startDate: "2023", 
                endDate: "", 
                description: "Developed a robotic JCB model for science project demonstrating mechanical movement and basic automation. Applied engineering principles to create functional prototype showcasing problem-solving abilities." 
            },
            { 
                jobTitle: "Python Programming Project", 
                company: "Academic Project", 
                startDate: "2024", 
                endDate: "", 
                description: "Created multiple Python programs for learning programming concepts and problem-solving. Implemented algorithms and data structures to strengthen coding fundamentals." 
            },
            { 
                jobTitle: "HTML Web Development Project", 
                company: "Academic Project", 
                startDate: "2024", 
                endDate: "", 
                description: "Designed and developed a basic webpage using HTML and CSS. Focused on clean code structure, responsive design principles, and user-friendly interface." 
            }
        ];
        resumeData.education = [
            { 
                degree: "Bachelor of Computer Applications (BCA)", 
                board: "Desh Bhagat University",
                school: "Mandi Gobindgarh, Punjab - 140407", 
                startYear: "2023", 
                endYear: "2026 (Pursuing - 4th Semester)" 
            },
            { 
                degree: "Intermediate (12th) - 67%", 
                board: "Bihar School Examination Board (BSEB)",
                school: "Bihar", 
                startYear: "2022", 
                endYear: "2024" 
            },
            { 
                degree: "Matriculation (10th) - 60%", 
                board: "Bihar School Examination Board (BSEB)",
                school: "Bihar", 
                startYear: "2020", 
                endYear: "2022" 
            }
        ];
    }
    populateEditor();
    updateColorSelectionUI();
    renderResume();
}

function populateEditor() {
    document.getElementById('input-fname').value = resumeData.personal.firstName || '';
    document.getElementById('input-lname').value = resumeData.personal.lastName || '';
    document.getElementById('input-title').value = resumeData.personal.title || '';
    document.getElementById('input-email').value = resumeData.personal.email || '';
    document.getElementById('input-phone').value = resumeData.personal.phone || '';
    document.getElementById('input-location').value = resumeData.personal.location || '';
    document.getElementById('input-summary').value = resumeData.personal.summary || '';
    document.getElementById('input-declaration').value = resumeData.declaration || '';

    if (resumeData.personal.avatar) {
        const previewEl = document.getElementById('editor-avatar-preview');
        previewEl.innerText = "";
        previewEl.innerHTML = `<img src="${resumeData.personal.avatar}" class="w-full h-full object-cover" />`;
    }

    renderEditorSkills();
    renderEditorStrengths();
    renderEditorLanguages();
    renderEditorInterests();

    const expContainer = document.getElementById('editor-experience-list');
    expContainer.innerHTML = '';
    resumeData.experience.forEach(exp => addExperienceDOM(exp));

    const eduContainer = document.getElementById('editor-education-list');
    eduContainer.innerHTML = '';
    resumeData.education.forEach(edu => addEducationDOM(edu));
}

function updateColorSelectionUI() {
    document.querySelectorAll('.color-btn').forEach(btn => {
        if (btn.getAttribute('data-color') === resumeData.themeColor) {
            btn.classList.add('ring-2', 'ring-offset-2', 'ring-slate-400');
        } else {
            btn.classList.remove('ring-2', 'ring-offset-2', 'ring-slate-400');
        }
    });
}

// --- Editor: Skills Logic ---
function addSkill(skillText) {
    if (skillText && !resumeData.skills.includes(skillText)) {
        resumeData.skills.push(skillText);
        renderEditorSkills();
    }
}

function removeSkill(index) {
    resumeData.skills.splice(index, 1);
    renderEditorSkills();
}

function renderEditorSkills() {
    const container = document.getElementById('editor-skills-tags');
    container.innerHTML = '';
    resumeData.skills.forEach((skill, index) => {
        container.innerHTML += `
            <span class="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md text-sm font-medium flex items-center gap-2">
                ${skill}
                <button type="button" class="text-indigo-300 hover:text-indigo-600 font-bold" onclick="removeSkill(${index})">×</button>
            </span>
        `;
    });
}

// --- Editor: Strengths Logic ---
function addStrength(strengthText) {
    if (strengthText && !resumeData.strengths.includes(strengthText)) {
        resumeData.strengths.push(strengthText);
        renderEditorStrengths();
    }
}

function removeStrength(index) {
    resumeData.strengths.splice(index, 1);
    renderEditorStrengths();
}

function renderEditorStrengths() {
    const container = document.getElementById('editor-strengths-tags');
    container.innerHTML = '';
    resumeData.strengths.forEach((strength, index) => {
        container.innerHTML += `
            <span class="px-3 py-1.5 bg-green-50 text-green-700 border border-green-100 rounded-md text-sm font-medium flex items-center gap-2">
                ${strength}
                <button type="button" class="text-green-300 hover:text-green-600 font-bold" onclick="removeStrength(${index})">×</button>
            </span>
        `;
    });
}

// --- Editor: Languages Logic ---
function addLanguage(languageText) {
    if (languageText && !resumeData.languages.includes(languageText)) {
        resumeData.languages.push(languageText);
        renderEditorLanguages();
    }
}

function removeLanguage(index) {
    resumeData.languages.splice(index, 1);
    renderEditorLanguages();
}

function renderEditorLanguages() {
    const container = document.getElementById('editor-languages-tags');
    container.innerHTML = '';
    resumeData.languages.forEach((language, index) => {
        container.innerHTML += `
            <span class="px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-sm font-medium flex items-center gap-2">
                ${language}
                <button type="button" class="text-blue-300 hover:text-blue-600 font-bold" onclick="removeLanguage(${index})">×</button>
            </span>
        `;
    });
}

// --- Editor: Interests Logic ---
function addInterest(interestText) {
    if (interestText && !resumeData.interests.includes(interestText)) {
        resumeData.interests.push(interestText);
        renderEditorInterests();
    }
}

function removeInterest(index) {
    resumeData.interests.splice(index, 1);
    renderEditorInterests();
}

function renderEditorInterests() {
    const container = document.getElementById('editor-interests-tags');
    container.innerHTML = '';
    resumeData.interests.forEach((interest, index) => {
        container.innerHTML += `
            <span class="px-3 py-1.5 bg-purple-50 text-purple-700 border border-purple-100 rounded-md text-sm font-medium flex items-center gap-2">
                ${interest}
                <button type="button" class="text-purple-300 hover:text-purple-600 font-bold" onclick="removeInterest(${index})">×</button>
            </span>
        `;
    });
}

// --- Editor: Experience Logic ---
function addExperience(data = null) {
    const defaults = { jobTitle: "", company: "", startDate: "", endDate: "", description: "" };
    addExperienceDOM(data || defaults);
}

function addExperienceDOM(exp) {
    const container = document.getElementById('editor-experience-list');
    const div = document.createElement('div');
    div.className = 'experience-entry p-4 border border-slate-200 rounded-lg bg-slate-50/50 mb-4';
    div.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <span class="text-sm font-semibold text-slate-700 exp-header">${exp.jobTitle || 'New Position'}</span>
            <button type="button" class="text-slate-400 hover:text-red-500 transition-colors" onclick="removeExperience(this)">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
        </div>
        <div class="grid grid-cols-2 gap-4">
            <input class="input-exp-title text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Job Title" type="text" value="${exp.jobTitle}" oninput="this.parentElement.parentElement.querySelector('.exp-header').innerText = this.value || 'New Position'"/>
            <input class="input-exp-company text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Employer" type="text" value="${exp.company}"/>
            <input class="input-exp-start text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Start Date" type="text" value="${exp.startDate}"/>
            <input class="input-exp-end text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="End Date" type="text" value="${exp.endDate}"/>
            <div class="col-span-2 mt-2">
                <textarea class="input-exp-desc w-full text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Description / Key Accomplishments" rows="3">${exp.description}</textarea>
            </div>
        </div>
    `;
    container.appendChild(div);
}

function removeExperience(btn) {
    btn.closest('.experience-entry').remove();
}

// --- Editor: Education Logic ---
function addEducation(data = null) {
    const defaults = { degree: "", board: "", school: "", startYear: "", endYear: "" };
    addEducationDOM(data || defaults);
}

function addEducationDOM(edu) {
    const container = document.getElementById('editor-education-list');
    const div = document.createElement('div');
    div.className = 'education-entry p-4 border border-slate-200 rounded-lg bg-slate-50/50 mb-4';
    div.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <span class="text-sm font-semibold text-slate-700 edu-header">${edu.degree || 'New Education'}</span>
            <button type="button" class="text-slate-400 hover:text-red-500 transition-colors" onclick="removeEducation(this)">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
        </div>
        <div class="grid grid-cols-2 gap-4">
            <input class="input-edu-degree text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500 col-span-2" placeholder="Degree / Certification" type="text" value="${edu.degree}" oninput="this.parentElement.parentElement.querySelector('.edu-header').innerText = this.value || 'New Education'"/>
            <input class="input-edu-board text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500 col-span-2" placeholder="Board / University Name" type="text" value="${edu.board || ''}"/>
            <input class="input-edu-school text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500 col-span-2" placeholder="Institution / School Name" type="text" value="${edu.school}"/>
            <input class="input-edu-start text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Start Year" type="text" value="${edu.startYear}"/>
            <input class="input-edu-end text-sm border-slate-200 rounded p-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="End Year" type="text" value="${edu.endYear}"/>
        </div>
    `;
    container.appendChild(div);
}

function removeEducation(btn) {
    btn.closest('.education-entry').remove();
}

// --- Update Flow ---
function collectFormData() {
    // Personal
    resumeData.personal.firstName = document.getElementById('input-fname').value;
    resumeData.personal.lastName = document.getElementById('input-lname').value;
    resumeData.personal.title = document.getElementById('input-title').value;
    resumeData.personal.email = document.getElementById('input-email').value;
    resumeData.personal.phone = document.getElementById('input-phone').value;
    resumeData.personal.location = document.getElementById('input-location').value;
    resumeData.personal.summary = document.getElementById('input-summary').value;
    
    // Declaration
    resumeData.declaration = document.getElementById('input-declaration').value;

    // Arrays
    resumeData.experience = [];
    document.querySelectorAll('.experience-entry').forEach(entry => {
        resumeData.experience.push({
            jobTitle: entry.querySelector('.input-exp-title').value,
            company: entry.querySelector('.input-exp-company').value,
            startDate: entry.querySelector('.input-exp-start').value,
            endDate: entry.querySelector('.input-exp-end').value,
            description: entry.querySelector('.input-exp-desc').value
        });
    });

    resumeData.education = [];
    document.querySelectorAll('.education-entry').forEach(entry => {
        resumeData.education.push({
            degree: entry.querySelector('.input-edu-degree').value,
            board: entry.querySelector('.input-edu-board').value,
            school: entry.querySelector('.input-edu-school').value,
            startYear: entry.querySelector('.input-edu-start').value,
            endYear: entry.querySelector('.input-edu-end').value
        });
    });

    // Note: Skills, Strengths, Languages, Interests, Avatar, and Theme Color are updated continuously by their respective handlers
}

function updateResume() {
    collectFormData();
    saveDraft();
    renderResume();
}

// --- Render UI ---
function applyThemeColor() {
    if (resumeData.themeColor) {
        document.documentElement.style.setProperty('--accent-color', resumeData.themeColor);
    }
}

function renderResume() {
    // Apply Theme Color
    applyThemeColor();

    // Apply Personal Info
    const fullNameElement = document.getElementById('preview-name');
    fullNameElement.innerText = `${resumeData.personal.firstName} ${resumeData.personal.lastName}`.trim().toUpperCase() || 'YOUR NAME';
    document.getElementById('preview-title').innerText = resumeData.personal.title || '';
    document.getElementById('preview-email').innerText = resumeData.personal.email || '';
    document.getElementById('preview-phone').innerText = resumeData.personal.phone || '';
    document.getElementById('preview-location').innerText = resumeData.personal.location || '';
    document.getElementById('preview-summary').innerText = resumeData.personal.summary || '';

    // Apply Profile Image
    const previewAvatar = document.getElementById('preview-avatar');
    const previewAvatarPlaceholder = document.getElementById('preview-avatar-placeholder');
    if (resumeData.personal.avatar) {
        previewAvatar.src = resumeData.personal.avatar;
        previewAvatar.classList.remove('hidden');
        previewAvatarPlaceholder.classList.add('hidden');
    } else {
        previewAvatar.src = "";
        previewAvatar.classList.add('hidden');
        previewAvatarPlaceholder.classList.remove('hidden');
    }

    // Apply Experience
    const expContainer = document.getElementById('preview-experience-list');
    expContainer.innerHTML = '';
    if (resumeData.experience.length > 0) {
        resumeData.experience.forEach(exp => {
            const dateStr = exp.startDate + (exp.endDate ? ` — ${exp.endDate}` : '');
            expContainer.innerHTML += `
                <div>
                    <div class="flex justify-between items-baseline mb-1">
                        <h3 class="font-bold text-slate-800">${exp.jobTitle}</h3>
                        <span class="text-xs text-slate-500 font-medium italic">${dateStr}</span>
                    </div>
                    <p class="text-sm font-semibold text-slate-600 mb-2">${exp.company}</p>
                    <p class="text-xs text-slate-600 whitespace-pre-wrap leading-relaxed">${exp.description}</p>
                </div>
            `;
        });
    }

    // Apply Education
    const eduContainer = document.getElementById('preview-education-list');
    eduContainer.innerHTML = '';
    if (resumeData.education.length > 0) {
        resumeData.education.forEach(edu => {
            const dateStr = edu.startYear + (edu.endYear ? ` — ${edu.endYear}` : '');
            eduContainer.innerHTML += `
                <div>
                    <div class="flex justify-between items-baseline mb-1">
                        <h3 class="font-bold text-slate-800 text-sm">${edu.degree}</h3>
                        <span class="text-xs text-slate-500 font-medium italic">${dateStr}</span>
                    </div>
                    ${edu.board ? `<p class="text-xs text-slate-600 font-semibold">${edu.board}</p>` : ''}
                    <p class="text-xs text-slate-600">${edu.school}</p>
                </div>
            `;
        });
    }

    // Apply Skills
    const skillsContainer = document.getElementById('preview-skills-list');
    skillsContainer.innerHTML = '';
    if (resumeData.skills.length > 0) {
        resumeData.skills.forEach(skill => {
            skillsContainer.innerHTML += `
                <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 bg-accent rounded-full inline-block"></span>
                    ${skill}
                </li>
            `;
        });
    }

    // Apply Strengths
    const strengthsContainer = document.getElementById('preview-strengths-list');
    strengthsContainer.innerHTML = '';
    if (resumeData.strengths.length > 0) {
        resumeData.strengths.forEach(strength => {
            strengthsContainer.innerHTML += `
                <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 bg-accent rounded-full inline-block"></span>
                    ${strength}
                </li>
            `;
        });
    }

    // Apply Languages
    const languagesContainer = document.getElementById('preview-languages-list');
    languagesContainer.innerHTML = '';
    if (resumeData.languages.length > 0) {
        resumeData.languages.forEach(language => {
            languagesContainer.innerHTML += `
                <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 bg-accent rounded-full inline-block"></span>
                    ${language}
                </li>
            `;
        });
    }

    // Apply Interests
    const interestsContainer = document.getElementById('preview-interests-list');
    interestsContainer.innerHTML = '';
    if (resumeData.interests.length > 0) {
        resumeData.interests.forEach(interest => {
            interestsContainer.innerHTML += `
                <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 bg-accent rounded-full inline-block"></span>
                    ${interest}
                </li>
            `;
        });
    }

    // Apply Declaration
    const declarationElement = document.getElementById('preview-declaration');
    if (declarationElement) {
        declarationElement.innerText = resumeData.declaration || '';
    }

    // Update Declaration Date and Signature
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    const dateElement = document.getElementById('current-date');
    const signatureElement = document.getElementById('signature-name');
    if (dateElement) dateElement.innerText = dateStr;
    if (signatureElement) {
        const fullName = `${resumeData.personal.firstName} ${resumeData.personal.lastName}`.trim();
        signatureElement.innerText = fullName || 'Your Name';
    }
}
