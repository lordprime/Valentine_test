/* ========================================
   OPERATION: FOREVER - Game Logic & State Machine
   ======================================== */

// ============================================
// CONFIGURATION - CUSTOMIZE THESE VALUES
// ============================================
const CONFIG = {
    // Level 1: The significant date (DD.MM.YYYY format)
    level1Answer: btoa('26.01.2026'),

    // Level 2: Personal trivia question and answer
    level2Question: "What word does the intruder like to call you?",
    level2Answer: btoa('kanna'), // Answer (lowercase)

    // Level 3: Message to decode
    level3Message: 'I want to marry you',

    // Intruder name (your name)
    intruderName: 'Agent Unknown',

    // Optional: Background music URL
    musicUrl: ''
};

// ============================================
// GAME STATE
// ============================================
let gameState = {
    currentLevel: 1,
    maxLevel: 5,
    inputEnabled: true,
    typewriterSpeed: 30
};

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {
    consoleOutput: document.getElementById('console-output'),
    commandInput: document.getElementById('command-input'),
    progressFill: document.getElementById('progress-fill'),
    levelIndicator: document.getElementById('level-indicator'),
    proposalModal: document.getElementById('proposal-modal'),
    yesBtn: document.getElementById('yes-btn'),
    bgMusic: document.getElementById('bg-music')
};

