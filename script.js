// ========================================================================
// 1. DATA STRUCTURE (REFACTORED FOR EASY MAINTENANCE)
// *** စက်ပစ္စည်း အချက်အလက် အားလုံးကို ဤနေရာတွင် လွယ်ကူစွာ ပြင်ဆင်နိုင်ပါသည် ***
// ========================================================================

const CORRECT_USERNAME = 'user';
const CORRECT_PASSWORD = '123';

const LINE_CONFIG = {
    '2': 'AB',
    '3': 'ABC',
    '4': 'ABC',
    '5': 'ABCD'
};

const MACHINES_DATA = [
    {
        id: "Channelizer-Detail", // စက်ရဲ့ Unique ID (အရေးကြီး)
        name: "Channelizer Conveyor", // Menu မှာပြမယ့်နာမည်
        model: "CH-450-A",
        installDate: "2024-05-15",
        manufacturer: "MyanTech Engineering",
        imageUrl: "Channelizer.jpg", // ကိုယ်ထည့်ချင်တဲ့ ပုံ Path
        imageAlt: "Channelizer Conveyor for Line Separation",
        mechanical: [
            { id: "MEC-001", desc: "Ø50mm PVC Roller, Brand: Rulmeca" },
            { id: "MEC-002", desc: "Frame: Stainless Steel SUS304" }
        ],
        electrical: [
            { id: "ELE-001", desc: "Motor: 1.5 KW, Brand: SEW-Eurodrive" },
            { id: "ELE-002", desc: "Inverter: VFD 2.2KW, Brand: Delta" }
        ],
        spareParts: [
            { id: "SP-001", name: "1.5 KW Motor", code: "SEW-M15", quantity: "1 pc" },
            { id: "SP-002", name: "Photoelectric Sensor", code: "SICK-P45", quantity: "2 pcs" }
        ]
    },
    {
        id: "Transfer-Detail",
        name: "Transfer Conveyor",
        model: "TC-200-L",
        installDate: "2023-11-01",
        manufacturer: "Local Fab. Co.",
        imageUrl: 'https://via.placeholder.com/600x400/ffda6a/121a28?text=Transfer+Conveyor',
        imageAlt: "Transfer Conveyor System",
        mechanical: [{ id: "MEC-011", desc: "Modular Plastic Belt, Width 300mm" }],
        electrical: [{ id: "ELE-011", desc: "Motor: 0.75 KW, Brand: Siemens" }],
        spareParts: [
            { id: "SP-011", name: "0.75 KW Motor", code: "SIEM-M75", quantity: "1 pc" },
        ]
    },
    {
        id: "Metal-Detail",
        name: "Metal Detector",
        model: "MD-PRO-300",
        installDate: "2024-01-20",
        manufacturer: "Mettler-Toledo",
        imageUrl: 'https://via.placeholder.com/600x400/dc3545/121a28?text=Metal+Detector',
        imageAlt: "Metal Detector with Reject System",
        mechanical: [{ id: "MEC-021", desc: "Conveyor Belt: Food Grade PU" }],
        electrical: [{ id: "ELE-021", desc: "Reject System: Air Blast (SMC Solenoid)" }],
        spareParts: [{ id: "SP-021", name: "Air Solenoid Valve", code: "SMC-V01", quantity: "1 pc" }]
    },
    {
        id: "Wrapping-Detail",
        name: "Wrapping Machine",
        model: "WM-4000-SERVO",
        installDate: "2024-06-10",
        manufacturer: "Global Packaging",
        imageUrl: 'https://via.placeholder.com/600x400/28a745/121a28?text=Wrapping+Machine',
        imageAlt: "High Speed Wrapping Machine",
        mechanical: [{ id: "MEC-031", desc: "Sealing Jaw: Heating Element (Nichrome)" }],
        electrical: [{ id: "ELE-031", desc: "Main Motor: Servo 2KW, Brand: Delta" }],
        spareParts: [{ id: "SP-031", name: "Heating Element", code: "HE-500W", quantity: "2 pcs" }]
    },
    {
        id: "DispenserOil-Detail",
        name: "Pouch Dispenser (Oil)",
        model: "PDO-VOL-50",
        installDate: "2023-10-15",
        manufacturer: "Fluid Control Inc.",
        imageUrl: 'https://via.placeholder.com/600x400/007bff/121a28?text=Machine+Image+N/A',
        imageAlt: "Pouch Dispenser (Oil) Machine",
        mechanical: [{ id: "MEC-041", desc: "Pump: Diaphragm Pump" }],
        electrical: [{ id: "ELE-041", desc: "Motor: Stepper Motor 1.8°" }],
        spareParts: [{ id: "SP-041", name: "Diaphragm Pump Head", code: "DPH-V01", quantity: "1 pc" }]
    },
    {
        id: "DispenserPowder-Detail",
        name: "Pouch Dispenser (Powder)",
        model: "PDP-AUG-100",
        installDate: "2023-10-15",
        manufacturer: "Bulk Solids Tech",
        imageUrl: 'https://via.placeholder.com/600x400/007bff/121a28?text=Machine+Image+N/A',
        imageAlt: "Pouch Dispenser (Powder) Machine",
        mechanical: [{ id: "MEC-051", desc: "Auger: Stainless Steel 304" }],
        electrical: [{ id: "ELE-051", desc: "Controller: Weight Feedback System" }],
        spareParts: [{ id: "SP-051", name: "Auger Screw", code: "AUG-SS304", quantity: "1 pc" }]
    },
    {
        id: "DateMachine-Detail",
        name: "Date Machine",
        model: "DM-INKJET-H4",
        installDate: "2024-03-01",
        manufacturer: "Domino Coding",
        imageUrl: 'https://via.placeholder.com/600x400/007bff/121a28?text=Machine+Image+N/A',
        imageAlt: "Inkjet Date Coding Machine",
        mechanical: [{ id: "MEC-061", desc: "Print Head: Inkjet" }],
        electrical: [{ id: "ELE-061", desc: "Encoder: Rotary Encoder" }],
        spareParts: [{ id: "SP-061", name: "Ink Cartridge", code: "DOM-INK01", quantity: "5 pcs" }]
    },
    {
        id: "Packer-Detail",
        name: "Packer Conveyor",
        model: "PC-EXIT-PRO",
        installDate: "2023-12-12",
        manufacturer: "System Integration Ltd.",
        imageUrl: 'packer.jpg',
        imageAlt: "Packer Conveyor Exit",
        mechanical: [{ id: "MEC-071", desc: "Roller: Gravity Roller (Nylon)" }],
        electrical: [{ id: "ELE-071", desc: "Sensor: Box Counter Photo Sensor" }],
        spareParts: [{ id: "SP-071", name: "Geared Motor", code: "GM-037", quantity: "1 pc" }]
    }
    // --- စက်အသစ်များထည့်လိုပါက အပေါ်က format အတိုင်း ဒီနေရာမှာ copy ကူးပြီး ထပ်ထည့်နိုင်ပါသည် ---
];


