// بيانات المقالات
const articlesData = [
    {
        id: 1,
        title: 'الذكاء الاصطناعي والأمان السيبراني: التحديات والفرص',
        excerpt: 'استكشف كيف يغير الذكاء الاصطناعي مشهد الأمن السيبراني وكيفية استخدامه في الدفاع ضد التهديدات المتقدمة.',
        category: 'ai-security',
        author: 'د. محمد علي',
        date: '2026-01-25',
        image: '../images/avL3Bl6MA5JP.jpg'
    },
    {
        id: 2,
        title: 'برامج الفدية: التهديد الأكبر للشركات في 2026',
        excerpt: 'تحليل شامل لأحدث هجمات برامج الفدية وكيفية حماية بيانات شركتك من هذا التهديد الخطير.',
        category: 'ransomware',
        author: 'أ. فاطمة محمود',
        date: '2026-01-24',
        image: '../images/Mp0HWuD9qWVd.jpg'
    },
    {
        id: 3,
        title: 'أفضل الممارسات لحماية البيانات الشخصية',
        excerpt: 'دليل شامل لحماية معلوماتك الشخصية على الإنترنت والتعامل الآمن مع البيانات الحساسة.',
        category: 'data-protection',
        author: 'م. أحمد خالد',
        date: '2026-01-23',
        image: '../images/bU19EwfubiLq.jpg'
    },
    {
        id: 4,
        title: 'أمان الشبكات: استراتيجيات الدفاع المتقدمة',
        excerpt: 'تعرف على أحدث تقنيات وأدوات أمان الشبكات لحماية بنية تحتية تكنولوجية قوية.',
        category: 'network-security',
        author: 'د. سارة إبراهيم',
        date: '2026-01-22',
        image: '../images/GLVUa6DuPwk9.jpg'
    },
    {
        id: 5,
        title: 'الامتثال التنظيمي والقوانين الأمنية الجديدة',
        excerpt: 'شرح تفصيلي للقوانين والمعايير الدولية الجديدة المتعلقة بالأمن السيبراني والخصوصية.',
        category: 'compliance',
        author: 'أ. ليلى الحسن',
        date: '2026-01-21',
        image: '../images/waIGepodPeEo.jpg'
    },
    {
        id: 6,
        title: 'الهندسة الاجتماعية: كيف يتم خداع المستخدمين',
        excerpt: 'فهم تقنيات الهندسة الاجتماعية وكيفية التعرف عليها والدفاع ضدها بفعالية.',
        category: 'ai-security',
        author: 'م. عمر محمد',
        date: '2026-01-20',
        image: '../images/frrB2gxoqUQ7.jpg'
    },
    {
        id: 7,
        title: 'التشفير: حماية البيانات من المراقبة',
        excerpt: 'دليل عملي لفهم تقنيات التشفير المختلفة وكيفية استخدامها لحماية اتصالاتك.',
        category: 'data-protection',
        author: 'د. نور الدين',
        date: '2026-01-19',
        image: '../images/zDHeTH2vQcZk.jpg'
    },
    {
        id: 8,
        title: 'الثغرات الأمنية: كيفية اكتشافها وإصلاحها',
        excerpt: 'تعرف على أنواع الثغرات الأمنية الشائعة وأفضل الطرق لاكتشافها وإصلاحها قبل استغلالها.',
        category: 'network-security',
        author: 'أ. هناء علي',
        date: '2026-01-18',
        image: '../images/AHyPgonAPo3P.jpg'
    }
];

// عناصر الـ DOM
const articlesGrid = document.getElementById('articlesGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');

// التحقق من تسجيل الدخول
window.addEventListener('load', function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (!currentUser.email) {
        window.location.href = '../index.html';
        return;
    }
    
    // عرض اسم المستخدم
    userName.textContent = `مرحباً بك، ${currentUser.name}`;
    
    // عرض جميع المقالات في البداية
    displayArticles(articlesData);
});

// معالج تسجيل الخروج
logoutBtn.addEventListener('click', function() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('rememberMe');
        window.location.href = '../index.html';
    }
});

// معالج البحث
searchInput.addEventListener('input', function() {
    filterArticles();
});

// معالج تصفية التصنيفات
categoryFilter.addEventListener('change', function() {
    filterArticles();
});

// دالة تصفية المقالات
function filterArticles() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    
    const filtered = articlesData.filter(article => {
        const matchesSearch = article.title.toLowerCase().includes(searchTerm) ||
                            article.excerpt.toLowerCase().includes(searchTerm);
        const matchesCategory = !selectedCategory || article.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    displayArticles(filtered);
}

// دالة عرض المقالات
function displayArticles(articles) {
    articlesGrid.innerHTML = '';
    
    if (articles.length === 0) {
        articlesGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">لم يتم العثور على مقالات</div>';
        return;
    }
    
    articles.forEach(article => {
        const articleCard = createArticleCard(article);
        articlesGrid.appendChild(articleCard);
    });
}

// دالة إنشاء بطاقة المقالة
function createArticleCard(article) {
    const card = document.createElement('div');
    card.className = 'article-card';
    
    const formattedDate = formatDate(article.date);
    
    card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="article-image" onerror="this.src='../images/avL3Bl6MA5JP.jpg'">
        <div class="article-content">
            <span class="article-category">${getCategoryName(article.category)}</span>
            <h3 class="article-title">${article.title}</h3>
            <p class="article-excerpt">${article.excerpt}</p>
            <div class="article-meta">
                <div class="article-author">
                    <span>✍️</span>
                    <span>${article.author}</span>
                </div>
                <div class="article-date">${formattedDate}</div>
            </div>
        </div>
    `;
    
    // إضافة حدث النقر على البطاقة
    card.addEventListener('click', function() {
        showArticleDetail(article);
    });
    
    return card;
}

// دالة تحويل اسم التصنيف
function getCategoryName(category) {
    const categories = {
        'ransomware': 'برامج الفدية',
        'ai-security': 'الذكاء الاصطناعي والأمان',
        'data-protection': 'حماية البيانات',
        'network-security': 'أمان الشبكات',
        'compliance': 'الامتثال والتنظيم'
    };
    return categories[category] || category;
}

// دالة تنسيق التاريخ
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-SA', options);
}

// دالة عرض تفاصيل المقالة
function showArticleDetail(article) {
    alert(`
عنوان المقالة: ${article.title}

الكاتب: ${article.author}
التاريخ: ${formatDate(article.date)}
التصنيف: ${getCategoryName(article.category)}

الملخص:
${article.excerpt}

ملاحظة: هذا نموذج توضيحي. في التطبيق الكامل، ستتم إعادة التوجيه إلى صفحة المقالة الكاملة.
    `);
}

// إضافة تأثيرات الحركة عند التمرير
document.addEventListener('DOMContentLoaded', function() {
    // تأثير التمرير على الأزرار
    const buttons = document.querySelectorAll('button, a');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});
