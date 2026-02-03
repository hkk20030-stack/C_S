// بيانات التهديدات والمناطق الجغرافية
const threatRegions = [
    { name: 'آسيا', threatCount: 342, level: 'high' },
    { name: 'أوروبا', threatCount: 218, level: 'high' },
    { name: 'أمريكا الشمالية', threatCount: 156, level: 'medium' },
    { name: 'الشرق الأوسط', threatCount: 189, level: 'high' },
    { name: 'أفريقيا', threatCount: 94, level: 'medium' },
    { name: 'أمريكا الجنوبية', threatCount: 67, level: 'low' }
];

const threatTypes = [
    {
        icon: '🦠',
        name: 'برامج الفدية',
        description: 'برامج خطيرة تشفر البيانات وتطلب فدية للإفراج عنها.',
        incidents: 342,
        impact: 'عالي جداً'
    },
    {
        icon: '🎣',
        name: 'الصيد الاحتيالي',
        description: 'رسائل احتيالية تحاول سرقة بيانات المستخدمين الشخصية.',
        incidents: 1205,
        impact: 'عالي'
    },
    {
        icon: '🔓',
        name: 'ثغرات الأمان',
        description: 'نقاط ضعف في البرامج والأنظمة يمكن استغلالها.',
        incidents: 456,
        impact: 'عالي جداً'
    },
    {
        icon: '🤖',
        name: 'البرامج الضارة',
        description: 'برامج خبيثة تهدف إلى إلحاق الضرر بالأنظمة.',
        incidents: 789,
        impact: 'عالي'
    },
    {
        icon: '🚀',
        name: 'هجمات DDoS',
        description: 'هجمات تغمر الخوادم برسائل لإيقافها عن الخدمة.',
        incidents: 234,
        impact: 'متوسط'
    },
    {
        icon: '🔐',
        name: 'سرقة البيانات',
        description: 'محاولات اختراق الأنظمة للوصول إلى البيانات الحساسة.',
        incidents: 567,
        impact: 'عالي جداً'
    }
];

const securityTips = [
    {
        title: 'استخدم كلمات مرور قوية',
        content: 'تأكد من استخدام كلمات مرور معقدة تحتوي على أحرف كبيرة وصغيرة وأرقام ورموز خاصة. تجنب استخدام معلومات شخصية يسهل تخمينها.'
    },
    {
        title: 'فعّل المصادقة الثنائية',
        content: 'استخدم المصادقة الثنائية (2FA) على جميع حساباتك المهمة. هذا يضيف طبقة حماية إضافية حتى لو تم اختراق كلمة المرور.'
    },
    {
        title: 'حدّث برامجك بانتظام',
        content: 'قم بتثبيت التحديثات الأمنية للبرامج والأنظمة فور توفرها. هذه التحديثات تسد الثغرات الأمنية المكتشفة.'
    },
    {
        title: 'احذر من رسائل البريد الاحتيالية',
        content: 'لا تنقر على الروابط أو تحمل المرفقات من رسائل بريد مريبة. تحقق من عنوان البريد الإلكتروني للمرسل قبل الرد.'
    },
    {
        title: 'استخدم شبكة VPN آمنة',
        content: 'عند الاتصال بشبكات WiFi العامة، استخدم خدمة VPN موثوقة لتشفير اتصالك وحماية بيانات الخصوصية.'
    },
    {
        title: 'احتفظ بنسخ احتياطية',
        content: 'قم بعمل نسخ احتياطية منتظمة من بيانات مهمة على وسائط تخزين خارجية أو السحابة.'
    }
];