// ========================================================================
// 2. DOM Elements Selection & Core Functions
// ========================================================================

const loginContainer = document.getElementById('login-container');
const appContainer = document.getElementById('app-container');
const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const logoutBtn = document.getElementById('logout-btn');
const accordionButtons = document.querySelectorAll('.accordion-button');
const detailContent = document.getElementById('detail-content');
const detailTitle = document.getElementById('detail-title');
const backBtn = document.getElementById('back-btn');
const printPdfBtn = document.getElementById('print-pdf-btn');


// Generates the list of machines for an accordion line
function generateMachineHtml(line) {
    const lineType = LINE_CONFIG[line];
    if (!lineType) return ''; // line config မရှိရင် ဘာမှမပြ
    const letters = lineType.split('');
    let html = '';

    // Channelizer Conveyor (Always singular)
    const channelizer = MACHINES_DATA.find(m => m.name === "Channelizer Conveyor");
    if (channelizer) {
        html += `
            <li class="main-machine" data-detail-key="${channelizer.id}" data-machine-name="${channelizer.name}">
                <i class="fas fa-box-open"></i> ${channelizer.name}
            </li>
        `;
    }

    // Other Machines (Loop through the rest)
    MACHINES_DATA.filter(m => m.name !== "Channelizer Conveyor").forEach(machine => {
        letters.forEach(letter => {
            const machineFullName = `${machine.name} (${letter})`;
            html += `
                <li class="main-machine" data-detail-key="${machine.id}" data-machine-name="${machineFullName}">
                    <i class="fas fa-tools"></i> ${machineFullName}
                </li>
            `;
        });
    });

    return html;
}

// Switches between views (Login, Dashboard, Detail)
function switchView(viewId) {
    const views = document.querySelectorAll('.view-panel');
    views.forEach(view => {
        view.classList.add('hidden');
        view.classList.remove('active');
    });
    const targetView = document.getElementById(viewId);
    targetView.classList.remove('hidden');
    targetView.classList.add('active');
}

