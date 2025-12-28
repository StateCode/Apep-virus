class Translator {
    constructor() {
        this.currentLang = 'en';
        this.translations = {
            'en': {
                'title': '⚠️ SECURITY BREACH DETECTED',
                'command': 'system_scan --detect=apep_malware',
                'alert_title': 'CRITICAL SECURITY ALERT',
                'advise': 'I strongly advise you to stop using Apep immediately.',
                'evidence': 'Publicly available evidence shows that this software contains MALWARE COMPONENTS, including credential-stealing functionality and network backdoor behavior.',
                'source_analysis': 'SOURCE ANALYSIS:',
                'view_gist': 'VIEW FULL GIST SOURCE',
                'logic_title': 'MALWARE LOGIC ANALYSIS:',
                'logic_desc': 'The code includes logic consistent with:',
                'logic1': 'Stealing browser passwords and saved credentials',
                'logic2': 'Unauthorized network connections to remote servers',
                'logic3': 'Discord-related data extraction and token theft',
                'logic4': 'Data exfiltration to command & control servers',
                'logic5': 'Persistence mechanisms and stealth installation',
                'logic6': 'Antivirus evasion and detection avoidance',
                'features_title': 'MALWARE CAPABILITIES:',
                'feature1_title': 'Multi-Browser Targeting',
                'feature1_desc': 'Targets Chrome, Firefox, Edge, Opera, Brave etc.',
                'feature2_title': 'Credential Harvesting',
                'feature2_desc': 'Extracts saved passwords and autofill data',
                'feature3_title': 'Session Hijacking',
                'feature3_desc': 'Steals cookies and active sessions',
                'feature4_title': 'Crypto Wallet Theft',
                'feature4_desc': 'Targets cryptocurrency wallets and extensions',
                'code_analysis_title': 'MALWARE SOURCE CODE ANALYSIS:',
                'code_analysis_desc': 'Select code section to analyze:',
                'btn_code1': 'Browser Data Access',
                'btn_code2': 'Password Extraction',
                'btn_code3': 'Multi-Browser Targeting',
                'btn_code4': 'Data Collection & Exfiltration',
                'remediation_title': 'IMMEDIATE REMEDIATION:',
                'remediation1': 'Remove Apep software immediately',
                'remediation2': 'Change ALL passwords (email, banking, social media)',
                'remediation3': 'Run full antivirus scan with updated definitions',
                'remediation4': 'Clear browser cookies and saved passwords',
                'remediation5': 'Enable two-factor authentication on all accounts',
                'remediation6': 'Monitor accounts for suspicious activity',
                'footer_warning': 'THIS IS A SECURITY RESEARCH SITE - EDUCATIONAL PURPOSES ONLY',
                'footer_btn': 'GITHUB REFERENCES',
                'hacker1': '[ SYSTEM COMPROMISE DETECTED ]',
                'hacker2': '[ MALWARE_ACTIVE: TRUE ]',
                'hacker3': '[ THREAT_LEVEL: CRITICAL ]',
                
                'back_to_analysis': 'BACK TO ANALYSIS',
                'critical_severity': 'CRITICAL SEVERITY',
                'high_severity': 'HIGH SEVERITY',
                'medium_severity': 'MEDIUM SEVERITY',
                'purpose': 'Purpose:',
                'target': 'Target:',
                'risk': 'Risk:',
                'detection_title': 'DETECTION SIGNATURES:',
                'next_module': 'NEXT MODULE:',
                
                'full_gist_title': 'COMPLETE GIST ANALYSIS',
                'gist_command': 'analyze --full --source=gist',
                'file_count': 'Files:',
                'total_lines': 'Total lines:',
                'last_updated': 'Last updated:',
                'view_file': 'VIEW FILE',
                'back_to_files': 'BACK TO FILE LIST',
                
                'github_title': 'GITHUB REFERENCES & RESOURCES',
                'github_command': 'fetch --resources --github',
                'repo_stars': 'Stars:',
                'repo_forks': 'Forks:',
                'repo_issues': 'Issues:',
                'visit_repo': 'VISIT REPOSITORY'
            },
            'ru': {
                'title': '⚠️ ОБНАРУЖЕНА УГРОЗА БЕЗОПАСНОСТИ',
                'command': 'system_scan --detect=apep_malware',
                'alert_title': 'КРИТИЧЕСКОЕ ПРЕДУПРЕЖДЕНИЕ',
                'advise': 'Настоятельно рекомендую немедленно прекратить использование Apep.',
                'evidence': 'Общедоступные данные показывают, что это ПО содержит ВРЕДОНОСНЫЕ КОМПОНЕНТЫ, включая функции кражи учетных данных и бэкдор для сетевых подключений.',
                'source_analysis': 'АНАЛИЗ ИСТОЧНИКА:',
                'view_gist': 'ПОСМОТРЕТЬ ПОЛНЫЙ ИСТОЧНИК GIST',
                'logic_title': 'АНАЛИЗ ЛОГИКИ ВРЕДОНОСНОГО ПО:',
                'logic_desc': 'Код содержит логику, соответствующую:',
                'logic1': 'Краже паролей и сохраненных учетных данных браузера',
                'logic2': 'Несанкционированным сетевым подключениям к удаленным серверам',
                'logic3': 'Извлечению данных Discord и краже токенов',
                'logic4': 'Экспорту данных на серверы управления',
                'logic5': 'Механизмам сохранения и скрытой установки',
                'logic6': 'Обходу антивирусов и избеганию обнаружения',
                'features_title': 'ВОЗМОЖНОСТИ ВРЕДОНОСНОГО ПО:',
                'feature1_title': 'Мультибраузерная атака',
                'feature1_desc': 'Цели: Chrome, Firefox, Edge, Opera, Brave и др.',
                'feature2_title': 'Сбор учетных данных',
                'feature2_desc': 'Извлекает сохраненные пароли и данные автозаполнения',
                'feature3_title': 'Перехват сессий',
                'feature3_desc': 'Кража cookies и активных сессий',
                'feature4_title': 'Кража криптокошельков',
                'feature4_desc': 'Атакует криптовалютные кошельки и расширения',
                'code_analysis_title': 'АНАЛИЗ ИСХОДНОГО КОДА ВРЕДОНОСНОГО ПО:',
                'code_analysis_desc': 'Выберите раздел кода для анализа:',
                'btn_code1': 'Доступ к данным браузера',
                'btn_code2': 'Извлечение паролей',
                'btn_code3': 'Мультибраузерная атака',
                'btn_code4': 'Сбор и экспорт данных',
                'remediation_title': 'НЕМЕДЛЕННЫЕ ДЕЙСТВИЯ:',
                'remediation1': 'Немедленно удалите ПО Apep',
                'remediation2': 'Измените ВСЕ пароли (email, банк, соцсети)',
                'remediation3': 'Запустите полную проверку антивирусом',
                'remediation4': 'Очистите cookies и сохраненные пароли',
                'remediation5': 'Включите двухфакторную аутентификацию',
                'remediation6': 'Мониторьте аккаунты на подозрительную активность',
                'footer_warning': 'ЭТОТ САЙТ ДЛЯ ИССЛЕДОВАНИЙ БЕЗОПАСНОСТИ - ТОЛЬКО В ОБРАЗОВАТЕЛЬНЫХ ЦЕЛЯХ',
                'footer_btn': 'ССЫЛКИ НА GITHUB',
                'hacker1': '[ ОБНАРУЖЕНА КОМПРОМЕТАЦИЯ СИСТЕМЫ ]',
                'hacker2': '[ ВРЕДОНОС_АКТИВЕН: ИСТИНА ]',
                'hacker3': '[ УРОВЕНЬ_УГРОЗЫ: КРИТИЧЕСКИЙ ]',
                
                'back_to_analysis': 'НАЗАД К АНАЛИЗУ',
                'critical_severity': 'КРИТИЧЕСКИЙ',
                'high_severity': 'ВЫСОКИЙ',
                'medium_severity': 'СРЕДНИЙ',
                'purpose': 'Назначение:',
                'target': 'Цель:',
                'risk': 'Риск:',
                'detection_title': 'СИГНАТУРЫ ОБНАРУЖЕНИЯ:',
                'next_module': 'СЛЕДУЮЩИЙ МОДУЛЬ:',
                
                'full_gist_title': 'ПОЛНЫЙ АНАЛИЗ GIST',
                'gist_command': 'analyze --full --source=gist',
                'file_count': 'Файлов:',
                'total_lines': 'Всего строк:',
                'last_updated': 'Обновлено:',
                'view_file': 'ПОСМОТРЕТЬ ФАЙЛ',
                'back_to_files': 'НАЗАД К СПИСКУ ФАЙЛОВ',
                
                'github_title': 'ССЫЛКИ НА GITHUB И РЕСУРСЫ',
                'github_command': 'fetch --resources --github',
                'repo_stars': 'Звезды:',
                'repo_forks': 'Форки:',
                'repo_issues': 'Проблемы:',
                'visit_repo': 'ПЕРЕЙТИ В РЕПОЗИТОРИЙ'
            }
        };
        
        this.init();
    }
    
    init() {
        const savedLang = localStorage.getItem('malware_site_lang');
        const browserLang = navigator.language.substring(0, 2);
        
        if (savedLang) {
            this.currentLang = savedLang;
        } else if (browserLang === 'ru') {
            this.currentLang = 'ru';
        }
        
        this.applyLanguage();
        this.setupEventListeners();
    }
    
    applyLanguage() {
        localStorage.setItem('malware_site_lang', this.currentLang);
        
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === this.currentLang) {
                btn.classList.add('active');
            }
        });
        
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[this.currentLang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.value = this.translations[this.currentLang][key];
                } else {
                    element.textContent = this.translations[this.currentLang][key];
                }
            }
        });
        
        if (typeof Prism !== 'undefined' && Prism.plugins.copyToClipboard) {
            const copyButton = document.querySelector('.prism-copy-to-clipboard-button');
            if (copyButton) {
                copyButton.setAttribute('data-copy-state', 
                    this.currentLang === 'ru' ? 'copy' : 'copy'
                );
            }
        }
    }
    
    setupEventListeners() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                if (lang && lang !== this.currentLang) {
                    this.currentLang = lang;
                    this.applyLanguage();
                    
                    document.body.style.opacity = '0.7';
                    setTimeout(() => {
                        document.body.style.opacity = '1';
                    }, 300);
                }
            });
        });
    }
}