// ============================================
// LEVEL DEFINITIONS
// ============================================
const levels = {
    1: {
        title: 'LEVEL 1: SIEM ANALYSIS',
        intro: [
            '╔══════════════════════════════════════════════════════════════╗',
            '║  ⚠️  CRITICAL ALERT: UNAUTHORIZED ACCESS DETECTED  ⚠️        ║',
            '╚══════════════════════════════════════════════════════════════╝',
            '',
            '[SYSTEM] Initializing Heart Mainframe Security Console...',
            '[SYSTEM] Scanning network traffic...',
            '[ALERT] Anomalous traffic pattern detected!',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'MISSION BRIEFING:',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'Lead Investigator, we have detected a breach in the Heart Mainframe.',
            'Your mission: Identify when the Intruder said he\'s "into you".',
            '',
            'TASK: Analyze the server logs. Hidden within the traffic is a',
            'timestamp that marks the beginning of everything.',
            '',
            'Enter the date (DD.MM.YYYY) to isolate the event.',
            '',
            '━━━━━━━━━ SERVER LOGS ━━━━━━━━━'
        ],
        logs: generateServerLogs(),
        hint: '', // User requested harder difficulty, no hint initially? Or maybe a subtle one. 
        // Let's leave hint empty to make it harder as requested, or very generic.
        validate: (input) => btoa(input.trim()) === CONFIG.level1Answer,
        success: [
            '',
            '[SUCCESS] ✓ Date confirmed. The timeline matches.',
            '[SYSTEM] Locking onto temporal signature...',
            '[SYSTEM] Intruder identified: ' + CONFIG.intruderName,
            '',
            'Target acquired. Proceeding to identity verification...'
        ]
    },
    2: {
        title: 'LEVEL 2: OSINT RECONNAISSANCE',
        intro: [
            '',
            '╔══════════════════════════════════════════════════════════════╗',
            '║  🔍 OSINT CHECK: IDENTITY VERIFICATION REQUIRED             ║',
            '╚══════════════════════════════════════════════════════════════╝',
            '',
            '[SYSTEM] Intruder profile loaded: ' + CONFIG.intruderName,
            '[SYSTEM] Social engineering verification in progress...',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'SECURITY QUESTION:',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            '',
            CONFIG.level2Question,
            '',
            'Enter the secret nickname to verify identity:'
        ],
        hint: 'HINT: It\'s a word used with affection... 💭',
        validate: (input) => btoa(input.toLowerCase().trim()) === CONFIG.level2Answer,
        success: [
            '',
            '[SUCCESS] ✓ Identity verification complete!',
            '[SYSTEM] Threat actor confirmed.',
            '[SYSTEM] Encrypted payload detected in system...',
            '',
            'We need to decrypt the intruder\'s message. Proceed to crypto analysis.'
        ]
    },
    3: {
        title: 'LEVEL 3: CRYPTOGRAPHIC ANALYSIS',
        intro: [
            '',
            '╔══════════════════════════════════════════════════════════════╗',
            '║  🔐 ENCRYPTED PAYLOAD DETECTED                              ║',
            '╚══════════════════════════════════════════════════════════════╝',
            '',
            '[SYSTEM] The intruder left a double-encoded message...',
            '[SYSTEM] Analysis indicates: Text -> Base64 -> Hex',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'ENCRYPTED PAYLOAD:',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            '',
            // Encode: Message -> Base64 -> Hex
            stringToHex(btoa(CONFIG.level3Message)),
            '',
            'TASK: Decode the message to understand the intruder\'s intent.',
            '1. Decode the message',
            'Enter the final decoded message:'
        ],
        hint: 'HINT: Hex -> ASCII, then Base64 Decode... 🔄',
        validate: (input) => input.toLowerCase().trim() === CONFIG.level3Message.toLowerCase(),
        success: [
            '',
            '[SUCCESS] ✓ Payload decrypted successfully!',
            '[SYSTEM] Message decoded: "' + CONFIG.level3Message + '"',
            '[WARNING] Intruder intent analysis: ROMANTIC THREAT DETECTED',
            '',
            'The intruder is escalating privileges...'
        ]
    },
    4: {
        title: 'LEVEL 4: PRIVILEGE ESCALATION',
        intro: [
            '',
            '╔══════════════════════════════════════════════════════════════╗',
            '║  🚫 ACCESS DENIED - AUTHENTICATION REQUIRED                 ║',
            '╚══════════════════════════════════════════════════════════════╝',
            '',
            '[ERROR] Insufficient privileges to access Heart Core.',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'CURRENT STATUS:',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            '',
            '  Current Role:   friend',
            '  Required Role:  wife',
            '  Status:         ACCESS DENIED',
            '',
            '[SYSTEM] Standard authentication bypassed.',
            '[SYSTEM] Looking for alternative entry points...',
            '',
            'HINT: You taught the intruder a specific SQL query long ago...',
            'Can you recall it to bypass the restrictions?',
            '',
            'INPUT QUERY:'
        ],
        hint: 'HINT: It involves reading everything from a "bucket list"...',
        validate: (input) => {
            // Strict validation for the specific query requested
            const normalizedInput = input.trim().replace(/\s+/g, ' ').toUpperCase();
            return normalizedInput === 'SELECT * FROM BUCKET_LIST;' || normalizedInput === 'SELECT * FROM BUCKET_LIST';
        },
        success: [
            '',
            '[SUCCESS] ✓ SQL Injection successful!',
            '',
            '  ╔════════════════════════════════════════╗',
            '  ║  ROLE ESCALATION: friend → wife        ║',
            '  ║  STATUS: PENDING APPROVAL              ║',
            '  ╚════════════════════════════════════════╝',
            '',
            '[SYSTEM] Root access granted to Heart Mainframe.',
            '[SYSTEM] Final payload ready for execution...',
            ''
        ]
    },
    5: {
        title: 'LEVEL 5: REMOTE CODE EXECUTION',
        intro: [
            '',
            '╔══════════════════════════════════════════════════════════════╗',
            '║  💚 ROOT ACCESS GRANTED - FINAL PAYLOAD READY               ║',
            '╚══════════════════════════════════════════════════════════════╝',
            '',
            '[SYSTEM] You have gained full access to the Heart Mainframe.',
            '[SYSTEM] A suspicious script has been detected...',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            'PAYLOAD ANALYSIS:',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            '',
            '  #!/bin/bash',
            '  # marry_me.sh - Final System Patch',
            '  ',
            '  echo "Initiating forever protocol..."',
            '  sudo upgrade --role girlfriend --to wife',
            '  systemctl enable happiness.service',
            '  echo "System patched with love."',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━',
            '',
            'Execute marry_me.sh? [Y/n]'
        ],
        hint: '',
        validate: (input) => input.toLowerCase().trim() === 'y' || input.toLowerCase().trim() === 'yes',
        success: []
    }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

// Generate servers logs - NO HIGHLIGHTING as requested
function generateServerLogs() {
    const normalIPs = [
        '192.168.1.105', '10.0.0.42', '172.16.0.89', '192.168.0.1',
        '10.10.10.10', '172.31.255.1', '192.168.100.50', '10.0.1.200'
    ];

    const actions = [
        'GET /api/status HTTP/1.1',
        'POST /auth/login HTTP/1.1',
        'GET /dashboard HTTP/1.1',
        'PUT /api/update HTTP/1.1',
        'GET /health HTTP/1.1'
    ];

    const logs = [];
    const targetDate = atob(CONFIG.level1Answer); // 26.01.2026

    // Generate 20 log entries to make it a bit of a scroll/hunt
    for (let i = 0; i < 20; i++) {
        const timestamp = generateTimestamp(i);

        // Hide the target date in the "Size" or "Status" or just make it part of the log text?
        // Request: "identify when did intruder say he's into you and add an date as 26.01.2026"
        // Let's hide it as a timestamp or a data field in the log.
        // User said "add an date as 26.01.2026", let's put it in the log content.

        if (i === 12) { // Hidden deeper
            // The target log without special highlighting class
            logs.push({
                text: `[${timestamp}] SRC_IP: 192.168.1.50 | POST /memories/start HTTP/1.1 | ${targetDate} | Status: 200`,
                suspicious: false // No red highlight as requested
            });
        } else {
            const ip = normalIPs[Math.floor(Math.random() * normalIPs.length)];
            const action = actions[Math.floor(Math.random() * actions.length)];
            logs.push({
                text: `[${timestamp}] SRC_IP: ${ip} | ${action} | Status: 200 | Size: ${Math.floor(Math.random() * 5000) + 500}`,
                suspicious: false
            });
        }
    }

    return logs;
}

// Generate realistic timestamp
function generateTimestamp(offset) {
    const date = new Date();
    date.setMinutes(date.getMinutes() - (25 - offset));
    return date.toISOString().replace('T', ' ').substring(0, 19);
}

// Convert string to hex representation
function stringToHex(str) {
    return str.split('').map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');
}

// Typewriter effect
function typeWriter(text, element, speed = gameState.typewriterSpeed) {
    return new Promise(resolve => {
        let i = 0;
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        element.appendChild(cursor);

        function type() {
            if (i < text.length) {
                element.insertBefore(document.createTextNode(text.charAt(i)), cursor);
                i++;
                setTimeout(type, speed);
            } else {
                cursor.remove();
                resolve();
            }
        }
        type();
    });
}


// Add line to console
async function addConsoleLine(text, className = '', useTypewriter = false) {
    const line = document.createElement('div');
    line.className = `console-line ${className}`;
    elements.consoleOutput.appendChild(line);

    if (useTypewriter && text.length > 0) {
        await typeWriter(text, line);
    } else {
        line.textContent = text;
    }

    scrollToBottom();
    return line;
}

// Add log entry (for server logs)
function addLogEntry(log) {
    const line = document.createElement('div');
    line.className = `log-entry ${log.suspicious ? 'suspicious' : ''}`;
    line.textContent = log.text;
    elements.consoleOutput.appendChild(line);
    scrollToBottom();
}

// Scroll console to bottom
function scrollToBottom() {
    elements.consoleOutput.scrollTop = elements.consoleOutput.scrollHeight;
}

// Update progress bar and stages
function updateProgress() {
    const percentage = (gameState.currentLevel / gameState.maxLevel) * 100;
    elements.progressFill.style.width = `${percentage}%`;
    elements.levelIndicator.textContent = `${gameState.currentLevel} / ${gameState.maxLevel}`;

    // Update stage indicators
    document.querySelectorAll('.progress-stages .stage').forEach((stage, index) => {
        const level = index + 1;
        stage.classList.remove('active', 'completed');

        if (level < gameState.currentLevel) {
            stage.classList.add('completed');
        } else if (level === gameState.currentLevel) {
            stage.classList.add('active');
        }
    });
}

// Display current level
async function displayLevel() {
    const level = levels[gameState.currentLevel];

    // Clear previous content
    elements.consoleOutput.innerHTML = '';

    // Display title
    await addConsoleLine(level.title, 'system', true);

    // Wait a moment
    await delay(300);

    // Display intro text
    for (const line of level.intro) {
        await addConsoleLine(line, '', false);
        await delay(50);
    }

    // Display logs for level 1
    if (level.logs) {
        await delay(200);
        for (const log of level.logs) {
            addLogEntry(log);
            await delay(100);
        }
        await addConsoleLine('', '', false);
        await addConsoleLine('━━━━━━━━━ END OF LOGS ━━━━━━━━━', 'info', false);
    }

    // Display hint
    if (level.hint) {
        await delay(500);
        await addConsoleLine('', '', false);
        await addConsoleLine(level.hint, 'warning', false);
    }

    // Enable input
    gameState.inputEnabled = true;
    elements.commandInput.focus();
}

// Handle user input
async function handleInput(input) {
    if (!gameState.inputEnabled || !input.trim()) return;

    gameState.inputEnabled = false;

    // Echo the command
    await addConsoleLine(`root@heart:~$ ${input}`, '', false);

    const level = levels[gameState.currentLevel];

    // Validate the answer
    if (level.validate(input)) {
        // Success!
        for (const line of level.success) {
            await addConsoleLine(line, 'success', false);
            await delay(100);
        }

        if (gameState.currentLevel === 5) {
            // Final level - trigger proposal!
            await delay(500);
            triggerProposal();
        } else {
            // Advance to next level
            gameState.currentLevel++;
            updateProgress();
            await delay(1000);
            displayLevel();
        }
    } else {
        // Wrong answer
        await addConsoleLine('', '', false);
        await addConsoleLine('[ERROR] Incorrect. Access denied. Try again.', 'error', false);
        await addConsoleLine('', '', false);

        gameState.inputEnabled = true;
        elements.commandInput.focus();
    }

    elements.commandInput.value = '';
}

// Delay helper
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Trigger the proposal!
function triggerProposal() {
    // Hide terminal
    document.getElementById('terminal').style.display = 'none';

    // Show modal
    elements.proposalModal.classList.remove('hidden');

    // Play music if configured
    if (CONFIG.musicUrl) {
        elements.bgMusic.src = CONFIG.musicUrl;
        elements.bgMusic.play().catch(() => { }); // Ignore autoplay errors
    }

    // Launch confetti!
    launchConfetti();

    // Continuous confetti
    const confettiInterval = setInterval(launchConfetti, 3000);

    // Handle "YES" button
    elements.yesBtn.addEventListener('click', () => {
        clearInterval(confettiInterval);

        // Big finale confetti
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                confetti({
                    particleCount: 200,
                    spread: 180,
                    origin: { y: 0.6 }
                });
            }, i * 500);
        }

        // Update button
        elements.yesBtn.innerHTML = '<i class="fas fa-heart"></i> FOREVER 💚';
        elements.yesBtn.disabled = true;
        elements.yesBtn.style.background = 'var(--neon-green)';
        elements.yesBtn.style.color = 'var(--bg-dark)';
    });
}

