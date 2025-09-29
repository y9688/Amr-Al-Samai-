// إنشاء تأثيرات التخرج (الكونفيتي)
function createConfetti() {
    const colors = ['#fdbb2d', '#b21f1f', '#1a2a6c', '#ffffff'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        document.body.appendChild(confetti);
        
        // إزالة الكونفيتي بعد انتهاء الحركة
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// إنشاء الكونفيتي بشكل دوري
setInterval(createConfetti, 3000);

// العد التنازلي حتى التخرج (غداً الساعة 8 صباحاً)
function updateCountdown() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(8, 0, 0, 0); // الساعة 8 صباحاً
    
    const timeDiff = tomorrow - now;
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// تحديث العد التنازلي كل ثانية
setInterval(updateCountdown, 1000);
updateCountdown(); // التشغيل الأولي

// إضافة رسالة تفاعلية عند النقر
document.addEventListener('click', function() {
    const messages = [
        "مبروك يا عمرو!",
        "فخر لنا جميعاً!",
        "إلى الأمام دائماً!",
        "تهانينا الحارة!",
        "نجاح باهر!"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // إنشاء عنصر للرسالة العائمة
    const floatingMsg = document.createElement('div');
    floatingMsg.textContent = randomMessage;
    floatingMsg.style.position = 'fixed';
    floatingMsg.style.left = Math.random() * 80 + 10 + '%';
    floatingMsg.style.top = Math.random() * 80 + 10 + '%';
    floatingMsg.style.color = '#fdbb2d';
    floatingMsg.style.fontSize = '1.5rem';
    floatingMsg.style.fontWeight = 'bold';
    floatingMsg.style.pointerEvents = 'none';
    floatingMsg.style.zIndex = '1000';
    floatingMsg.style.textShadow = '0 0 5px rgba(0,0,0,0.5)';
    floatingMsg.style.animation = 'floatUp 2s forwards';
    
    // إضافة أنميشن للرسالة العائمة
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-100px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(floatingMsg);
    
    // إزالة الرسالة بعد انتهاء الأنميشن
    setTimeout(() => {
        floatingMsg.remove();
    }, 2000);
});

// تحميل صورة الخريج
window.addEventListener('load', function() {
    const img = document.getElementById('graduate-img');
    // يمكنك استبدال هذا الرابط برابط الصورة الحقيقية
    img.src = 'graduate.png';
    img.alt = 'الف مبروك عمروالسامعي';
});