class MatrixEffect {
    constructor() {
        this.chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
        this.container = document.querySelector('.matrix-effect');
        this.init();
    }
    
    init() {
        if (!this.container) return;
        
        for (let i = 0; i < 50; i++) {
            this.createChar(i);
        }
        
        setInterval(() => {
            this.updateChars();
        }, 100);
    }
    
    createChar(index) {
        const char = document.createElement('div');
        char.className = 'matrix-char';
        char.textContent = this.chars[Math.floor(Math.random() * this.chars.length)];
        char.style.left = `${Math.random() * 100}%`;
        char.style.top = `${-Math.random() * 100}px`;
        char.style.animationDelay = `${Math.random() * 5}s`;
        char.style.animationDuration = `${3 + Math.random() * 5}s`;
        char.dataset.speed = (1 + Math.random() * 2).toFixed(2);
        char.dataset.opacity = (0.1 + Math.random() * 0.3).toFixed(2);
        
        this.container.appendChild(char);
    }
    
    updateChars() {
        const chars = document.querySelectorAll('.matrix-char');
        chars.forEach(char => {
            let top = parseFloat(char.style.top) || -50;
            const speed = parseFloat(char.dataset.speed);
            
            top += speed;
            
            if (top > window.innerHeight) {
                top = -50;
                char.style.left = `${Math.random() * 100}%`;
                char.textContent = this.chars[Math.floor(Math.random() * this.chars.length)];
                char.dataset.opacity = (0.1 + Math.random() * 0.3).toFixed(2);
            }
            
            char.style.top = `${top}px`;
            char.style.opacity = char.dataset.opacity;
        });
    }
}

