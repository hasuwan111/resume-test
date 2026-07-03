document.addEventListener("DOMContentLoaded", function() {
    // หน่วงเวลาเล็กน้อยเพื่อให้เห็น Effect ตอนโหลดหน้าเว็บ
    setTimeout(() => {
        const skillFills = document.querySelectorAll('.skill-fill');
        skillFills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width;
        });
    }, 300);
});