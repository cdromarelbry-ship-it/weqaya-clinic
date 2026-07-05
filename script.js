/**
 * ==========================================================================
 * WEQAYA CLINIC & CENTER - INTERACTIVE CALCULATOR ENGINE
 * Developed by: Digital Forces (القوات الرقمية)
 * Under Supervision of: Eng. Dr. Omar Makram Elbry
 * ==========================================================================
 */

// الانتظار حتى تحميل مستند الصفحة بالكامل (DOM) لضمان بيئة عمل آمنة ومستقرة
document.addEventListener('DOMContentLoaded', () => {
    // تشغيل الحسبة الأولية عند التحميل للتأكد من تصفير القيم
    calculateTotal();

    // إضافة مستمعات الأحداث لجميع عناصر الحجز تفادياً لوضع الدوال مباشرة في الـ HTML
    const serviceCheckboxes = document.querySelectorAll('.service-item');
    serviceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculateTotal);
    });

    // ميزة إضافية: تمرير سلس (Smooth Scroll) عند الضغط على أزرار الاتصال والحجز
    setupSmoothScrolling();
});

/**
 * دالة حساب التكلفة الإجمالية وتحديث واجهة المستخدم ديناميكياً
 */
function calculateTotal() {
    const checkboxes = document.querySelectorAll('.service-item');
    let total = 0;
    let count = 0;

    // المرور على كافة الخيارات المحددة وجمع قيمها
    checkboxes.forEach(box => {
        if (box.checked) {
            total += parseInt(box.value) || 0;
            count++;
        }
    });

    // تحديث السعر الإجمالي داخل واجهة المستخدم
    const totalCostEl = document.getElementById('total-cost');
    if (totalCostEl) {
        totalCostEl.innerHTML = `${total} <span class="text-lg font-bold">جـ.م</span>`;
    }

    // تحديث عدد الجلسات المختارة
    const sessionsCountEl = document.getElementById('sessions-count');
    if (sessionsCountEl) {
        sessionsCountEl.innerText = `${count} جلسات`;
    }

    // حساب الوقت التقريبي للجلسات (افتراضياً 30 دقيقة لكل جلسة) وتحديثه
    const totalTimeEl = document.getElementById('total-time');
    if (totalTimeEl) {
        totalTimeEl.innerText = `${count * 30} دقيقة تقريباً`;
    }

    // تحديث رسالة كفاءة النتائج بناءً على عدد الجلسات المختارة بأسلوب تفاعلي جذاب
    updateResultsStrengthMessage(count);
}

/**
 * دالة لتعديل رسالة تقييم كفاءة باقة العناية المحددة لتشجيع العميل
 * @param {number} count - عدد الجلسات المختارة
 */
function updateResultsStrengthMessage(count) {
    const strengthEl = document.getElementById('results-strength');
    if (!strengthEl) return;

    if (count === 0) {
        strengthEl.innerText = "ابدئي الحجز!";
        strengthEl.className = "font-bold text-gray-500 transition-all duration-300";
    } else if (count === 1) {
        strengthEl.innerText = "نضارة أولية لطيفة 🌟";
        strengthEl.className = "font-bold text-teal-600 transition-all duration-300";
    } else if (count >= 2 && count <= 3) {
        strengthEl.innerText = "برنامج عناية متكامل وممتاز! ✨";
        strengthEl.className = "font-bold text-indigo-600 transition-all duration-300";
    } else {
        strengthEl.innerText = "تغيير جذري ونضارة ملكية فائقة! 🔥👸";
        strengthEl.className = "font-bold text-rose-600 animate-pulse transition-all duration-300";
    }
}

/**
 * دالة اختيارية لإعداد التنقل السلس عبر الأزرار الداخلية
 */
function setupSmoothScrolling() {
    const scrollButtons = document.querySelectorAll('a[href^="#"]');
    scrollButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}