class TypingEffect {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('.typing').forEach(el => {
            this.animateTyping(el);
        });
    }
    
    animateTyping(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--matrix-green)';
        
        let i = 0;
        const speed = 50; 
        
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            } else {
                setInterval(() => {
                    element.style.borderRight = element.style.borderRight === '2px solid transparent' 
                        ? '2px solid var(--matrix-green)' 
                        : '2px solid transparent';
                }, 500);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
}

class CodeHighlighter {
    constructor() {
        this.init();
    }
    
    init() {
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('pre code') || e.target.closest('.line-numbers')) {
                const line = e.target.closest('.line-numbers-rows span');
                if (line) {
                    const lineNumber = Array.from(line.parentNode.children).indexOf(line) + 1;
                    this.highlightLine(lineNumber);
                }
            }
        });
        
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('copy-btn')) {
                this.copyCode(e.target);
            }
        });
    }
    
    highlightLine(lineNumber) {
        document.querySelectorAll('.line-highlight').forEach(el => {
            el.classList.remove('line-highlight');
        });
        
        const lines = document.querySelectorAll('.line-numbers-rows span');
        if (lines[lineNumber - 1]) {
            lines[lineNumber - 1].classList.add('line-highlight');
        }
    }
    
    copyCode(button) {
        const codeElement = button.closest('.code-container').querySelector('code');
        const code = codeElement.textContent;
        
        navigator.clipboard.writeText(code).then(() => {
            const originalText = button.textContent;
            button.textContent = 'Copied!';
            button.style.background = 'var(--matrix-green)';
            button.style.color = 'var(--dark-bg)';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
                button.style.color = '';
            }, 2000);
        });
    }
}