// Renders machine details with the new side-by-side layout
function renderMachineDetails(detailKey, machineName) {
    // MACHINES_DATA array ထဲကနေ သက်ဆိုင်ရာ စက်ရဲ့ object ကို id နဲ့ ရှာမယ်
    const details = MACHINES_DATA.find(m => m.id === detailKey);

    if (!details) {
        detailContent.innerHTML = `<p class="error-message">No detail record found for ${machineName}.</p>`;
        return;
    }

    detailTitle.textContent = machineName;

    const mapTechDetails = (data = []) => data.map(item => `<p><i class="fas fa-microchip"></i> <strong>ID: ${item.id}</strong> - ${item.desc}</p>`).join('');
    const mapSpareParts = (data = []) => data.map(item =>
        `<p><i class="fas fa-list-ul"></i> <strong>${item.name}</strong> (Code: ${item.code}) - ${item.quantity}</p>`
    ).join('');

    // Sidebar Content (Image and Basic Info)
    const sidebarHtml = `
        <div class="detail-sidebar">
            <div class="machine-image-container">
                <img src="${details.imageUrl}" alt="${details.imageAlt}">
                <p class="caption">${machineName}</p>
            </div>
            <div class="detail-section">
                <h4><i class="fas fa-info-circle"></i> Info (အခြေခံ)</h4>
                <div class="detail-info">
                    <p><strong>Model:</strong> ${details.model || 'N/A'}</p>
                    <p><strong>Install Date:</strong> ${details.installDate || 'N/A'}</p>
                    <p><strong>Manufacturer:</strong> ${details.manufacturer || 'N/A'}</p>
                </div>
            </div>
        </div>
    `;

    // Main Content (Mechanical, Electrical, Spare Parts)
    const mainContentHtml = `
        <div class="detail-main-content">
            <div class="detail-section">
                <h4><i class="fas fa-cogs"></i> Mechanical Specs (စက်ပိုင်းဆိုင်ရာ)</h4>
                <div class="detail-info">${mapTechDetails(details.mechanical)}</div>
            </div>
            <div class="detail-section">
                <h4><i class="fas fa-bolt"></i> Electrical Specs (လျှပ်စစ်ပိုင်းဆိုင်ရာ)</h4>
                <div class="detail-info">${mapTechDetails(details.electrical)}</div>
            </div>
            <div class="detail-section">
                <h4><i class="fas fa-tools"></i> Spare Parts List (အပိုပစ္စည်းစာရင်း)</h4>
                <div class="detail-info">${mapSpareParts(details.spareParts)}</div>
            </div>
        </div>
    `;

    detailContent.innerHTML = sidebarHtml + mainContentHtml;
    switchView('machine-detail');
}


// ========================================================================
// 3. Event Listeners
// ========================================================================

// Login Form Submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
        // SUCCESS: Login and switch to app view
        localStorage.setItem('loggedIn', 'true');
        loginContainer.classList.add('hidden');
        appContainer.classList.remove('hidden');
        switchView('history-dashboard');
        loginMessage.textContent = '';
        loginForm.reset();
    } else {
        // FAIL: Show error message
        loginMessage.textContent = 'Invalid Username or Password! (Try user/123)';
    }
});

// Logout Button
logoutBtn.addEventListener('click', function() {
    appContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    localStorage.removeItem('loggedIn');
    loginForm.reset();
});

// Check for existing session on page load
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('loggedIn') === 'true') {
        loginContainer.classList.add('hidden');
        appContainer.classList.remove('hidden');
        switchView('history-dashboard');
    }
});

// Accordion Menu Toggles
accordionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const item = button.closest('.accordion-item');
        const content = item.querySelector('.accordion-content');
        const line = item.getAttribute('data-line');
        const machineList = content.querySelector('.machine-list');

        // Close other open accordions
        document.querySelectorAll('.accordion-content').forEach(otherContent => {
            if (otherContent !== content && otherContent.classList.contains('show')) {
                otherContent.classList.remove('show');
                otherContent.closest('.accordion-item').querySelector('.accordion-button').classList.remove('active');
            }
        });

        // Toggle the clicked one
        content.classList.toggle('show');
        button.classList.toggle('active');

        // Load content if opened
        if (content.classList.contains('show')) {
            if (machineList.innerHTML.trim() === '') {
                machineList.innerHTML = generateMachineHtml(line);
            }
            attachMachineClickListeners();
        }
    });
});

// Machine Detail View Logic
function attachMachineClickListeners() {
    document.querySelectorAll('.machine-list li.main-machine').forEach(machineItem => {
        // Prevent duplicate listeners by removing old one first
        machineItem.removeEventListener('click', handleMachineClick);
        machineItem.addEventListener('click', handleMachineClick);
    });
}

function handleMachineClick(e) {
    const detailKey = e.currentTarget.getAttribute('data-detail-key');
    const machineName = e.currentTarget.getAttribute('data-machine-name');
    renderMachineDetails(detailKey, machineName);
}

// Back Button
backBtn.addEventListener('click', () => {
    switchView('history-dashboard');
    document.body.classList.remove('print-mode');
    document.getElementById('app-container').classList.remove('print-mode');
});

// Print to PDF Button Logic
printPdfBtn.addEventListener('click', () => {
    document.body.classList.add('print-mode');
    document.getElementById('app-container').classList.add('print-mode');

    // Triggers the browser print dialog, which uses the @media print CSS styles
    window.print();

    // Clean up the print-mode class after printing (with a slight delay)
    setTimeout(() => {
        document.body.classList.remove('print-mode');
        document.getElementById('app-container').classList.remove('print-mode');
    }, 500);
});

// Initial attachment of listeners
attachMachineClickListeners();

