/* 
   ==========================================================================
   JavaScript Interactivity: ملاعب كلاسيكو الحديدة - سلوك وتفاعلات الصفحة
   ========================================================================== 
*/

document.addEventListener('DOMContentLoaded', () => {

    // 1. تفعيل القائمة على الهواتف الذكية (Mobile Menu Toggle)
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // تغيير شكل الأيقونة بين القائمة والإغلاق
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // إغلاق القائمة عند النقر خارجها أو النقر على أحد الروابط
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fas fa-bars';
            }
        });

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fas fa-bars';
            });
        });
    }

    // 2. تغيير ستايل الهيدر عند التمرير لأسفل (Header Shadow & Height on Scroll)
    const header = document.querySelector('.main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // الاستدعاء الأولي عند التحميل للتأكد من الحالة الحالية

    // 3. تحديث الرابط النشط في القائمة بناءً على موضع التمرير (Active Link State on Scroll)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const activateMenuLink = () => {
        let scrollPosition = window.scrollY + 120; // إزاحة لتفعيل الرابط بشكل صحيح قبل دخول القسم بالكامل

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', activateMenuLink);

    // 4. عداد الإحصائيات المتحرك (Animated Stat Counters)
    const statValues = document.querySelectorAll('.stat-value');
    
    const startCounting = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const targetValue = parseInt(element.getAttribute('data-target'), 10);
                
                if (isNaN(targetValue)) return; // تفادي المشاكل لو لم تكن قيمة رقمية

                let startValue = 0;
                const duration = 2000; // مدة الحركة بالميلي ثانية
                const stepTime = Math.max(Math.floor(duration / targetValue), 50);
                
                const timer = setInterval(() => {
                    startValue += 1;
                    element.textContent = startValue;
                    
                    if (startValue >= targetValue) {
                        element.textContent = targetValue; // التأكيد على القيمة النهائية بالضبط
                        clearInterval(timer);
                    }
                }, stepTime);
                
                observer.unobserve(element); // فك الملاحظة لمنع العد من جديد عند كل دخول
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounting, {
        threshold: 0.5
    });

    statValues.forEach(value => {
        if (value.getAttribute('data-target')) {
            counterObserver.observe(value);
        }
    });

    // 5. فلترة معرض الصور (Gallery Filtering System)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إزالة الكلاس النشط من جميع الأزرار وإضافته للزر الحالي
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    const itemCategory = item.getAttribute('data-category');
                    if (itemCategory === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 50);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                }
            });
        });
    });

    // 6. تأثيرات حركية تفاعلية عند تمرير الفأرة على بطاقات المميزات (3D Tilt effect alternative)
    const cards = document.querySelectorAll('.feature-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // الإحداثي السيني للفأرة داخل الكارد
            const y = e.clientY - rect.top;  // الإحداثي الصادي للفأرة داخل الكارد

            // تعيين إحداثيات توهج الكارد
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.left = `${x - 75}px`;
                glow.style.top = `${y - 75}px`;
            }
        });
    });

    // 7. تحسين تجربة النقر على زر الواتساب العائم (WhatsApp floating interaction)
    const floatingWhatsapp = document.getElementById('floating-whatsapp-icon');
    
    if (floatingWhatsapp) {
        // إظهار التلميح تلقائياً بعد 5 ثوانٍ من التحميل لجذب انتباه الزوار
        setTimeout(() => {
            const tooltip = floatingWhatsapp.querySelector('.whatsapp-tooltip');
            if (tooltip) {
                tooltip.style.opacity = '1';
                tooltip.style.right = '70px';
                
                // إخفاء التلميح بعد 4 ثوانٍ إضافية لتفادي إزعاج المستخدم
                setTimeout(() => {
                    tooltip.style.opacity = '';
                    tooltip.style.right = '';
                }, 4000);
            }
        }, 5000);
    }
});
