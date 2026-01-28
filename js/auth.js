// معالجة التبديل بين نماذج تسجيل الدخول والتسجيل
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        
        // إزالة الفئة النشطة من جميع الأزرار
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        // إضافة الفئة النشطة للزر المضغوط
        this.classList.add('active');
        
        // إخفاء جميع النماذج
        document.querySelectorAll('.form-container').forEach(form => {
            form.classList.remove('active');
        });
        
        // إظهار النموذج المختار
        if (tabName === 'login') {
            document.getElementById('loginForm').classList.add('active');
        } else if (tabName === 'register') {
            document.getElementById('registerForm').classList.add('active');
        }
    });
});

// معالجة نموذج تسجيل الدخول
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // التحقق من صحة البيانات
    if (!email || !password) {
        showAlert('يرجى ملء جميع الحقول', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    // حفظ بيانات المستخدم في localStorage
    const user = {
        email: email,
        name: email.split('@')[0],
        loginTime: new Date().toISOString()
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
    }
    
    // إظهار رسالة نجاح والانتقال للصفحة الرئيسية
    showAlert('تم تسجيل الدخول بنجاح!', 'success');
    setTimeout(() => {
        window.location.href = 'pages/articles.html';
    }, 1500);
});

// معالجة نموذج إنشاء حساب جديد
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const termsAccepted = document.getElementById('terms').checked;
    
    // التحقق من صحة البيانات
    if (!name || !email || !password || !confirmPassword) {
        showAlert('يرجى ملء جميع الحقول', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('يجب أن تكون كلمة المرور 6 أحرف على الأقل', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert('كلمات المرور غير متطابقة', 'error');
        return;
    }
    
    if (!termsAccepted) {
        showAlert('يجب قبول شروط الاستخدام', 'error');
        return;
    }
    
    // حفظ بيانات المستخدم الجديد
    const newUser = {
        name: name,
        email: email,
        password: password, // في التطبيق الحقيقي يجب تشفير كلمة المرور
        registrationDate: new Date().toISOString()
    };
    
    // حفظ في localStorage (في التطبيق الحقيقي يجب حفظه في قاعدة البيانات)
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // التحقق من عدم وجود بريد إلكتروني مكرر
    if (users.some(u => u.email === email)) {
        showAlert('هذا البريد الإلكتروني مسجل بالفعل', 'error');
        return;
    }
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // تسجيل دخول المستخدم الجديد تلقائياً
    const currentUser = {
        email: email,
        name: name,
        loginTime: new Date().toISOString()
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showAlert('تم إنشاء الحساب بنجاح! جاري الانتقال...', 'success');
    setTimeout(() => {
        window.location.href = 'pages/articles.html';
    }, 1500);
});

// دالة للتحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// دالة لعرض الرسائل
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const loginBox = document.querySelector('.login-box');
    loginBox.insertBefore(alertDiv, loginBox.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 4000);
}

// استرجاع بيانات المستخدم المحفوظة عند تحميل الصفحة
window.addEventListener('load', function() {
    const rememberMe = localStorage.getItem('rememberMe');
    if (rememberMe === 'true') {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (currentUser.email) {
            document.getElementById('loginEmail').value = currentUser.email;
            document.getElementById('rememberMe').checked = true;
        }
    }
});