const securityEvents = [
    {
        time: 'منذ 15 دقيقة',
        title: 'اكتشاف ثغرة حرجة في نظام Windows',
        description: 'تم اكتشاف ثغرة أمنية حرجة تؤثر على ملايين الأجهزة. Microsoft أصدرت تحديثاً طارئاً.'
    },
    {
        time: 'منذ 45 دقيقة',
        title: 'هجوم DDoS على موقع حكومي',
        description: 'تعرض موقع حكومي لهجوم DDoS ضخم أدى إلى توقفه لعدة ساعات قبل استعادة الخدمة.'
    },
    {
        time: 'منذ ساعة',
        title: 'اكتشاف برنامج فدية جديد',
        description: 'تم اكتشاف نسخة جديدة من برنامج الفدية تستهدف الشركات الكبرى بشكل خاص.'
    },
    {
        time: 'منذ ساعتين',
        title: 'تحذير من حملة صيد احتيالي',
        description: 'حملة صيد احتيالي واسعة تستهدف موظفي البنوك والمؤسسات المالية.'
    },
    {
        time: 'منذ 3 ساعات',
        title: 'تسريب بيانات ملايين المستخدمين',
        description: 'تم تسريب بيانات شخصية لأكثر من 5 ملايين مستخدم من منصة تجارة إلكترونية شهيرة.'
    }
];

const alerts = [
    {
        icon: '🔴',
        title: 'تنبيه حرج',
        message: 'تم اكتشاف محاولة اختراق على خادم قاعدة البيانات الرئيسي. يرجى اتخاذ إجراء فوري.',
        type: 'critical',
        time: 'الآن'
    },
    {
        icon: '⚠️',
        title: 'تنبيه تحذيري',
        message: 'عدد محاولات تسجيل الدخول الفاشلة قد تجاوز الحد المسموح. قد يكون هناك محاولة اختراق.',
        type: 'warning',
        time: 'منذ 10 دقائق'
    },
    {
        icon: '🔵',
        title: 'معلومة مهمة',
        message: 'تم تحديث قوائم الحماية ضد الفيروسات. نظامك الآن محمي بأحدث التعريفات.',
        type: 'info',
        time: 'منذ 30 دقيقة'
    },
    {
        icon: '⚠️',
        title: 'تنبيه تحذيري',
        message: 'تم اكتشاف اتصالات غير عادية من عنوان IP غير معروف. يرجى التحقق من الأنشطة المريبة.',
        type: 'warning',
        time: 'منذ ساعة'
    }
];

// عناصر الـ DOM
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const threatRegionsContainer = document.getElementById('threatRegions');
const threatTypesGrid = document.getElementById('threatTypesGrid');
const tipsCarousel = document.getElementById('tipsCarousel');
const eventsTimeline = document.getElementById('eventsTimeline');
const alertsContainer = document.getElementById('alertsContainer');
const prevTipBtn = document.getElementById('prevTip');
const nextTipBtn = document.getElementById('nextTip');
const updateTimeEl = document.getElementById('updateTime');

let currentTipIndex = 0;

// التحقق من تسجيل الدخول
window.addEventListener('load', function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (!currentUser.email) {
        window.location.href = '../index.html';
        return;
    }
    
    userName.textContent = `مرحباً بك، ${currentUser.name}`;
    
    // تحميل البيانات
    loadThreatRegions();
    loadThreatTypes();
    loadSecurityTips();
    loadSecurityEvents();
    loadAlerts();
    updateStatistics();
    updateTime();
    
    // تحديث الإحصائيات كل 30 ثانية
    setInterval(updateStatistics, 30000);
    setInterval(updateTime, 60000);
});

// معالج تسجيل الخروج
logoutBtn.addEventListener('click', function() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('rememberMe');
        window.location.href = '../index.html';
    }
});

// معالجات الأسهم للنصائح
prevTipBtn.addEventListener('click', function() {
    currentTipIndex = (currentTipIndex - 1 + securityTips.length) % securityTips.length;
    displayTip(currentTipIndex);
});

nextTipBtn.addEventListener('click', function() {
    currentTipIndex = (currentTipIndex + 1) % securityTips.length;
    displayTip(currentTipIndex);
});

// دالة تحميل المناطق الجغرافية
function loadThreatRegions() {
    threatRegionsContainer.innerHTML = '';
    threatRegions.forEach(region => {
        const regionCard = document.createElement('div');
        regionCard.className = `region-card ${region.level}`;
        regionCard.innerHTML = `
            <div class="region-threat-count">${region.threatCount}</div>
            <div class="region-name">${region.name}</div>
            <div class="region-threat-level">${getLevelName(region.level)}</div>
        `;
        threatRegionsContainer.appendChild(regionCard);
    });
}