// Launch confetti effect
function launchConfetti() {
    // Left side
    confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#00ff00', '#ff0000', '#00ffff', '#ffff00']
    });

    // Right side
    confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#00ff00', '#ff0000', '#00ffff', '#ffff00']
    });
}

// ============================================
// EVENT LISTENERS
// ============================================

// Command input handler
elements.commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        handleInput(elements.commandInput.value);
    }
});

// Keep focus on input
document.addEventListener('click', () => {
    if (gameState.inputEnabled) {
        elements.commandInput.focus();
    }
});

// ============================================
// INITIALIZATION
// ============================================

async function init() {
    // Boot sequence
    await addConsoleLine('Initializing Heart Mainframe Security System...', 'system', true);
    await delay(500);
    await addConsoleLine('[OK] Core systems online', 'success', false);
    await delay(200);
    await addConsoleLine('[OK] Neural network synchronized', 'success', false);
    await delay(200);
    await addConsoleLine('[OK] Love protocols activated', 'success', false);
    await delay(200);
    await addConsoleLine('[WARNING] Intrusion detected!', 'warning', false);
    await delay(1000);

    // Clear and start level 1
    elements.consoleOutput.innerHTML = '';
    updateProgress();
    displayLevel();
}

// Start the game when DOM is ready
document.addEventListener('DOMContentLoaded', init);