class Animations {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupHoverEffects();
        this.setupScrollAnimations();
        this.setupGlitchEffects();
    }
    
    setupHoverEffects() {
        document.querySelectorAll('.logic-item').forEach((item, index) => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateX(10px)';
                item.style.boxShadow = '0 5px 15px rgba(0, 255, 65, 0.3)';
                
                const icon = item.querySelector('i');
                if (icon) {
                    icon.style.animation = 'pulse 0.5s ease';
                    setTimeout(() => {
                        icon.style.animation = '';
                    }, 500);
                }
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = '';
                item.style.boxShadow = '';
            });
        });
        
        document.querySelectorAll('.code-btn').forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                const number = btn.querySelector('.btn-number');
                if (number) {
                    number.style.transform = 'scale(1.2)';
                    number.style.color = 'var(--red-alert)';
                }
            });
            
            btn.addEventListener('mouseleave', () => {
                const number = btn.querySelector('.btn-number');
                if (number) {
                    number.style.transform = '';
                    number.style.color = 'var(--matrix-green)';
                }
            });
        });
    }
    
    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1
        });
        
        document.querySelectorAll('.feature, .logic-item, .note').forEach(el => {
            observer.observe(el);
        });
    }
    
    setupGlitchEffects() {
        setInterval(() => {
            if (Math.random() > 0.7) {
                const titles = document.querySelectorAll('.title, .warning-header h2');
                const randomTitle = titles[Math.floor(Math.random() * titles.length)];
                
                if (randomTitle) {
                    this.applyGlitch(randomTitle);
                }
            }
        }, 3000);
    }
    
    applyGlitch(element) {
        const originalText = element.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        let iterations = 0;
        const glitchInterval = setInterval(() => {
            let glitchedText = '';
            for (let i = 0; i < originalText.length; i++) {
                if (Math.random() > 0.8) {
                    glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
                } else {
                    glitchedText += originalText[i];
                }
            }
            
            element.textContent = glitchedText;
            element.style.color = Math.random() > 0.5 ? 'var(--red-alert)' : 'var(--cyber-blue)';
            
            iterations++;
            if (iterations > 5) {
                clearInterval(glitchInterval);
                element.textContent = originalText;
                element.style.color = '';
            }
        }, 50);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const translator = new Translator();
    const matrix = new MatrixEffect();
    const typing = new TypingEffect();
    const codeHighlighter = new CodeHighlighter();
    const animations = new Animations();
    
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: slideIn 0.5s ease forwards;
            opacity: 0;
            transform: translateY(20px);
        }
        
        @keyframes slideIn {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .line-highlight {
            background: rgba(0, 255, 65, 0.1) !important;
            position: relative;
        }
        
        .line-highlight:after {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 3px;
            background: var(--matrix-green);
        }
        
        .matrix-char {
            position: fixed;
            color: #00ff41;
            font-family: 'Share Tech Mono', monospace;
            font-size: 14px;
            z-index: -1;
            pointer-events: none;
            user-select: none;
            text-shadow: 0 0 5px #00ff41;
        }
    `;
    document.head.appendChild(style);
    
    
    console.log('%c⚠️ MALWARE ANALYSIS SITE INITIALIZED ⚠️', 
        'color: #ff003c; font-size: 16px; font-weight: bold;');
    console.log('%cLanguage:', 'color: #00ff41;', translator.currentLang);
});