// دالة تحميل أنواع التهديدات
function loadThreatTypes() {
    threatTypesGrid.innerHTML = '';
    threatTypes.forEach(threat => {
        const threatCard = document.createElement('div');
        threatCard.className = 'threat-type-card';
        threatCard.innerHTML = `
            <div class="threat-type-icon">${threat.icon}</div>
            <div class="threat-type-name">${threat.name}</div>
            <div class="threat-type-description">${threat.description}</div>
            <div class="threat-type-stats">
                <div class="threat-stat">
                    <div class="threat-stat-value">${threat.incidents}</div>
                    <div class="threat-stat-label">حادثة</div>
                </div>
                <div class="threat-stat">
                    <div class="threat-stat-value">${threat.impact}</div>
                    <div class="threat-stat-label">التأثير</div>
                </div>
            </div>
        `;
        threatTypesGrid.appendChild(threatCard);
    });
}

// دالة تحميل نصائح الأمان
function loadSecurityTips() {
    tipsCarousel.innerHTML = '';
    securityTips.forEach((tip, index) => {
        const tipItem = document.createElement('div');
        tipItem.className = `tip-item ${index === 0 ? 'active' : ''}`;
        tipItem.innerHTML = `
            <div class="tip-number">نصيحة ${index + 1} من ${securityTips.length}</div>
            <div class="tip-title">${tip.title}</div>
            <div class="tip-content">${tip.content}</div>
        `;
        tipsCarousel.appendChild(tipItem);
    });
}

// دالة عرض نصيحة محددة
function displayTip(index) {
    const tips = document.querySelectorAll('.tip-item');
    tips.forEach(tip => tip.classList.remove('active'));
    tips[index].classList.add('active');
}

// دالة تحميل الأحداث الأمنية
function loadSecurityEvents() {
    eventsTimeline.innerHTML = '';
    securityEvents.forEach(event => {
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        eventItem.innerHTML = `
            <div class="event-dot"></div>
            <div class="event-card">
                <div class="event-time">${event.time}</div>
                <div class="event-title">${event.title}</div>
                <div class="event-description">${event.description}</div>
            </div>
        `;
        eventsTimeline.appendChild(eventItem);
    });
}

// دالة تحميل التنبيهات
function loadAlerts() {
    alertsContainer.innerHTML = '';
    alerts.forEach(alert => {
        const alertItem = document.createElement('div');
        alertItem.className = `alert-item ${alert.type}`;
        alertItem.innerHTML = `
            <div class="alert-icon">${alert.icon}</div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-message">${alert.message}</div>
                <div class="alert-time">${alert.time}</div>
            </div>
        `;
        alertsContainer.appendChild(alertItem);
    });
}

// دالة تحديث الإحصائيات
function updateStatistics() {
    // محاكاة تحديث الإحصائيات بقيم عشوائية
    const threatLevel = Math.floor(Math.random() * 30) + 70;
    const activeThreats = Math.floor(Math.random() * 500) + 1000;
    const attackedSystems = Math.floor(Math.random() * 200) + 400;
    const blockedAttacks = Math.floor(Math.random() * 15) + 80;
    
    document.getElementById('threatLevel').textContent = threatLevel + '%';
    document.getElementById('activeThreats').textContent = activeThreats.toLocaleString('ar-SA');
    document.getElementById('attackedSystems').textContent = attackedSystems.toLocaleString('ar-SA');
    document.getElementById('blockedAttacks').textContent = blockedAttacks + '%';
}

// دالة تحديث الوقت
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-SA', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    updateTimeEl.textContent = timeString;
}

// دالة الحصول على اسم مستوى التهديد
function getLevelName(level) {
    const levels = {
        'high': 'تهديد عالي 🔴',
        'medium': 'تهديد متوسط 🟡',
        'low': 'تهديد منخفض 🟢'
    };
    return levels[level] || level;
}
