window.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".container");
    const centerText = document.querySelector(".center-text");

    if (!container) return;

    // ✅ تعداد متن‌ها بر اساس اندازه صفحه
    function getCount() {
        const width = window.innerWidth;
        if (width < 480) return 40;      // گوشی کوچک
        if (width < 768) return 60;      // گوشی
        if (width < 1024) return 80;     // تبلت
        return 100;                       // دسکتاپ
    }

    const items = [];
    let startTime = null;
    let frameCount = 0;
    let animationId = null;

    // ✅ تابع ساخت آیتم‌ها
    function createItems(count) {
        // پاک کردن آیتم‌های قبلی
        items.forEach(el => el.remove());
        items.length = 0;

        for (let i = 0; i < count; i++) {
            const el = document.createElement("div");
            el.className = "love";
            el.textContent = "I LOVE YOU ❤️";

            // ✅ موقعیت تصادفی با در نظر گرفتن اندازه متن
            const x = Math.random() * (window.innerWidth - 50);
            const y = Math.random() * (window.innerHeight - 50);

            el.dataset.x = x;
            el.dataset.y = y;

            el.style.transform = `translate3d(${x}px, ${y}px, 0)`;

            container.appendChild(el);
            items.push(el);
        }
    }

    // ✅ تابع رسم قلب (با اسکیل مناسب)
    function heart(t) {
        return {
            x: 16 * Math.pow(Math.sin(t), 3),
            y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
        };
    }

    function ease(t) {
        return t * t * (3 - 2 * t);
    }

    // ✅ تابع انیمیشن
    function animate(timestamp) {
        if (!startTime) startTime = timestamp;

        let progress = (timestamp - startTime) / 3500;
        progress = Math.min(progress, 1);
        progress = ease(progress);

        // ✅ مرکز دقیق صفحه
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        
        // ✅ اسکیل بر اساس کوچک‌ترین بعد صفحه
        const scale = Math.min(window.innerWidth, window.innerHeight) / 42;

        frameCount++;
        if (frameCount % 2 === 0) {
            for (let i = 0; i < items.length; i++) {
                const el = items[i];

                const t = (i / items.length) * Math.PI * 2;
                const p = heart(t);

                // ✅ موقعیت هدف روی قلب
                const targetX = cx + p.x * scale;
                const targetY = cy + p.y * scale;

                // ✅ اطمینان از اینکه از صفحه خارج نشه
                const finalX = Math.max(0, Math.min(window.innerWidth - 20, targetX));
                const finalY = Math.max(0, Math.min(window.innerHeight - 20, targetY));

                const startX = parseFloat(el.dataset.x);
                const startY = parseFloat(el.dataset.y);

                const currentX = startX + (finalX - startX) * progress;
                const currentY = startY + (finalY - startY) * progress;

                el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

                if (progress > 0.75) {
                    el.classList.add("heart");
                }
            }
        }

        if (progress < 1) {
            animationId = requestAnimationFrame(animate);
        } else {
            if (centerText) {
                centerText.classList.add("show");
            }
        }
    }

    // ✅ شروع انیمیشن
    function startAnimation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
        
        startTime = null;
        frameCount = 0;
        
        const count = getCount();
        createItems(count);
        
        setTimeout(() => {
            animationId = requestAnimationFrame(animate);
        }, 100);
    }

    // ✅ شروع اولیه
    startAnimation();
    // ✅ ریسایز صفحه (با تأخیر)
    let resizeTimeout;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // مخفی کردن متن مرکزی
            if (centerText) {
                centerText.classList.remove("show");
            }
            // شروع مجدد انیمیشن
            startAnimation();
        }, 300);
    });

    // ✅ تغییر جهت صفحه در موبایل
    window.addEventListener("orientationchange", () => {
        setTimeout(() => {
            if (centerText) {
                centerText.classList.remove("show");
            }
            startAnimation();
        }, 500);
    });

});