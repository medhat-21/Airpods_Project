document.addEventListener('DOMContentLoaded', () => {
    // تأثيرات الضغط واللمس للأزرار في الموبايل والتابلت
    const learnMoreBtn = document.querySelector('.learn-more');
    const buyNowBtn = document.querySelector('.buy-now');
    let isHovered = false;

    const toggleButtonEffects = (e) => {
        e.preventDefault();
        if (window.innerWidth <= 1024) { // الموبايل والتابلت فقط
            isHovered = !isHovered;
            if (isHovered) {
                learnMoreBtn.classList.add('hovered');
                buyNowBtn.classList.add('hovered');
            } else {
                learnMoreBtn.classList.remove('hovered');
                buyNowBtn.classList.remove('hovered');
            }
        }
    };

    // إضافة الأحداث للأزرار
    learnMoreBtn.addEventListener('click', toggleButtonEffects);
    learnMoreBtn.addEventListener('touchstart', toggleButtonEffects);
    buyNowBtn.addEventListener('click', toggleButtonEffects);
    buyNowBtn.addEventListener('touchstart', toggleButtonEffects);

    // إضافة حدث على الصفحة كلها لإرجاع التأثير
    document.addEventListener('click', (e) => {
        if (isHovered && window.innerWidth <= 1024) {
            // إذا كان التأثير مفعل، ومش ضغط على الزرين
            if (!learnMoreBtn.contains(e.target) && !buyNowBtn.contains(e.target)) {
                isHovered = false;
                learnMoreBtn.classList.remove('hovered');
                buyNowBtn.classList.remove('hovered');
            }
        }
    });

    document.addEventListener('touchstart', (e) => {
        if (isHovered && window.innerWidth <= 1024) {
            // إذا كان التأثير مفعل، ومش لمس على الزرين
            if (!learnMoreBtn.contains(e.target) && !buyNowBtn.contains(e.target)) {
                isHovered = false;
                learnMoreBtn.classList.remove('hovered');
                buyNowBtn.classList.remove('hovered');
            }
        }
    });
});