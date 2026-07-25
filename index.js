/* ==========================================================
   Wix/WordPress AI Website Builder & Portfolio Logic
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // ------------------------------------------------------
    // 1. STATE & PERSISTENCE
    // ------------------------------------------------------
    const defaultTexts = {
        name: "Santosh Yadav",
        tagline: "B.Tech Computer Science Undergraduate & Intelligent Solutions Builder",
        bio: "Computer Science Engineering undergraduate with a strong passion for innovation, problem-solving, and building intelligent solutions using modern technologies. Specialized in AI integration, RAG-based systems, and full-stack web applications.",
        explaino: "An AI-powered SaaS platform that analyzes and explains complex documents using Retrieval-Augmented Generation (RAG). Implemented document parsing, semantic search, and context-aware Q&A using FastAPI, React, and LLM APIs.",
        digifootprint: "A full-stack platform that scans emails, usernames, and passwords to detect online account presence, breach exposure, and password leaks using real security APIs and OSINT techniques, generating a confidence-based exposure score.",
        internrec: "Built a web platform that analyzes user skills and recommends relevant internship roles using machine learning-based recommendation techniques. Developed the complete frontend interface and integrated with python ML system.",
        shieldvision: "An AI-powered cybersecurity platform for real-time phishing detection and prevention. It analyzes URLs, emails, text, images, and files using machine learning and AI to identify phishing threats, generate risk scores, and provide actionable security insights through an intuitive dashboard."
    };

    // Fields that are ALWAYS reset to defaults on load (never overridden by localStorage).
    // This prevents stale AI-generated rewrites (e.g. "Santosh Yadav (Verified)") from
    // persisting across browser sessions or showing up in other browsers.
    const protectedFields = ["name"];
    protectedFields.forEach(field => {
        localStorage.removeItem(`portfolio_text_${field}`);
    });

    // Load saved texts or set defaults
    function loadSavedTexts() {
        const editableElements = document.querySelectorAll("[data-ai-id]");
        editableElements.forEach(el => {
            const id = el.getAttribute("data-ai-id");
            // Skip protected fields — always use hardcoded defaults
            if (protectedFields.includes(id)) {
                el.innerText = defaultTexts[id] || "";
                return;
            }
            const savedText = localStorage.getItem(`portfolio_text_${id}`);
            if (savedText) {
                el.innerText = savedText;
            } else if (defaultTexts[id]) {
                el.innerText = defaultTexts[id];
            }
        });
    }

    loadSavedTexts();

    // ------------------------------------------------------
    // 2. SIDEBAR TOGGLE & NAVIGATION
    // ------------------------------------------------------
    const builderSidebar = document.getElementById("builder-sidebar");
    const closeSidebarBtn = document.getElementById("close-sidebar-btn");
    const openSidebarBtn = document.getElementById("open-sidebar-btn");

    function collapseSidebar() {
        builderSidebar.classList.add("collapsed");
        openSidebarBtn.classList.remove("hidden");
    }

    function expandSidebar() {
        builderSidebar.classList.remove("collapsed");
        openSidebarBtn.classList.add("hidden");
    }

    closeSidebarBtn.addEventListener("click", collapseSidebar);
    openSidebarBtn.addEventListener("click", expandSidebar);

    // ------------------------------------------------------
    // 3. DESIGN THEME SWITCHER
    // ------------------------------------------------------
    const themeButtons = document.querySelectorAll(".theme-btn");
    const body = document.body;

    // Load active theme
    const savedTheme = localStorage.getItem("portfolio_theme") || "glassmorphism";
    body.setAttribute("data-theme", savedTheme);
    themeButtons.forEach(btn => {
        if (btn.getAttribute("data-theme-val") === savedTheme) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    themeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const theme = btn.getAttribute("data-theme-val");
            body.setAttribute("data-theme", theme);
            
            themeButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            localStorage.setItem("portfolio_theme", theme);
            
            // Re-initialize particles to match theme color schemes
            initParticles();
        });
    });

    // ------------------------------------------------------
    // 4. EDITOR FEATURES (TOGGLES)
    // ------------------------------------------------------
    const inlineEditToggle = document.getElementById("inline-edit-toggle");
    const particlesToggle = document.getElementById("particles-toggle");
    const gridLinesToggle = document.getElementById("grid-lines-toggle");
    
    const editModeIndicator = document.getElementById("edit-mode-indicator");
    const editableElements = document.querySelectorAll("[data-ai-id]");

    // Inline Editing
    inlineEditToggle.addEventListener("change", (e) => {
        const active = e.target.checked;
        if (active) {
            editModeIndicator.classList.add("visible");
            editableElements.forEach(el => {
                el.setAttribute("contenteditable", "true");
                
                // Add blur event listener to save modifications
                el.addEventListener("blur", saveModifiedContent);
            });
        } else {
            editModeIndicator.classList.remove("visible");
            editableElements.forEach(el => {
                el.removeAttribute("contenteditable");
            });
        }
    });

    function saveModifiedContent(e) {
        const id = e.target.getAttribute("data-ai-id");
        const text = e.target.innerText;
        localStorage.setItem(`portfolio_text_${id}`, text);
    }

    // Gridlines Toggle
    gridLinesToggle.addEventListener("change", (e) => {
        body.setAttribute("data-grid-lines", e.target.checked ? "true" : "false");
    });

    // Particles Toggle
    particlesToggle.addEventListener("change", (e) => {
        body.setAttribute("data-particles", e.target.checked ? "true" : "false");
    });
    body.setAttribute("data-particles", "true"); // default on

    // ------------------------------------------------------
    // 5. INTERACTIVE PARTICLES CANVAS
    // ------------------------------------------------------
    const canvas = document.getElementById("particles-canvas");
    const ctx = canvas.getContext("2d");
    let particlesArray = [];
    let particleColor = "#a855f7";

    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", setCanvasSize);
    setCanvasSize();

    const mouse = {
        x: null,
        y: null,
        radius: 120
    };

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor(x, y, directionX, directionY, size) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = particleColor;
            ctx.fill();
        }

        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Mouse hover attraction effect
            if (mouse.x && mouse.y) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    // Pull particles gently towards cursor
                    this.x += dx * 0.02;
                    this.y += dy * 0.02;
                }
            }

            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        const theme = body.getAttribute("data-theme");
        
        // Match particle colors with themes
        if (theme === "glassmorphism") {
            particleColor = "rgba(168, 85, 247, 0.4)"; // soft violet
        } else if (theme === "cyberpunk") {
            particleColor = "rgba(0, 240, 255, 0.5)"; // cyan
        } else if (theme === "royalgold") {
            particleColor = "rgba(212, 175, 55, 0.4)"; // gold
        } else {
            particleColor = "rgba(13, 148, 136, 0.35)"; // teal
        }

        const numberOfParticles = Math.min((canvas.width * canvas.height) / 14000, 90);
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2.5) + 1;
            let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 1) - 0.5;
            let directionY = (Math.random() * 1) - 0.5;

            particlesArray.push(new Particle(x, y, directionX, directionY, size));
        }
    }

    function connectParticles() {
        let opacityValue = 1;
        const theme = body.getAttribute("data-theme");
        const maxDistance = 110;

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    opacityValue = 1 - (distance / maxDistance);
                    ctx.strokeStyle = theme === "glassmorphism" ? `rgba(168, 85, 247, ${opacityValue * 0.15})` :
                                      theme === "cyberpunk" ? `rgba(0, 240, 255, ${opacityValue * 0.18})` :
                                      theme === "royalgold" ? `rgba(212, 175, 55, ${opacityValue * 0.15})` :
                                                              `rgba(13, 148, 136, ${opacityValue * 0.15})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    // ------------------------------------------------------
    // 6. DYNAMIC SECTION REORDERING (WIX/WP ENGINE)
    // ------------------------------------------------------
    const portfolioContainer = document.getElementById("portfolio-container");
    const sectionOrderList = document.getElementById("section-order-list");

    // Populate Sidebar Sorter list based on actual DOM elements
    function updateSectionSorterList() {
        sectionOrderList.innerHTML = "";
        const sections = Array.from(portfolioContainer.querySelectorAll(".portfolio-section"));
        
        sections.forEach((sec, idx) => {
            const name = sec.getAttribute("data-section-name") || sec.id;
            const li = document.createElement("li");
            li.className = "section-order-item";
            li.innerHTML = `
                <span>${idx + 1}. ${name}</span>
                <div class="order-actions">
                    <button class="order-btn move-up-btn" data-sec-id="${sec.id}" title="Move Up">▲</button>
                    <button class="order-btn move-down-btn" data-sec-id="${sec.id}" title="Move Down">▼</button>
                </div>
            `;
            sectionOrderList.appendChild(li);
        });

        // Add event listeners for up/down clicks
        document.querySelectorAll(".move-up-btn").forEach(btn => {
            btn.addEventListener("click", () => moveSection(btn.getAttribute("data-sec-id"), -1));
        });

        document.querySelectorAll(".move-down-btn").forEach(btn => {
            btn.addEventListener("click", () => moveSection(btn.getAttribute("data-sec-id"), 1));
        });
    }

    function moveSection(sectionId, direction) {
        const sections = Array.from(portfolioContainer.querySelectorAll(".portfolio-section"));
        const targetSec = document.getElementById(sectionId);
        const currentIndex = sections.indexOf(targetSec);
        
        if (currentIndex === -1) return;
        
        const targetIndex = currentIndex + direction;
        
        // Out of bounds safety checks
        if (targetIndex < 0 || targetIndex >= sections.length) return;
        
        // Animate swap slightly using scaling/fading
        targetSec.style.opacity = "0.5";
        targetSec.style.transform = "scale(0.98)";
        
        setTimeout(() => {
            if (direction === -1) {
                // Move Up: Insert targetSec before its predecessor
                portfolioContainer.insertBefore(targetSec, sections[targetIndex]);
            } else {
                // Move Down: Insert targetSec after its successor
                portfolioContainer.insertBefore(targetSec, sections[targetIndex].nextSibling);
            }
            
            // Reset animation
            targetSec.style.opacity = "1";
            targetSec.style.transform = "scale(1)";
            
            // Re-render sorter list
            updateSectionSorterList();
        }, 150);
    }

    updateSectionSorterList();

    // ------------------------------------------------------
    // 7. SIMULATED AI WRITER ASSISTANT
    // ------------------------------------------------------
    const aiTargetSelect = document.getElementById("ai-target");
    const aiPromptInput = document.getElementById("ai-prompt");
    const aiGenerateBtn = document.getElementById("ai-generate-btn");
    const presetButtons = document.querySelectorAll(".preset-btn");

    // Sample responses database based on combination of Element + Prompt Keywords
    const aiMockDb = {
        tagline: {
            corporate: "Results-driven Computer Science Engineer focused on robust, scalable backends and enterprise solutions.",
            creative: "Engineering the future of Web3 and AI-driven document intelligence systems. Let's build.",
            minimal: "Software Engineer. AI Practitioner. Problem Solver.",
            desi: "B.Tech CSE Student, building intelligent solutions, one line of code at a time."
        },
        bio: {
            corporate: "I am a Computer Science Engineering student specialized in developing secure full-stack applications. Backed by solid knowledge in Data Structures, Object-Oriented design, and database engineering (MongoDB, SQL), I build clean architectures.",
            creative: "A tech enthusiast who thrives on hacking new ideas. I integrate Large Language Models (LLMs) and Vector Databases to build context-aware Retrieval-Augmented Generation (RAG) platforms that turn flat text into actionable knowledge.",
            minimal: "I write clean, efficient code for frontend, backend, and machine learning models. Focused on solving real-world problems through simple, powerful software.",
            desi: "Hey there! Noida se ek Computer Science Engineer hu. I love building AI apps like document parsers, breach scanners, and full-stack systems using React, Node, and Python."
        },
        explaino: {
            corporate: "ExplainO is an enterprise-ready Document Intelligence SaaS. It leverages secure RAG pipelines to parse, index, and query unstructured contracts, PDFs, and legal papers with zero data leaks.",
            creative: "ExplainO acts as your document's co-pilot! Upload any massive PDF, and chat with it in real-time. Power-driven by Groq APIs and semantic vector indexing.",
            minimal: "AI document analysis SaaS utilizing RAG with FastAPI, React, and semantic text embeddings.",
            desi: "ExplainO ek AI SaaS platform hai jo bade PDFs aur files ko RAG technique se analyze karke unka meaning aur summary batata hai."
        },
        digifootprint: {
            corporate: "DigiFootprint is a modern cybersecurity compliance scan system. It queries global breach indexes and exposed OSINT nodes to calculate an organization's digital exposure rating.",
            creative: "DigiFootprint hunts down your forgotten online footprint. It parses breaches and password leaks to show you exactly how exposed you are on the dark web.",
            minimal: "Cybersecurity OSINT scanner analyzing email breaches and exposure metrics.",
            desi: "DigiFootprint apke email id aur username ka secure scanning karke dark web aur security leaks check karta hai."
        },
        shieldvision: {
            corporate: "ShieldVision AI is an enterprise-grade threat detection dashboard. It intercepts email anomalies, file downloads, and suspicious URLs in real time using ML risk scores.",
            creative: "ShieldVision AI is your digital shield against phishing! It analyzes emails and dashboard files using OCR and machine learning to stop cyber threats before they land.",
            minimal: "AI-powered real-time phishing detection system with FastAPI, React, and ML analysis.",
            desi: "ShieldVision AI ek real-time phishing detection platform hai jo emails aur URLs ko OCR aur Machine Learning ki madad se analyze karke threat score batata hai."
        }
    };

    presetButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            aiPromptInput.value = btn.getAttribute("data-prompt");
        });
    });

    aiGenerateBtn.addEventListener("click", () => {
        const targetId = aiTargetSelect.value;
        const prompt = aiPromptInput.value.trim().toLowerCase();
        
        if (!prompt) {
            alert("Please type or select an AI prompt instruction first!");
            return;
        }

        // Determine style voice based on keywords
        let voice = "corporate"; // default
        if (prompt.includes("creative") || prompt.includes("futur") || prompt.includes("co-pilot")) {
            voice = "creative";
        } else if (prompt.includes("minimal") || prompt.includes("short") || prompt.includes("single")) {
            voice = "minimal";
        } else if (prompt.includes("hindi") || prompt.includes("desi") || prompt.includes("hinglish")) {
            voice = "desi";
        }

        const generatedText = aiMockDb[targetId][voice];
        const targetElement = document.querySelector(`[data-ai-id="${targetId}"]`);
        
        if (!targetElement) return;

        // Perform mock LLM loading sequence
        aiGenerateBtn.disabled = true;
        aiGenerateBtn.innerHTML = `
            <svg class="spin-logo" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
            Generating with LLM...
        `;

        // Pulse the targeted element to show focus
        targetElement.style.transition = "outline var(--transition-fast)";
        targetElement.style.outline = "2px dashed var(--accent)";
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(() => {
            // Restore button
            aiGenerateBtn.disabled = false;
            aiGenerateBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" class="sparkle-icon"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                AI Re-write Content
            `;
            targetElement.style.outline = "none";
            
            // Typist simulation animation
            typeText(targetElement, generatedText, () => {
                // Save to local storage on finish
                localStorage.setItem(`portfolio_text_${targetId}`, generatedText);
            });
        }, 1200);
    });

    function typeText(element, text, callback) {
        element.innerHTML = "";
        element.classList.add("ai-typing-effect");
        let i = 0;
        const speed = 25; // ms per character

        function typist() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(typist, speed);
            } else {
                element.classList.remove("ai-typing-effect");
                if (callback) callback();
            }
        }
        typist();
    }

    // ------------------------------------------------------
    // 8. PUBLISHING PIPELINE SIMULATION
    // ------------------------------------------------------
    const publishBtn = document.getElementById("publish-site-btn");
    const publishOverlay = document.getElementById("publish-overlay");
    const modalLoader = document.getElementById("modal-loader");
    const modalSuccess = document.getElementById("modal-success");
    const loaderStatus = document.getElementById("loader-status");
    const loaderLog = document.getElementById("loader-log");
    const progressBarFill = document.getElementById("progress-bar-fill");
    
    const copyUrlBtn = document.getElementById("copy-url-btn");
    const liveUrlInput = document.getElementById("live-url-input");
    const driveUploadBtn = document.getElementById("drive-upload-btn");
    const driveNotif = document.getElementById("drive-notif");
    const closePublishModalBtn = document.getElementById("close-publish-modal-btn");
    const lnShareBtn = document.getElementById("ln-share-btn");

    const buildLogs = [
        "Scanning workspace directories...",
        "Assembling raw template modules...",
        "Extracting local override configs...",
        "Compiling static CSS dependencies...",
        "Optimizing profile photos and assets...",
        "Validating semantic HTML elements...",
        "Bundling builder scripts into production target...",
        "Initiating deployment connection with hosting endpoints...",
        "Configuring custom SSL certification...",
        "Generating OSINT assessment logs for InAmigos...",
        "Mapping live URL path node targets...",
        "Syncing Google Drive assessment hooks..."
    ];

    publishBtn.addEventListener("click", () => {
        publishOverlay.classList.remove("hidden");
        modalLoader.classList.remove("hidden");
        modalSuccess.classList.add("hidden");
        
        let progress = 0;
        let logIndex = 0;
        progressBarFill.style.width = "0%";

        const buildInterval = setInterval(() => {
            progress += Math.floor(Math.random() * 10) + 4;
            if (progress >= 100) {
                progress = 100;
                clearInterval(buildInterval);
                
                // Switch to success card
                setTimeout(() => {
                    modalLoader.classList.add("hidden");
                    modalSuccess.classList.remove("hidden");
                }, 400);
            }

            progressBarFill.style.width = `${progress}%`;
            
            // Cycle logs
            if (progress % 12 === 0 || progress % 15 === 0) {
                if (logIndex < buildLogs.length) {
                    loaderLog.innerText = buildLogs[logIndex];
                    logIndex++;
                }
            }

            // Update status title
            if (progress < 30) {
                loaderStatus.innerText = "Assembling Code Bundles...";
            } else if (progress < 60) {
                loaderStatus.innerText = "Optimizing Media & Styling...";
            } else if (progress < 90) {
                loaderStatus.innerText = "Connecting to Edge Servers...";
            } else {
                loaderStatus.innerText = "Configuring DNS & Live Links...";
            }
        }, 150);
    });

    closePublishModalBtn.addEventListener("click", () => {
        publishOverlay.classList.add("hidden");
        driveNotif.classList.add("hidden");
    });

    // Copy live site URL to clipboard
    copyUrlBtn.addEventListener("click", () => {
        liveUrlInput.select();
        document.execCommand("copy");
        copyUrlBtn.innerText = "Copied!";
        setTimeout(() => {
            copyUrlBtn.innerText = "Copy";
        }, 1500);
    });

    // Google Drive assessment save simulation
    driveUploadBtn.addEventListener("click", () => {
        driveUploadBtn.disabled = true;
        driveUploadBtn.innerText = "Uploading to Drive...";
        
        setTimeout(() => {
            driveUploadBtn.disabled = false;
            driveUploadBtn.innerText = "Save Link to Google Drive";
            driveNotif.classList.remove("hidden");
        }, 1000);
    });

    // Generate custom LinkedIn draft post link
    lnShareBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const postText = encodeURIComponent(
            "Thrilled to share my personal profile portfolio website built using a custom AI Page Builder engine! Check it out here: https://santosh-yadav.antigravity.ai #Portfolio #AIBuilder #InAmigosFoundation #Antigravity"
        );
        const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=https://explaino-07.vercel.app&text=${postText}`;
        window.open(linkedinShareUrl, "_blank");
    });

    // ------------------------------------------------------
    // 9. 100% WORKING CONTACT FORM (AJAX VIA FORMSUBMIT)
    // ------------------------------------------------------
    const contactForm = document.getElementById("portfolio-contact-form");
    const contactSuccessOverlay = document.getElementById("contact-success-overlay");
    const closeContactModalBtn = document.getElementById("close-contact-modal-btn");
    const contactSubmitBtn = contactForm.querySelector(".submit-btn");
    const contactProgressBar = document.getElementById("contact-modal-progress-bar");
    let contactAutoDismissTimer = null;

    function showContactSuccessModal() {
        // Restart the progress bar animation by cloning the element
        if (contactProgressBar) {
            contactProgressBar.style.animation = "none";
            // Force reflow so animation restart takes effect
            void contactProgressBar.offsetWidth;
            contactProgressBar.style.animation = "shrinkProgress 2.5s linear forwards";
        }
        contactSuccessOverlay.classList.remove("hidden");

        // Auto-dismiss after 4 seconds
        clearTimeout(contactAutoDismissTimer);
        contactAutoDismissTimer = setTimeout(() => {
            contactSuccessOverlay.classList.add("hidden");
        }, 2500);
    }

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Show loading state
        const originalBtnText = contactSubmitBtn.innerText;
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.innerText = "Sending Message...";

        const formData = new FormData(contactForm);
        const object = {};
        formData.forEach((value, key) => object[key] = value);
        const json = JSON.stringify(object);

        fetch("https://formsubmit.co/ajax/sant7124@gmail.com", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: json
        })
        .then(response => response.json())
        .then(data => {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerText = originalBtnText;

            if (data.success === "true" || data.success === true) {
                showContactSuccessModal();
                contactForm.reset();
            } else {
                alert("Error sending message: " + (data.message || "Unknown error occurred."));
            }
        })
        .catch(error => {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerText = originalBtnText;
            console.error("Error submitting contact form:", error);
            alert("Unable to send message due to a network connection error. Please try again.");
        });
    });

    closeContactModalBtn.addEventListener("click", () => {
        clearTimeout(contactAutoDismissTimer);
        contactSuccessOverlay.classList.add("hidden");
    });
});
