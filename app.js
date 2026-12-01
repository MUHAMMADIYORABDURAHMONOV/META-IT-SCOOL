/* ==========================================================================
   META IT SCHOOL — Asosiy JavaScript va jQuery mantiqi (script.js)
   Til (UZ / EN / RU), Tun/Kun rejimi, 24 kurs, Qidiruv/Filtr, Modallar,
   Formular (Ro'yxatdan o'tish, Kirish, Konsultatsiya, Aloqa) va FAQ
   ========================================================================== */

   (function ($) {
    'use strict';
  
    const STORAGE_KEYS = {
      LANG: 'meta_it_school_lang',
      THEME: 'meta_it_school_theme',
      USERS: 'meta_it_school_demo_users',
      SESSION: 'meta_it_school_demo_session',
      CONSULTATIONS: 'meta_it_school_demo_consultations',
      CONTACTS: 'meta_it_school_demo_contacts'
    };
  
    /* ------------------------------------------------------------------------
       1. TARJIMALAR LUG'ATI (O'zbek tili, English, Русский)
       ------------------------------------------------------------------------ */
    const TRANSLATIONS = {
      uz: {
        'nav.home': 'Bosh sahifa',
        'nav.about': 'Biz haqimizda',
        'nav.courses': 'Kurslar',
        'nav.teachers': 'Ustozlar',
        'nav.results': 'Natijalar',
        'nav.blog': 'Blog',
        'nav.contact': 'Aloqa',
        'nav.langLabel': 'Tilni tanlang',
        'nav.login': 'Kirish',
        'nav.register': 'Ro‘yxatdan o‘tish',
  
        'hero.badge': 'META IT SCHOOL • Zamonaviy IT Akademiya',
        'hero.title': 'Kelajagingni IT bilan yarat!',
        'hero.subtitle': 'Zamonaviy kasblarni professional ustozlardan o‘rgan va kelajaging sari birinchi qadamni tashla.',
        'hero.btnCourses': 'Kurslarni ko‘rish',
        'hero.btnConsult': 'Bepul konsultatsiya olish',
        'hero.stat1': 'Amaliy IT kurslar',
        'hero.stat2': 'Real loyihalar amaliyoti',
        'hero.stat3': 'Doimiy ustoz yordami',
        'hero.cardTag': 'Amaliy muhit',
        'hero.cardTitle': 'Kod yozish, kod-revyu va portfolio',
  
        'about.kicker': 'BIZ HAQIMIZDA',
        'about.title': 'Nima uchun aynan META IT SCHOOL?',
        'about.desc': 'Biz nazariyani quruq yodlatmaymiz — har bir modul real loyihalar, zamonaviy texnologiyalar va mentorlar nazorati bilan mustahkamlanadi.',
        'about.f1Title': 'Amaliy dasturlash',
        'about.f1Text': 'Darslarning asosiy qismi kod yozish, muammolarni tahlil qilish va tayyor loyihalar yaratishga bag‘ishlanadi.',
        'about.f2Title': 'Tajribali ustozlar',
        'about.f2Text': 'Amaliy tajribaga ega dasturchilar, dizaynerlar va muhandislar har bir o‘quvchi bilan yaqindan ishlaydi.',
        'about.f3Title': 'Kuchli portfolio',
        'about.f3Text': 'Kurs yakunida GitHub va shaxsiy portfoliongizda ish beruvchilarga ko‘rsatish mumkin bo‘lgan loyihalar bo‘ladi.',
        'about.f4Title': 'Karyera ko‘magi',
        'about.f4Text': 'Rezyume tayyorlash, suhbatga tayyorgarlik va bozor talablariga mos ko‘nikmalarni rivojlantirishga yordam beramiz.',
  
        'courses.kicker': 'O‘QUV DASTURLARI',
        'courses.title': 'Barcha IT kurslar',
        'courses.desc': '24 ta yo‘nalishdan o‘zingizga mos kursni tanlang, dasturi bilan tanishing va ro‘yxatdan o‘ting.',
  
        'filter.searchLabel': 'Kurs nomi bo‘yicha qidiruv',
        'filter.searchPlaceholder': 'Masalan: Python, React, UI/UX...',
        'filter.categoryLabel': 'Kategoriya',
        'filter.catAll': 'Barcha kategoriyalar',
        'filter.catWeb': 'Web Development',
        'filter.catProg': 'Programming',
        'filter.catDesign': 'Design',
        'filter.catMobile': 'Mobile Development',
        'filter.catData': 'Security, AI & Data',
        'filter.catOther': 'Basics, Games & Git',
        'filter.levelLabel': 'Daraja',
        'filter.levelAll': 'Barcha darajalar',
        'filter.levelBeginner': 'Boshlang‘ich',
        'filter.levelIntermediate': 'O‘rta',
        'filter.levelAdvanced': 'Yuqori',
        'filter.sortLabel': 'Narx bo‘yicha saralash',
        'filter.sortDefault': 'Standart tartib',
        'filter.sortAsc': 'Arzondan qimmatga',
        'filter.sortDesc': 'Qimmatdan arzonga',
        'filter.reset': 'Tozalash',
        'filter.emptyTitle': 'Mos kurs topilmadi',
        'filter.emptyDesc': 'Qidiruv so‘zini yoki filtr parametrlarini o‘zgartirib ko‘ring.',
        'filter.countSuffix': 'ta kurs ko‘rsatilmoqda',
  
        'course.durationLabel': 'Davomiyligi',
        'course.levelLabel': 'Darajasi',
        'course.priceLabel': 'Narxi (oyiga, namuna)',
        'course.detailBtn': 'Batafsil ko‘rish',
        'course.enrollBtn': 'Kursga yozilish',
        'course.syllabusHeading': 'Kurs dasturi',
        'course.topicsHeading': 'O‘tiladigan mavzular',
        'course.teacherHeading': 'Ustoz haqida ma’lumot',
  
        'teachers.kicker': 'MENTORLAR JAMOASI',
        'teachers.title': 'Bizning ustozlar',
        'teachers.desc': 'Amaliy tajribaga ega mutaxassislar har bir darsda murakkab mavzularni sodda va tushunarli tilda o‘rgatadi.',
  
        'results.kicker': 'NAMUNAVIY KO‘RSATKICHLAR',
        'results.title': 'O‘quvchilar natijalari',
        'results.desc': 'Quyidagi ko‘rsatkichlar namuna tariqasida keltirilgan bo‘lib, o‘quv jarayoni va loyiha yo‘nalishlarini aks ettiradi.',
        'results.sampleNote': 'Diqqat: Ushbu bo‘limdagi raqamlar namuna sifatida berilgan va haqiqiy rasmiy statistika hisoblanmaydi.',
        'results.graduated': 'Bitiruvchilar soni (namuna)',
        'results.studying': 'O‘qitilayotgan o‘quvchilar (namuna)',
        'results.coursesCount': 'Kurslar soni',
        'results.employed': 'Ishga joylashgan bitiruvchilar (namuna)',
        'results.projectsTitle': 'O‘quvchilar loyihalari (namuna)',
  
        'reviews.kicker': 'FIKRLAR VA TAASSUROTLAR',
        'reviews.title': 'O‘quvchilar fikrlari',
        'reviews.desc': 'Kurslarimizda tahsil olgan o‘quvchilarning o‘quv jarayoni va amaliy mashg‘ulotlar haqidagi fikrlari.',
  
        'blog.kicker': 'MAQOLALAR VA YANGILIKLAR',
        'blog.title': 'Blog va yangiliklar',
        'blog.desc': 'Dasturlashni boshlash, texnologiyalar farqi, sun’iy intellekt va IT karyerasi haqida foydali maqolalar.',
        'blog.readMore': 'Batafsil o‘qish',
  
        'faq.kicker': 'SAVOL-JAVOB',
        'faq.title': 'Ko‘p beriladigan savollar',
        'faq.desc': 'O‘qish tartibi, boshlang‘ich bilimlar, konsultatsiya va sertifikatlar bo‘yicha asosiy javoblar.',
  
        'contact.kicker': 'BOG‘LANISH',
        'contact.title': 'Biz bilan aloqa',
        'contact.desc': 'Savollaringiz bormi? Bizga xabar yuboring yoki aloqa ma’lumotlari orqali bog‘laning.',
        'contact.infoTitle': 'Aloqa ma’lumotlari',
        'contact.phoneLabel': 'Telefon raqam',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Manzil',
        'contact.addressPlaceholder': 'Manzil ko‘rsatilmagan (Google Maps joylashtirish uchun tayyor blok)',
        'contact.mapTitle': 'Google Maps joylashtirish maydoni',
        'contact.mapDesc': 'Aniq manzil tasdiqlangach, shu blok ichiga Google Maps embed xaritasi joylashtiriladi.',
        'contact.socialsLabel': 'Ijtimoiy tarmoqlar',
        'contact.formTitle': 'Xabar yuborish',
        'contact.nameLabel': 'Ism',
        'contact.emailFieldLabel': 'Email',
        'contact.messageLabel': 'Xabar',
        'contact.sendBtn': 'Yuborish',
        'contact.success': 'Xabaringiz (demo) qabul qilindi! Tez orada aloqaga chiqamiz.',
  
        'footer.about': 'Zamonaviy kasblarni amaliyot orqali o‘rgatuvchi IT o‘quv markazi. Kod yozing, loyihalar yarating va kelajagingizni quring.',
        'footer.sections': 'Sayt bo‘limlari',
        'footer.popularCourses': 'Mashhur kurslar',
        'footer.contactInfo': 'Aloqa ma’lumotlari',
        'footer.copyright': '© 2026 META IT SCHOOL. Barcha huquqlar himoyalangan.',
        'footer.demoNote': 'Demo rejim: ma’lumotlar brauzer localStorage xotirasida saqlanadi.',
  
        'modal.close': 'Yopish',
  
        'reg.title': 'Ro‘yxatdan o‘tish',
        'reg.firstName': 'Ism',
        'reg.lastName': 'Familiya',
        'reg.phone': 'Telefon raqam',
        'reg.email': 'Email',
        'reg.password': 'Parol',
        'reg.passwordConfirm': 'Parolni takrorlash',
        'reg.course': 'Kurs tanlash',
        'reg.haveAccount': 'Akkauntingiz bormi? Kirish',
        'reg.submitBtn': 'Ro‘yxatdan o‘tish',
        'reg.success': 'Demo ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi! Ma’lumotlar localStorage da saqlandi.',
  
        'login.title': 'Kirish',
        'login.identifier': 'Email yoki telefon',
        'login.password': 'Parol',
        'login.submitBtn': 'Kirish',
        'login.goRegister': 'Hisobingiz yo‘qmi? Ro‘yxatdan o‘tish',
        'login.success': 'Demo tizimga kirdingiz! Xush kelibsiz,',
        'login.notFound': 'Bundey foydalanuvchi topilmadi. Avval ro‘yxatdan o‘ting yoki parolni tekshiring.',
  
        'consult.title': 'Bepul konsultatsiya',
        'consult.name': 'Ism',
        'consult.phone': 'Telefon raqam',
        'consult.course': 'Qiziqayotgan kursi',
        'consult.time': 'O‘zi uchun qulay vaqt',
        'consult.submitBtn': 'Yuborish',
        'consult.success': 'Bepul konsultatsiya so‘rovingiz (demo) qabul qilindi! Tanlangan vaqtda bog‘lanamiz.',
  
        'validation.nameRequired': 'Iltimos, ismingizni kiriting.',
        'validation.firstNameRequired': 'Ismni kiriting.',
        'validation.lastNameRequired': 'Familiyani kiriting.',
        'validation.phoneInvalid': 'Telefon raqamni to‘g‘ri kiriting (kamida 9 ta raqam).',
        'validation.emailInvalid': 'To‘g‘ri email manzil kiriting.',
        'validation.passwordMin': 'Parol kamida 6 belgidan iborat bo‘lsin.',
        'validation.passwordMismatch': 'Parollar bir xil bo‘lishi kerak.',
        'validation.courseRequired': 'Kursni tanlang.',
        'validation.identifierRequired': 'Email yoki telefon raqamni kiriting.',
        'validation.passwordRequired': 'Parolni kiriting.',
        'validation.timeRequired': 'O‘zingiz uchun qulay vaqtni kiriting.',
        'validation.messageRequired': 'Xabar matnini kiriting.'
      },
  
      en: {
        'nav.home': 'Home',
        'nav.about': 'About Us',
        'nav.courses': 'Courses',
        'nav.teachers': 'Teachers',
        'nav.results': 'Results',
        'nav.blog': 'Blog',
        'nav.contact': 'Contact',
        'nav.langLabel': 'Select language',
        'nav.login': 'Login',
        'nav.register': 'Sign Up',
  
        'hero.badge': 'META IT SCHOOL • Modern IT Academy',
        'hero.title': 'Build Your Future with IT!',
        'hero.subtitle': 'Learn modern tech professions from experienced mentors and take your first step toward your future.',
        'hero.btnCourses': 'Explore Courses',
        'hero.btnConsult': 'Get Free Consultation',
        'hero.stat1': 'Hands-on IT courses',
        'hero.stat2': 'Real project practice',
        'hero.stat3': 'Ongoing mentor support',
        'hero.cardTag': 'Practical environment',
        'hero.cardTitle': 'Coding, code reviews & portfolio',
  
        'about.kicker': 'ABOUT US',
        'about.title': 'Why choose META IT SCHOOL?',
        'about.desc': 'We avoid dry memorization — every module is reinforced with real projects, modern tools, and mentor guidance.',
        'about.f1Title': 'Practical Coding',
        'about.f1Text': 'Most class time goes to writing real code, solving problems, and building complete applications.',
        'about.f2Title': 'Experienced Mentors',
        'about.f2Text': 'Practicing developers, designers, and engineers work closely with students on every stage.',
        'about.f3Title': 'Strong Portfolio',
        'about.f3Text': 'Graduate with GitHub repositories and portfolio projects you can showcase to employers.',
        'about.f4Title': 'Career Support',
        'about.f4Text': 'We help you prepare your CV, practice technical interviews, and build job-ready skills.',
  
        'courses.kicker': 'CURRICULUM',
        'courses.title': 'All IT Courses',
        'courses.desc': 'Choose a course across 24 tracks, inspect the syllabus, and enroll.',
  
        'filter.searchLabel': 'Search by course name',
        'filter.searchPlaceholder': 'e.g., Python, React, UI/UX...',
        'filter.categoryLabel': 'Category',
        'filter.catAll': 'All categories',
        'filter.catWeb': 'Web Development',
        'filter.catProg': 'Programming',
        'filter.catDesign': 'Design',
        'filter.catMobile': 'Mobile Development',
        'filter.catData': 'Security, AI & Data',
        'filter.catOther': 'Basics, Games & Git',
        'filter.levelLabel': 'Level',
        'filter.levelAll': 'All levels',
        'filter.levelBeginner': 'Beginner',
        'filter.levelIntermediate': 'Intermediate',
        'filter.levelAdvanced': 'Advanced',
        'filter.sortLabel': 'Sort by price',
        'filter.sortDefault': 'Default order',
        'filter.sortAsc': 'Price: Low to High',
        'filter.sortDesc': 'Price: High to Low',
        'filter.reset': 'Reset',
        'filter.emptyTitle': 'No matching courses found',
        'filter.emptyDesc': 'Try changing your search keyword or filter criteria.',
        'filter.countSuffix': 'courses shown',
  
        'course.durationLabel': 'Duration',
        'course.levelLabel': 'Level',
        'course.priceLabel': 'Price (monthly, sample)',
        'course.detailBtn': 'View Details',
        'course.enrollBtn': 'Enroll Now',
        'course.syllabusHeading': 'Course Syllabus',
        'course.topicsHeading': 'Key Topics Covered',
        'course.teacherHeading': 'Instructor Info',
  
        'teachers.kicker': 'MENTOR TEAM',
        'teachers.title': 'Our Teachers',
        'teachers.desc': 'Industry practitioners explain complex topics clearly and guide students through hands-on tasks.',
  
        'results.kicker': 'SAMPLE METRICS',
        'results.title': 'Student Results',
        'results.desc': 'The figures below are provided as sample illustrations of learning outcomes and project tracks.',
        'results.sampleNote': 'Note: Numbers in this section are sample placeholders, not official verified statistics.',
        'results.graduated': 'Graduates (sample)',
        'results.studying': 'Active students (sample)',
        'results.coursesCount': 'Total courses',
        'results.employed': 'Employed graduates (sample)',
        'results.projectsTitle': 'Student Projects (sample)',
  
        'reviews.kicker': 'TESTIMONIALS',
        'reviews.title': 'Student Reviews',
        'reviews.desc': 'Feedback from students about classes, mentorship, and practical assignments.',
  
        'blog.kicker': 'ARTICLES & NEWS',
        'blog.title': 'Blog & News',
        'blog.desc': 'Helpful articles on starting to code, technology differences, AI, and IT careers.',
        'blog.readMore': 'Read More',
  
        'faq.kicker': 'FAQ',
        'faq.title': 'Frequently Asked Questions',
        'faq.desc': 'Answers to common questions about schedule, prerequisites, consultations, and certificates.',
  
        'contact.kicker': 'GET IN TOUCH',
        'contact.title': 'Contact Us',
        'contact.desc': 'Have questions? Send us a message or reach out using the contact details below.',
        'contact.infoTitle': 'Contact Information',
        'contact.phoneLabel': 'Phone',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Address',
        'contact.addressPlaceholder': 'Address not specified (ready container for Google Maps embed)',
        'contact.mapTitle': 'Google Maps Embed Container',
        'contact.mapDesc': 'Once a verified address is provided, a Google Maps iframe can be placed inside this block.',
        'contact.socialsLabel': 'Social Media',
        'contact.formTitle': 'Send a Message',
        'contact.nameLabel': 'Name',
        'contact.emailFieldLabel': 'Email',
        'contact.messageLabel': 'Message',
        'contact.sendBtn': 'Send',
        'contact.success': 'Your message (demo) has been recorded! We will get back to you soon.',
  
        'footer.about': 'An IT learning center teaching modern tech skills through practice. Write code, build projects, and shape your future.',
        'footer.sections': 'Sections',
        'footer.popularCourses': 'Popular Courses',
        'footer.contactInfo': 'Contact Details',
        'footer.copyright': '© 2026 META IT SCHOOL. All rights reserved.',
        'footer.demoNote': 'Demo mode: form submissions and preferences are stored in browser localStorage.',
  
        'modal.close': 'Close',
  
        'reg.title': 'Sign Up',
        'reg.firstName': 'First Name',
        'reg.lastName': 'Last Name',
        'reg.phone': 'Phone Number',
        'reg.email': 'Email',
        'reg.password': 'Password',
        'reg.passwordConfirm': 'Confirm Password',
        'reg.course': 'Select Course',
        'reg.haveAccount': 'Already have an account? Login',
        'reg.submitBtn': 'Sign Up',
        'reg.success': 'Demo registration completed! Data saved in localStorage.',
  
        'login.title': 'Login',
        'login.identifier': 'Email or Phone',
        'login.password': 'Password',
        'login.submitBtn': 'Login',
        'login.goRegister': 'Need an account? Sign Up',
        'login.success': 'Demo login successful! Welcome,',
        'login.notFound': 'No matching demo user found. Please sign up first or check your password.',
  
        'consult.title': 'Free Consultation',
        'consult.name': 'Name',
        'consult.phone': 'Phone Number',
        'consult.course': 'Course of Interest',
        'consult.time': 'Preferred Time',
        'consult.submitBtn': 'Submit',
        'consult.success': 'Your free consultation request (demo) has been saved! We will contact you at your preferred time.',
  
        'validation.nameRequired': 'Please enter your name.',
        'validation.firstNameRequired': 'Please enter your first name.',
        'validation.lastNameRequired': 'Please enter your last name.',
        'validation.phoneInvalid': 'Please enter a valid phone number (at least 9 digits).',
        'validation.emailInvalid': 'Please enter a valid email address.',
        'validation.passwordMin': 'Password must be at least 6 characters long.',
        'validation.passwordMismatch': 'Passwords must match.',
        'validation.courseRequired': 'Please select a course.',
        'validation.identifierRequired': 'Please enter your email or phone number.',
        'validation.passwordRequired': 'Please enter your password.',
        'validation.timeRequired': 'Please enter your preferred time.',
        'validation.messageRequired': 'Please enter your message.'
      },
  
      ru: {
        'nav.home': 'Главная',
        'nav.about': 'О нас',
        'nav.courses': 'Курсы',
        'nav.teachers': 'Преподаватели',
        'nav.results': 'Результаты',
        'nav.blog': 'Блог',
        'nav.contact': 'Контакты',
        'nav.langLabel': 'Выберите язык',
        'nav.login': 'Войти',
        'nav.register': 'Регистрация',
  
        'hero.badge': 'META IT SCHOOL • Современная IT-академия',
        'hero.title': 'Создай своё будущее вместе с IT!',
        'hero.subtitle': 'Осваивай востребованные профессии под руководством опытных наставников и сделай первый шаг к будущему.',
        'hero.btnCourses': 'Смотреть курсы',
        'hero.btnConsult': 'Бесплатная консультация',
        'hero.stat1': 'Практических IT-курсов',
        'hero.stat2': 'Практика на реальных проектах',
        'hero.stat3': 'Постоянная поддержка наставников',
        'hero.cardTag': 'Практическая среда',
        'hero.cardTitle': 'Написание кода, код-ревью и портфолио',
  
        'about.kicker': 'О НАС',
        'about.title': 'Почему выбирают META IT SCHOOL?',
        'about.desc': 'Мы не ограничиваемся сухой теорией — каждый модуль закрепляется реальными проектами, актуальными инструментами и поддержкой менторов.',
        'about.f1Title': 'Практическое программирование',
        'about.f1Text': 'Большая часть занятий посвящена написанию кода, разбору задач и созданию готовых проектов.',
        'about.f2Title': 'Опытные преподаватели',
        'about.f2Text': 'Действующие разработчики, дизайнеры и инженеры внимательно сопровождают каждого студента.',
        'about.f3Title': 'Сильное портфолио',
        'about.f3Text': 'После обучения у вас будут проекты на GitHub и в портфолио для демонстрации работодателям.',
        'about.f4Title': 'Карьерная поддержка',
        'about.f4Text': 'Помогаем оформить резюме, подготовиться к собеседованиям и развить востребованные навыки.',
  
        'courses.kicker': 'УЧЕБНЫЕ ПРОГРАММЫ',
        'courses.title': 'Все IT-курсы',
        'courses.desc': 'Выберите направление из 24 курсов, изучите программу и запишитесь на обучение.',
  
        'filter.searchLabel': 'Поиск по названию курса',
        'filter.searchPlaceholder': 'Например: Python, React, UI/UX...',
        'filter.categoryLabel': 'Категория',
        'filter.catAll': 'Все категории',
        'filter.catWeb': 'Web Development',
        'filter.catProg': 'Programming',
        'filter.catDesign': 'Design',
        'filter.catMobile': 'Mobile Development',
        'filter.catData': 'Security, AI & Data',
        'filter.catOther': 'Basics, Games & Git',
        'filter.levelLabel': 'Уровень',
        'filter.levelAll': 'Все уровни',
        'filter.levelBeginner': 'Начальный',
        'filter.levelIntermediate': 'Средний',
        'filter.levelAdvanced': 'Продвинутый',
        'filter.sortLabel': 'Сортировка по цене',
        'filter.sortDefault': 'По умолчанию',
        'filter.sortAsc': 'Сначала дешевле',
        'filter.sortDesc': 'Сначала дороже',
        'filter.reset': 'Сбросить',
        'filter.emptyTitle': 'Подходящие курсы не найдены',
        'filter.emptyDesc': 'Попробуйте изменить поисковый запрос или параметры фильтра.',
        'filter.countSuffix': 'курсов показано',
  
        'course.durationLabel': 'Длительность',
        'course.levelLabel': 'Уровень',
        'course.priceLabel': 'Стоимость (в мес., пример)',
        'course.detailBtn': 'Подробнее',
        'course.enrollBtn': 'Записаться на курс',
        'course.syllabusHeading': 'Программа курса',
        'course.topicsHeading': 'Изучаемые темы',
        'course.teacherHeading': 'О преподавателе',
  
        'teachers.kicker': 'КОМАНДА НАСТАВНИКОВ',
        'teachers.title': 'Наши преподаватели',
        'teachers.desc': 'Практикующие специалисты объясняют сложные темы простым языком и помогают на практике.',
  
        'results.kicker': 'ПРИМЕРЫ ПОКАЗАТЕЛЕЙ',
        'results.title': 'Результаты студентов',
        'results.desc': 'Приведённые ниже данные являются примерными иллюстрациями учебного процесса и проектов.',
        'results.sampleNote': 'Внимание: Цифры в этом разделе указаны в качестве примера и не являются официальной статистикой.',
        'results.graduated': 'Выпускников (пример)',
        'results.studying': 'Обучающихся студентов (пример)',
        'results.coursesCount': 'Количество курсов',
        'results.employed': 'Трудоустроенных выпускников (пример)',
        'results.projectsTitle': 'Проекты студентов (пример)',
  
        'reviews.kicker': 'ОТЗЫВЫ СТУДЕНТОВ',
        'reviews.title': 'Отзывы учеников',
        'reviews.desc': 'Впечатления студентов о занятиях, наставниках и практических заданиях.',
  
        'blog.kicker': 'СТАТЬИ И НОВОСТИ',
        'blog.title': 'Блог и новости',
        'blog.desc': 'Полезные материалы о старте в IT, разнице технологий, искусственном интеллекте и карьере.',
        'blog.readMore': 'Читать подробнее',
  
        'faq.kicker': 'ВОПРОСЫ И ОТВЕТЫ',
        'faq.title': 'Частые вопросы',
        'faq.desc': 'Ответы на популярные вопросы о расписании, базовых знаниях, консультациях и сертификатах.',
  
        'contact.kicker': 'СВЯЗЬ С НАМИ',
        'contact.title': 'Контакты',
        'contact.desc': 'Есть вопросы? Отправьте сообщение или свяжитесь с нами по указанным контактам.',
        'contact.infoTitle': 'Контактная информация',
        'contact.phoneLabel': 'Телефон',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Адрес',
        'contact.addressPlaceholder': 'Адрес не указан (блок подготовлен для вставки Google Maps)',
        'contact.mapTitle': 'Область для карты Google Maps',
        'contact.mapDesc': 'После уточнения точного адреса сюда можно добавить iframe карты Google Maps.',
        'contact.socialsLabel': 'Социальные сети',
        'contact.formTitle': 'Отправить сообщение',
        'contact.nameLabel': 'Имя',
        'contact.emailFieldLabel': 'Email',
        'contact.messageLabel': 'Сообщение',
        'contact.sendBtn': 'Отправить',
        'contact.success': 'Ваше сообщение (демо) отправлено! Мы скоро свяжемся с вами.',
  
        'footer.about': 'IT-школа практического обучения современным профессиям. Пишите код, создавайте проекты и стройте будущее.',
        'footer.sections': 'Разделы сайта',
        'footer.popularCourses': 'Популярные курсы',
        'footer.contactInfo': 'Контакты',
        'footer.copyright': '© 2026 META IT SCHOOL. Все права защищены.',
        'footer.demoNote': 'Демо-режим: данные форм и настройки сохраняются в localStorage браузера.',
  
        'modal.close': 'Закрыть',
  
        'reg.title': 'Регистрация',
        'reg.firstName': 'Имя',
        'reg.lastName': 'Фамилия',
        'reg.phone': 'Номер телефона',
        'reg.email': 'Email',
        'reg.password': 'Пароль',
        'reg.passwordConfirm': 'Повторите пароль',
        'reg.course': 'Выбор курса',
        'reg.haveAccount': 'Уже есть аккаунт? Войти',
        'reg.submitBtn': 'Зарегистрироваться',
        'reg.success': 'Демо-регистрация выполнена! Данные сохранены в localStorage.',
  
        'login.title': 'Вход',
        'login.identifier': 'Email или телефон',
        'login.password': 'Пароль',
        'login.submitBtn': 'Войти',
        'login.goRegister': 'Нет аккаунта? Регистрация',
        'login.success': 'Демо-вход выполнен! Добро пожаловать,',
        'login.notFound': 'Пользователь не найден. Сначала зарегистрируйтесь или проверьте пароль.',
  
        'consult.title': 'Бесплатная консультация',
        'consult.name': 'Имя',
        'consult.phone': 'Номер телефона',
        'consult.course': 'Интересующий курс',
        'consult.time': 'Удобное время',
        'consult.submitBtn': 'Отправить',
        'consult.success': 'Заявка на бесплатную консультацию (демо) сохранена! Свяжемся в удобное время.',
  
        'validation.nameRequired': 'Пожалуйста, введите ваше имя.',
        'validation.firstNameRequired': 'Введите имя.',
        'validation.lastNameRequired': 'Введите фамилию.',
        'validation.phoneInvalid': 'Введите корректный номер телефона (минимум 9 цифр).',
        'validation.emailInvalid': 'Введите корректный email адрес.',
        'validation.passwordMin': 'Пароль должен содержать не менее 6 символов.',
        'validation.passwordMismatch': 'Пароли должны совпадать.',
        'validation.courseRequired': 'Выберите курс.',
        'validation.identifierRequired': 'Введите email или номер телефона.',
        'validation.passwordRequired': 'Введите пароль.',
        'validation.timeRequired': 'Укажите удобное время.',
        'validation.messageRequired': 'Введите текст сообщения.'
      }
    };
  
    /* ------------------------------------------------------------------------
       2. USTOZLAR MA'LUMOTLARI (8 ta alohida ustoz)
       ------------------------------------------------------------------------ */
    const TEACHERS_DATA = [
      {
        id: 't1',
        name: 'Javohir Karimov',
        specialty: { uz: 'Frontend & React Mentor', en: 'Frontend & React Mentor', ru: 'Наставник по Frontend и React' },
        experience: { uz: '6 yillik tajriba', en: '6 years of experience', ru: 'Опыт работы 6 лет' },
        bio: {
          uz: 'Zamonaviy veb-interfeyslar, React arxitekturasi va performans optimallashtirish bo‘yicha amaliy darslar o‘tadi.',
          en: 'Teaches modern web interfaces, React architecture, and frontend performance optimization.',
          ru: 'Ведёт практику по современным веб-интерфейсам, архитектуре React и оптимизации.'
        },
        image: 'images/teacher-1.jpg',
        fallback: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't2',
        name: 'Madina Rustamova',
        specialty: { uz: 'UI/UX & Graphic Design Mentor', en: 'UI/UX & Graphic Design Mentor', ru: 'Наставник по UI/UX и графическому дизайну' },
        experience: { uz: '5 yillik tajriba', en: '5 years of experience', ru: 'Опыт работы 5 лет' },
        bio: {
          uz: 'Foydalanuvchi tadqiqotlari, dizayn tizimlari, Figma prototiplash va vizual brending yo‘nalishida mentorlik qiladi.',
          en: 'Mentors students in UX research, design systems, Figma prototyping, and visual branding.',
          ru: 'Обучает UX-исследованиям, дизайн-системам, прототипированию в Figma и айдентике.'
        },
        image: 'images/teacher-2.jpg',
        fallback: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't3',
        name: 'Sardorbek Alimov',
        specialty: { uz: 'Python & Backend Architect', en: 'Python & Backend Architect', ru: 'Архитектор Python и Backend' },
        experience: { uz: '7 yillik tajriba', en: '7 years of experience', ru: 'Опыт работы 7 лет' },
        bio: {
          uz: 'REST API, ma’lumotlar bazalari, xavfsizlik va server logikasini loyihalash bo‘yicha amaliy tajribaga ega.',
          en: 'Experienced in designing REST APIs, databases, backend security, and scalable server logic.',
          ru: 'Имеет опыт проектирования REST API, баз данных, безопасности и серверной логики.'
        },
        image: 'images/teacher-3.jpg',
        fallback: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't4',
        name: 'Aziza Tursunova',
        specialty: { uz: 'Data Science & AI Engineer', en: 'Data Science & AI Engineer', ru: 'Специалист по Data Science и ИИ' },
        experience: { uz: '5.5 yillik tajriba', en: '5.5 years of experience', ru: 'Опыт работы 5.5 лет' },
        bio: {
          uz: 'Ma’lumotlarni tahlil qilish, mashinali o‘rganish algoritmlari va amaliy AI modellarini tushuntiradi.',
          en: 'Guides students through data analysis, machine learning workflows, and applied AI models.',
          ru: 'Объясняет анализ данных, алгоритмы машинного обучения и прикладные модели ИИ.'
        },
        image: 'images/teacher-4.jpg',
        fallback: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't5',
        name: 'Boburmirzo Qodirov',
        specialty: { uz: 'Mobile & Flutter Developer', en: 'Mobile & Flutter Developer', ru: 'Разработчик Mobile и Flutter' },
        experience: { uz: '6 yillik tajriba', en: '6 years of experience', ru: 'Опыт работы 6 лет' },
        bio: {
          uz: 'Kross-platforma mobil ilovalar, Android arxitekturasi va mobil interfeyslarni yaratishga o‘rgatadi.',
          en: 'Teaches cross-platform mobile apps, Android architecture, and responsive mobile UI.',
          ru: 'Обучает кроссплатформенной разработке, архитектуре Android и мобильным интерфейсам.'
        },
        image: 'images/teacher-5.jpg',
        fallback: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't6',
        name: 'Dilnoza Saidova',
        specialty: { uz: 'Cyber Security Specialist', en: 'Cyber Security Specialist', ru: 'Специалист по кибербезопасности' },
        experience: { uz: '6.5 yillik tajriba', en: '6.5 years of experience', ru: 'Опыт работы 6.5 лет' },
        bio: {
          uz: 'Tarmoq xavfsizligi, zaifliklarni aniqlash asoslari va raqamli himoya qoidalarini amaliy misollar bilan o‘rgatadi.',
          en: 'Teaches network defense, vulnerability fundamentals, and digital security practices through labs.',
          ru: 'Обучает защите сетей, основам анализа уязвимостей и цифровой безопасности на практике.'
        },
        image: 'images/teacher-6.jpg',
        fallback: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't7',
        name: 'Temur Xasanov',
        specialty: { uz: 'C++, C# & Game Dev Mentor', en: 'C++, C# & Game Dev Mentor', ru: 'Наставник по C++, C# и GameDev' },
        experience: { uz: '7 yillik tajriba', en: '7 years of experience', ru: 'Опыт работы 7 лет' },
        bio: {
          uz: 'Algoritmlar, obyektga yo‘naltirilgan dasturlash, C#/C++ va 2D/3D o‘yin mexanikalarini o‘rgatadi.',
          en: 'Focuses on algorithms, OOP principles, C#/C++, and interactive 2D/3D game mechanics.',
          ru: 'Обучает алгоритмам, ООП, C#/C++ и разработке игровых механик.'
        },
        image: 'images/teacher-7.jpg',
        fallback: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 't8',
        name: 'Shahlo Nazarova',
        specialty: { uz: 'Computer Literacy, Scratch & Git Mentor', en: 'Computer Literacy, Scratch & Git Mentor', ru: 'Наставник по компьютерной грамотности, Scratch и Git' },
        experience: { uz: '4.5 yillik tajriba', en: '4.5 years of experience', ru: 'Опыт работы 4.5 лет' },
        bio: {
          uz: 'Boshlang‘ich kompyuter savodxonligi, vizual blokli dasturlash va Git/GitHub jamoaviy ish oqimlarini o‘rgatadi.',
          en: 'Helps beginners build computer literacy, visual block coding skills, and Git/GitHub workflows.',
          ru: 'Помогает освоить компьютерную грамотность, визуальное программирование и работу с Git/GitHub.'
        },
        image: 'images/teacher-8.jpg',
        fallback: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?auto=format&fit=crop&w=800&q=80'
      }
    ];
  
    /* ------------------------------------------------------------------------
       3. KURSLAR MA'LUMOTLARI (24 ta alohida kurs, har birida o'ziga mos rasm)
       ------------------------------------------------------------------------ */
    const COURSES_DATA = [
      {
        id: 'frontend-development',
        title: 'Frontend Development',
        category: 'web',
        level: 'beginner',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1200000,
        teacherId: 't1',
        image: 'images/course-frontend.jpg',
        fallback: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'HTML5, CSS3, Bootstrap 5, JavaScript va zamonaviy veb-sahifalar yaratish.',
          en: 'Build responsive modern websites using HTML5, CSS3, Bootstrap 5, and JavaScript.',
          ru: 'Создание современных адаптивных сайтов на HTML5, CSS3, Bootstrap 5 и JavaScript.'
        },
        syllabus: {
          uz: ['Semantik HTML5 va sahifa tuzilmasi', 'CSS3 Flexbox, Grid va animatsiyalar', 'Bootstrap 5 va responsiv maketlar', 'DOM manipulyatsiyasi va yakuniy veb-loyiha'],
          en: ['Semantic HTML5 & document structure', 'CSS3 Flexbox, Grid & animations', 'Bootstrap 5 & responsive layouts', 'DOM manipulation & capstone web project'],
          ru: ['Семантический HTML5 и структура страниц', 'CSS3 Flexbox, Grid и анимации', 'Bootstrap 5 и адаптивная вёрстка', 'Работа с DOM и итоговый веб-проект']
        },
        topics: {
          uz: ['Flexbox & Grid', 'Media Queries', 'ES6+ asoslari', 'Git va hosting'],
          en: ['Flexbox & Grid', 'Media Queries', 'ES6+ fundamentals', 'Git & deployment'],
          ru: ['Flexbox и Grid', 'Media Queries', 'Основы ES6+', 'Git и публикация']
        }
      },
      {
        id: 'backend-development',
        title: 'Backend Development',
        category: 'web',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1350000,
        teacherId: 't3',
        image: 'images/course-backend.jpg',
        fallback: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Server logikasi, REST API, autentifikatsiya va relyatsion ma’lumotlar bazalari.',
          en: 'Server architecture, REST APIs, authentication, and relational databases.',
          ru: 'Серверная логика, REST API, аутентификация и базы данных.'
        },
        syllabus: {
          uz: ['HTTP protokoli va API arxitekturasi', 'SQL va ma’lumotlar bazalarini loyihalash', 'Autentifikatsiya va avtorizatsiya', 'API hujjatlashtirish va serverga joylash'],
          en: ['HTTP protocol & API design', 'SQL & database modeling', 'Authentication & authorization', 'API documentation & deployment'],
          ru: ['Протокол HTTP и архитектура API', 'SQL и проектирование БД', 'Аутентификация и права доступа', 'Документация и деплой']
        },
        topics: {
          uz: ['RESTful API', 'SQL so‘rovlar', 'JWT / Sessiyalar', 'Xavfsizlik asoslari'],
          en: ['RESTful APIs', 'SQL queries', 'JWT / Sessions', 'Security basics'],
          ru: ['RESTful API', 'SQL-запросы', 'JWT и сессии', 'Основы безопасности']
        }
      },
      {
        id: 'full-stack-development',
        title: 'Full Stack Development',
        category: 'web',
        level: 'advanced',
        duration: { uz: '9 oy', en: '9 months', ru: '9 месяцев' },
        price: 1650000,
        teacherId: 't1',
        image: 'images/course-fullstack.jpg',
        fallback: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Frontend interfeys va Backend servislarni birlashtirib to‘liq veb-ilovalar yaratish.',
          en: 'Combine frontend interfaces and backend services to build complete web applications.',
          ru: 'Объединение клиентской и серверной частей для создания полноценных веб-приложений.'
        },
        syllabus: {
          uz: ['Frontend komponentli arxitektura', 'Backend API va ma’lumotlar oqimi', 'Frontend va Backend integratsiyasi', 'To‘liq yakuniy Full Stack loyiha'],
          en: ['Component-driven frontend', 'Backend APIs & data flow', 'Client-server integration', 'End-to-end Full Stack capstone'],
          ru: ['Компонентный фронтенд', 'Серверное API и потоки данных', 'Интеграция клиента и сервера', 'Итоговый Full Stack проект']
        },
        topics: {
          uz: ['SPA arxitektura', 'REST / JSON', 'Ma’lumotlar bazasi', 'CI/CD tushunchalari'],
          en: ['SPA architecture', 'REST / JSON', 'Databases', 'CI/CD concepts'],
          ru: ['Архитектура SPA', 'REST и JSON', 'Базы данных', 'Основы CI/CD']
        }
      },
      {
        id: 'python-programming',
        title: 'Python Programming',
        category: 'programming',
        level: 'beginner',
        duration: { uz: '5 oy', en: '5 months', ru: '5 месяцев' },
        price: 1150000,
        teacherId: 't3',
        image: 'images/course-python.jpg',
        fallback: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Python sintaksisi, ma’lumot tuzilmalari, OOP, fayllar va avtomatlashtirish skriptlari.',
          en: 'Python syntax, data structures, OOP, file handling, and automation scripts.',
          ru: 'Синтаксис Python, структуры данных, ООП, работа с файлами и автоматизация.'
        },
        syllabus: {
          uz: ['Python asoslari va o‘zgaruvchilar', 'Ro‘yxatlar, lug‘atlar va funksiyalar', 'Obyektga yo‘naltirilgan dasturlash (OOP)', 'Modullar, xatoliklarni boshqarish va loyiha'],
          en: ['Python basics & types', 'Lists, dicts & functions', 'Object-Oriented Programming', 'Modules, error handling & project'],
          ru: ['Основы Python и типы данных', 'Списки, словари и функции', 'Объектно-ориентированное программирование', 'Модули, исключения и проект']
        },
        topics: {
          uz: ['Python 3', 'OOP', 'Virtual muhitlar', 'Skriptlar va botlar'],
          en: ['Python 3', 'OOP', 'Virtual envs', 'Scripts & bots'],
          ru: ['Python 3', 'ООП', 'Виртуальные окружения', 'Скрипты и боты']
        }
      },
      {
        id: 'javascript',
        title: 'JavaScript',
        category: 'web',
        level: 'beginner',
        duration: { uz: '4 oy', en: '4 months', ru: '4 месяца' },
        price: 1100000,
        teacherId: 't1',
        image: 'images/course-javascript.jpg',
        fallback: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Zamonaviy JavaScript (ES6+), asinxron dasturlash, Fetch API va interaktiv interfeyslar.',
          en: 'Modern JavaScript (ES6+), asynchronous code, Fetch API, and interactive UI logic.',
          ru: 'Современный JavaScript (ES6+), асинхронность, Fetch API и интерактивная логика.'
        },
        syllabus: {
          uz: ['Turlar, scopelar va closure', 'Massiv metodlari va obyektlar', 'Promise, async/await va Fetch API', 'Interaktiv veb-ilova loyihasi'],
          en: ['Types, scope & closures', 'Array methods & objects', 'Promises, async/await & Fetch API', 'Interactive web app project'],
          ru: ['Типы, области видимости и замыкания', 'Методы массивов и объекты', 'Promise, async/await и Fetch API', 'Интерактивное приложение']
        },
        topics: {
          uz: ['ES6+ Modules', 'Async / Await', 'JSON & API', 'LocalStorage'],
          en: ['ES6+ Modules', 'Async / Await', 'JSON & API', 'LocalStorage'],
          ru: ['ES6 модули', 'Async / Await', 'JSON и API', 'LocalStorage']
        }
      },
      {
        id: 'react-js',
        title: 'React JS',
        category: 'web',
        level: 'intermediate',
        duration: { uz: '4 oy', en: '4 months', ru: '4 месяца' },
        price: 1300000,
        teacherId: 't1',
        image: 'images/course-react.jpg',
        fallback: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Komponentlar, Hook’lar, marshrutlash va holat boshqaruvi bilan tezkor SPA yaratish.',
          en: 'Build fast single-page applications with components, Hooks, routing, and state management.',
          ru: 'Создание SPA-приложений с компонентами, хуками, маршрутизацией и управлением состоянием.'
        },
        syllabus: {
          uz: ['JSX va qayta ishlatiluvchi komponentlar', 'useState, useEffect va custom Hook’lar', 'Sahifalararo navigatsiya va formalar', 'API bilan ishlash va tayyor React loyiha'],
          en: ['JSX & reusable components', 'useState, useEffect & custom Hooks', 'Routing & form handling', 'API integration & React capstone'],
          ru: ['JSX и переиспользуемые компоненты', 'useState, useEffect и кастомные хуки', 'Маршрутизация и формы', 'Работа с API и итоговый проект']
        },
        topics: {
          uz: ['Components & Props', 'React Hooks', 'Router', 'State Management'],
          en: ['Components & Props', 'React Hooks', 'Router', 'State Management'],
          ru: ['Компоненты и Props', 'Хуки React', 'Роутинг', 'Управление состоянием']
        }
      },
      {
        id: 'node-js',
        title: 'Node.js',
        category: 'web',
        level: 'intermediate',
        duration: { uz: '4 oy', en: '4 months', ru: '4 месяца' },
        price: 1250000,
        teacherId: 't3',
        image: 'images/course-nodejs.jpg',
        fallback: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'JavaScript yordamida server ilovalari, Express API va ma’lumotlar bazasi ulanishlari.',
          en: 'Build backend servers, Express APIs, and database integrations using JavaScript.',
          ru: 'Разработка серверных приложений, Express API и работа с БД на JavaScript.'
        },
        syllabus: {
          uz: ['Node.js event loop va modullari', 'Express framework va middleware’lar', 'Ma’lumotlar bazasi va validatsiya', 'REST API loyihasi'],
          en: ['Node.js event loop & core modules', 'Express framework & middlewares', 'Database integration & validation', 'REST API capstone'],
          ru: ['Event loop и модули Node.js', 'Фреймворк Express и middleware', 'Интеграция с БД и валидация', 'Итоговый REST API проект']
        },
        topics: {
          uz: ['Event Loop', 'Express.js', 'Middleware', 'REST Endpoints'],
          en: ['Event Loop', 'Express.js', 'Middleware', 'REST Endpoints'],
          ru: ['Event Loop', 'Express.js', 'Middleware', 'REST-эндпоинты']
        }
      },
      {
        id: 'php-programming',
        title: 'PHP Programming',
        category: 'web',
        level: 'beginner',
        duration: { uz: '4 oy', en: '4 months', ru: '4 месяца' },
        price: 1050000,
        teacherId: 't3',
        image: 'images/course-php.jpg',
        fallback: 'https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Dinamik veb-saytlar, formalar, sessiyalar va MySQL ma’lumotlar bazasi bilan ishlash.',
          en: 'Dynamic web development, forms, sessions, and MySQL database integration with PHP.',
          ru: 'Разработка динамических сайтов, работа с формами, сессиями и MySQL на PHP.'
        },
        syllabus: {
          uz: ['PHP sintaksisi va massivlar', 'GET/POST formalar va sessiyalar', 'MySQL bilan ulanish va CRUD', 'Dinamik veb-loyiha'],
          en: ['PHP syntax & arrays', 'GET/POST forms & sessions', 'MySQL connection & CRUD', 'Dynamic web project'],
          ru: ['Синтаксис PHP и массивы', 'Формы GET/POST и сессии', 'Подключение MySQL и CRUD', 'Динамический веб-проект']
        },
        topics: {
          uz: ['PHP 8+', 'Sessions & Cookies', 'MySQL / PDO', 'CRUD amallari'],
          en: ['PHP 8+', 'Sessions & Cookies', 'MySQL / PDO', 'CRUD operations'],
          ru: ['PHP 8+', 'Сессии и Cookies', 'MySQL и PDO', 'Операции CRUD']
        }
      },
      {
        id: 'java-programming',
        title: 'Java Programming',
        category: 'programming',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1350000,
        teacherId: 't7',
        image: 'images/course-java.jpg',
        fallback: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Mustahkam OOP tamoyillari, Collections, istisnolar va ko‘p oqimli Java dasturlash.',
          en: 'Strong OOP principles, Collections framework, exceptions, and structured Java engineering.',
          ru: 'Принципы ООП, коллекции, обработка исключений и системный подход в Java.'
        },
        syllabus: {
          uz: ['Java asoslari va tiplar tizimi', 'OOP, interfeyslar va polimorfizm', 'Collections va Generics', 'Amaliy Java loyiha'],
          en: ['Java fundamentals & type system', 'OOP, interfaces & polymorphism', 'Collections & Generics', 'Practical Java project'],
          ru: ['Основы Java и система типов', 'ООП, интерфейсы и полиморфизм', 'Collections и Generics', 'Практический проект на Java']
        },
        topics: {
          uz: ['Java SE', 'OOP & Interfaces', 'Collections API', 'Exception Handling'],
          en: ['Java SE', 'OOP & Interfaces', 'Collections API', 'Exception Handling'],
          ru: ['Java SE', 'ООП и интерфейсы', 'Collections API', 'Обработка ошибок']
        }
      },
      {
        id: 'cpp-programming',
        title: 'C++ Programming',
        category: 'programming',
        level: 'intermediate',
        duration: { uz: '5 oy', en: '5 months', ru: '5 месяцев' },
        price: 1200000,
        teacherId: 't7',
        image: 'images/course-cpp.jpg',
        fallback: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Ko‘rsatkichlar, xotira boshqaruvi, algoritmlar va yuqori unumli C++ dasturlash.',
          en: 'Pointers, memory management, algorithms, and high-performance C++ programming.',
          ru: 'Указатели, работа с памятью, алгоритмы и производительное программирование на C++.'
        },
        syllabus: {
          uz: ['C++ sintaksisi va shart operatorlari', 'Massivlar, ko‘rsatkichlar va havolalar', 'Algoritmlar va murakkablik tahlili', 'OOP va yakuniy C++ loyiha'],
          en: ['C++ syntax & control flow', 'Arrays, pointers & references', 'Algorithms & complexity analysis', 'OOP & final C++ project'],
          ru: ['Синтаксис C++ и ветвления', 'Массивы, указатели и ссылки', 'Алгоритмы и анализ сложности', 'ООП и итоговый проект']
        },
        topics: {
          uz: ['Pointers & Memory', 'STL konteynerlar', 'Algoritmlar', 'OOP C++'],
          en: ['Pointers & Memory', 'STL containers', 'Algorithms', 'OOP in C++'],
          ru: ['Указатели и память', 'Контейнеры STL', 'Алгоритмы', 'ООП на C++']
        }
      },
      {
        id: 'csharp-programming',
        title: 'C# Programming',
        category: 'programming',
        level: 'intermediate',
        duration: { uz: '5 oy', en: '5 months', ru: '5 месяцев' },
        price: 1250000,
        teacherId: 't7',
        image: 'images/course-csharp.jpg',
        fallback: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'C# tili, LINQ, klasslar, interfeyslar va amaliy dasturiy modullar yaratish.',
          en: 'C# language fundamentals, LINQ, classes, interfaces, and modular software development.',
          ru: 'Основы языка C#, LINQ, классы, интерфейсы и модульная разработка.'
        },
        syllabus: {
          uz: ['C# asoslari va tiplar', 'Klasslar, meros olish va interfeyslar', 'LINQ va kolleksiyalar', 'Amaliy C# loyiha'],
          en: ['C# basics & types', 'Classes, inheritance & interfaces', 'LINQ & collections', 'Practical C# project'],
          ru: ['Основы C# и типы', 'Классы, наследование и интерфейсы', 'LINQ и коллекции', 'Практический проект на C#']
        },
        topics: {
          uz: ['C# & .NET asoslari', 'OOP', 'LINQ', 'Collections'],
          en: ['C# & .NET basics', 'OOP', 'LINQ', 'Collections'],
          ru: ['Основы C# и .NET', 'ООП', 'LINQ', 'Коллекции']
        }
      },
      {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        category: 'design',
        level: 'beginner',
        duration: { uz: '5 oy', en: '5 months', ru: '5 месяцев' },
        price: 1250000,
        teacherId: 't2',
        image: 'images/course-uiux.jpg',
        fallback: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Foydalanuvchi tajribasi (UX), wireframe, interaktiv prototiplar va UI dizayn tizimlari.',
          en: 'User experience (UX), wireframes, interactive prototypes, and UI design systems.',
          ru: 'Пользовательский опыт (UX), вайрфреймы, интерактивные прототипы и UI-системы.'
        },
        syllabus: {
          uz: ['UX tadqiqot va foydalanuvchi ssenariylari', 'Wireframe va axborot arxitekturasi', 'UI vizuallar, tipografiya va ranglar', 'Interaktiv prototip va portfolio'],
          en: ['UX research & user flows', 'Wireframes & information architecture', 'UI visuals, typography & color', 'Interactive prototype & portfolio'],
          ru: ['UX-исследования и сценарии', 'Вайрфреймы и архитектура', 'Типографика, цвет и UI', 'Прототип и портфолио']
        },
        topics: {
          uz: ['UX Research', 'Wireframing', 'Figma Components', 'Design System'],
          en: ['UX Research', 'Wireframing', 'Figma Components', 'Design System'],
          ru: ['UX-исследования', 'Вайрфреймы', 'Компоненты Figma', 'Дизайн-система']
        }
      },
      {
        id: 'graphic-design',
        title: 'Graphic Design',
        category: 'design',
        level: 'beginner',
        duration: { uz: '4 oy', en: '4 months', ru: '4 месяца' },
        price: 1100000,
        teacherId: 't2',
        image: 'images/course-graphic.jpg',
        fallback: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Kompozitsiya, rangshunoslik, tipografiya, logotip va ijtimoiy tarmoq vizual materiallari.',
          en: 'Composition, color theory, typography, logos, and visual assets for brands and social media.',
          ru: 'Композиция, колористика, типографика, логотипы и визуальные материалы для брендов.'
        },
        syllabus: {
          uz: ['Vizual kompozitsiya va rang nazariyasi', 'Shriftlar va tipografik iyerarxiya', 'Brend identifikatsiyasi va posterlar', 'Portfolio uchun vizual to‘plam'],
          en: ['Visual composition & color theory', 'Typefaces & typographic hierarchy', 'Brand visuals & posters', 'Visual portfolio bundle'],
          ru: ['Композиция и теория цвета', 'Шрифты и типографика', 'Визуал бренда и постеры', 'Портфолио работ']
        },
        topics: {
          uz: ['Kompozitsiya', 'Rangshunoslik', 'Tipografiya', 'Brend vizuallari'],
          en: ['Composition', 'Color Theory', 'Typography', 'Brand Visuals'],
          ru: ['Композиция', 'Колористика', 'Типографика', 'Визуал бренда']
        }
      },
      {
        id: 'web-design',
        title: 'Web Design',
        category: 'design',
        level: 'beginner',
        duration: { uz: '3 oy', en: '3 months', ru: '3 месяца' },
        price: 1000000,
        teacherId: 't2',
        image: 'images/course-webdesign.jpg',
        fallback: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Landing sahifalar, veb-maketlar, grid tizimlari va dasturchiga topshirish tayyorgarligi.',
          en: 'Landing pages, web layouts, grid systems, and developer-ready design handoff.',
          ru: 'Лендинги, веб-макеты, сеточные системы и подготовка макетов к вёрстке.'
        },
        syllabus: {
          uz: ['Veb-sahifa anatomiyasi va gridlar', 'Landing va korporativ maketlar', 'Adaptiv ekranlar (desktop/mobile)', 'Dasturchiga topshirish (handoff)'],
          en: ['Web layout anatomy & grids', 'Landing & corporate layouts', 'Responsive screens', 'Developer handoff'],
          ru: ['Анатомия веб-страниц и сетки', 'Макеты лендингов и сайтов', 'Адаптивные экраны', 'Передача в разработку']
        },
        topics: {
          uz: ['12-Column Grid', 'Landing UI', 'Adaptiv maket', 'Handoff'],
          en: ['12-Column Grid', 'Landing UI', 'Responsive Layout', 'Handoff'],
          ru: ['12-колоночная сетка', 'UI лендингов', 'Адаптив', 'Передача в код']
        }
      },
      {
        id: 'mobile-app-development',
        title: 'Mobile App Development',
        category: 'mobile',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1400000,
        teacherId: 't5',
        image: 'images/course-mobile.jpg',
        fallback: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Mobil ilovalar arxitekturasi, navigatsiya, API ulash va foydalanuvchiga qulay mobil ekranlar.',
          en: 'Mobile app architecture, navigation flows, API integration, and smooth mobile interfaces.',
          ru: 'Архитектура мобильных приложений, навигация, работа с API и удобные экраны.'
        },
        syllabus: {
          uz: ['Mobil dasturlash asoslari va navigatsiya', 'Ekranlar holati va formalar', 'Backend API bilan ishlash', 'Yakuniy mobil ilova loyihasi'],
          en: ['Mobile fundamentals & navigation', 'Screen state & forms', 'Connecting backend APIs', 'Capstone mobile app'],
          ru: ['Основы мобильной разработки и навигация', 'Состояния экранов и формы', 'Работа с API', 'Итоговое мобильное приложение']
        },
        topics: {
          uz: ['Mobile UI', 'Navigation', 'REST API', 'State'],
          en: ['Mobile UI', 'Navigation', 'REST API', 'State'],
          ru: ['Мобильный UI', 'Навигация', 'REST API', 'Состояние']
        }
      },
      {
        id: 'flutter',
        title: 'Flutter',
        category: 'mobile',
        level: 'intermediate',
        duration: { uz: '5 oy', en: '5 months', ru: '5 месяцев' },
        price: 1350000,
        teacherId: 't5',
        image: 'images/course-flutter.jpg',
        fallback: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Dart tili va Flutter vidjetlari yordamida bir kod bazasidan iOS va Android ilovalar yaratish.',
          en: 'Build iOS and Android apps from a single codebase using Dart and Flutter widgets.',
          ru: 'Создание приложений для iOS и Android на единой кодовой базе с Dart и Flutter.'
        },
        syllabus: {
          uz: ['Dart tili asoslari', 'Stateless va Stateful vidjetlar', 'Layout, navigatsiya va animatsiyalar', 'API va yakuniy Flutter ilova'],
          en: ['Dart language basics', 'Stateless & Stateful widgets', 'Layouts, navigation & animations', 'API & final Flutter app'],
          ru: ['Основы языка Dart', 'Stateless и Stateful виджеты', 'Вёрстка, навигация и анимации', 'API и итоговое приложение']
        },
        topics: {
          uz: ['Dart', 'Flutter Widgets', 'Navigation', 'Async & API'],
          en: ['Dart', 'Flutter Widgets', 'Navigation', 'Async & API'],
          ru: ['Dart', 'Виджеты Flutter', 'Навигация', 'Async и API']
        }
      },
      {
        id: 'android-development',
        title: 'Android Development',
        category: 'mobile',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1350000,
        teacherId: 't5',
        image: 'images/course-android.jpg',
        fallback: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Android ekotizimi, ekranlar, ma’lumotlarni saqlash va zamonaviy Android ilovalar ishlab chiqish.',
          en: 'Android ecosystem, screens, local data storage, and modern Android application development.',
          ru: 'Экосистема Android, экраны, локальное хранение данных и разработка приложений.'
        },
        syllabus: {
          uz: ['Android muhiti va ilova tuzilmasi', 'Interfeys elementlari va sahifalar', 'Ma’lumotlar bilan ishlash va tarmoq', 'Amaliy Android ilova'],
          en: ['Android environment & app structure', 'UI elements & screens', 'Data persistence & networking', 'Practical Android app'],
          ru: ['Среда Android и структура проекта', 'Элементы интерфейса и экраны', 'Хранение данных и сеть', 'Практическое Android-приложение']
        },
        topics: {
          uz: ['Android SDK', 'UI & Layouts', 'Local Storage', 'Network Requests'],
          en: ['Android SDK', 'UI & Layouts', 'Local Storage', 'Network Requests'],
          ru: ['Android SDK', 'UI и разметка', 'Локальные данные', 'Сетевые запросы']
        }
      },
      {
        id: 'cyber-security',
        title: 'Cyber Security',
        category: 'security-ai-data',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1450000,
        teacherId: 't6',
        image: 'images/course-security.jpg',
        fallback: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Axborot xavfsizligi asoslari, tarmoq himoyasi, zaifliklarni tahlil qilish va xavfsiz amaliyotlar.',
          en: 'Information security fundamentals, network defense, vulnerability analysis, and safe practices.',
          ru: 'Основы информационной безопасности, защита сетей, анализ уязвимостей и практики.'
        },
        syllabus: {
          uz: ['Kiberxavfsizlik asoslari va tahdidlar', 'Tarmoq protokollari va himoya choralari', 'Veb-zaifliklar va xavfsiz kod yozish', 'Amaliy xavfsizlik laboratoriyasi'],
          en: ['Cybersecurity basics & threat landscape', 'Network protocols & defense controls', 'Web vulnerabilities & secure coding', 'Hands-on security lab'],
          ru: ['Основы кибербезопасности и угрозы', 'Сетевые протоколы и защита', 'Веб-уязвимости и безопасный код', 'Практический практикум']
        },
        topics: {
          uz: ['Network Security', 'OWASP asoslari', 'Kriptografiya', 'Risk Analysis'],
          en: ['Network Security', 'OWASP basics', 'Cryptography', 'Risk Analysis'],
          ru: ['Безопасность сетей', 'Основы OWASP', 'Криптография', 'Анализ рисков']
        }
      },
      {
        id: 'artificial-intelligence',
        title: 'Artificial Intelligence',
        category: 'security-ai-data',
        level: 'advanced',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1600000,
        teacherId: 't4',
        image: 'images/course-ai.jpg',
        fallback: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Sun’iy intellekt tamoyillari, neyron tarmoqlar asoslari, modellarni o‘qitish va amaliy AI yechimlar.',
          en: 'AI principles, neural network basics, model training workflows, and applied AI solutions.',
          ru: 'Принципы ИИ, основы нейросетей, обучение моделей и прикладные решения.'
        },
        syllabus: {
          uz: ['AI asoslari va ma’lumotlarga tayyorgarlik', 'Model o‘qitish va baholash metrikalari', 'Neyron tarmoqlar tushunchasi', 'Amaliy AI loyiha'],
          en: ['AI fundamentals & data prep', 'Model training & evaluation metrics', 'Neural network concepts', 'Applied AI capstone'],
          ru: ['Основы ИИ и подготовка данных', 'Обучение и метрики моделей', 'Понятие нейросетей', 'Прикладной AI-проект']
        },
        topics: {
          uz: ['ML asoslari', 'Neural Nets', 'Model Evaluation', 'AI Pipelines'],
          en: ['ML basics', 'Neural Nets', 'Model Evaluation', 'AI Pipelines'],
          ru: ['Основы ML', 'Нейросети', 'Оценка моделей', 'AI-пайплайны']
        }
      },
      {
        id: 'data-science',
        title: 'Data Science',
        category: 'security-ai-data',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1500000,
        teacherId: 't4',
        image: 'images/course-datascience.jpg',
        fallback: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Ma’lumotlarni tozalash, statistik tahlil, vizualizatsiya va bashorat modellarini yaratish.',
          en: 'Data cleaning, statistical analysis, data visualization, and predictive modeling.',
          ru: 'Очистка данных, статистический анализ, визуализация и прогнозные модели.'
        },
        syllabus: {
          uz: ['Ma’lumotlar bilan ishlash va tozalash', 'Tadqiqot tahlili (EDA) va statistika', 'Grafiklar va vizualizatsiya', 'Bashorat modeli va hisobot'],
          en: ['Data wrangling & cleaning', 'Exploratory analysis & statistics', 'Charts & visualization', 'Predictive model & report'],
          ru: ['Подготовка и очистка данных', 'Анализ данных и статистика', 'Визуализация и графики', 'Модель прогнозирования']
        },
        topics: {
          uz: ['Data Cleaning', 'Statistika', 'Vizualizatsiya', 'Predictive Models'],
          en: ['Data Cleaning', 'Statistics', 'Visualization', 'Predictive Models'],
          ru: ['Очистка данных', 'Статистика', 'Визуализация', 'Модели прогноза']
        }
      },
      {
        id: 'computer-literacy',
        title: 'Computer Literacy',
        category: 'basics-games-tools',
        level: 'beginner',
        duration: { uz: '2 oy', en: '2 months', ru: '2 месяца' },
        price: 750000,
        teacherId: 't8',
        image: 'images/course-literacy.jpg',
        fallback: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Kompyuter bilan ishlash asoslari, ofis dasturlari, fayllar tartibi va internet xavfsizligi.',
          en: 'Computer basics, office productivity tools, file organization, and safe internet habits.',
          ru: 'Основы работы на ПК, офисные программы, организация файлов и безопасность в сети.'
        },
        syllabus: {
          uz: ['Operatsion tizim va fayllar bilan ishlash', 'Matn hujjatlari va jadvallar', 'Taqdimotlar va bulutli xizmatlar', 'Internetda xavfsiz ishlash'],
          en: ['OS & file management', 'Documents & spreadsheets', 'Presentations & cloud tools', 'Safe internet usage'],
          ru: ['ОС и работа с файлами', 'Документы и таблицы', 'Презентации и облака', 'Безопасность в интернете']
        },
        topics: {
          uz: ['OS & Files', 'Docs & Sheets', 'Presentations', 'Digital Hygiene'],
          en: ['OS & Files', 'Docs & Sheets', 'Presentations', 'Digital Hygiene'],
          ru: ['ОС и файлы', 'Документы и таблицы', 'Презентации', 'Цифровая гигиена']
        }
      },
      {
        id: 'scratch-programming',
        title: 'Scratch Programming',
        category: 'basics-games-tools',
        level: 'beginner',
        duration: { uz: '3 oy', en: '3 months', ru: '3 месяца' },
        price: 850000,
        teacherId: 't8',
        image: 'images/course-scratch.jpg',
        fallback: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Vizual bloklar yordamida algoritmik fikrlash, animatsiyalar va sodda o‘yinlar yaratish.',
          en: 'Develop algorithmic thinking, animations, and interactive games using visual blocks.',
          ru: 'Развитие алгоритмического мышления, анимации и простые игры на визуальных блоках.'
        },
        syllabus: {
          uz: ['Algoritm tushunchasi va sahna', 'Harakat, ovoz va hodisalar bloklari', 'Shartlar, sikllar va o‘zgaruvchilar', 'Interaktiv o‘yin loyihasi'],
          en: ['Algorithms & stage basics', 'Motion, sound & event blocks', 'Conditions, loops & variables', 'Interactive game project'],
          ru: ['Алгоритмы и сцена', 'Блоки движения, звука и событий', 'Условия, циклы и переменные', 'Интерактивная игра']
        },
        topics: {
          uz: ['Algoritmlar', 'Blokli kod', 'Animatsiya', 'Mini-o‘yinlar'],
          en: ['Algorithms', 'Block Coding', 'Animation', 'Mini-Games'],
          ru: ['Алгоритмы', 'Блочный код', 'Анимация', 'Мини-игры']
        }
      },
      {
        id: 'game-development',
        title: 'Game Development',
        category: 'basics-games-tools',
        level: 'intermediate',
        duration: { uz: '6 oy', en: '6 months', ru: '6 месяцев' },
        price: 1400000,
        teacherId: 't7',
        image: 'images/course-gamedev.jpg',
        fallback: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'O‘yin mexanikalari, fizika, sahna boshqaruvi, darajalar dizayni va interaktiv o‘yin yaratish.',
          en: 'Game mechanics, physics, scene flow, level design, and building playable games.',
          ru: 'Игровые механики, физика, управление сценами, левел-дизайн и создание игр.'
        },
        syllabus: {
          uz: ['O‘yin dizayni va g‘oya tuzish', 'Qahramon harakati va fizika', 'Darajalar, ballar va interfeys', 'Yakuniy o‘yin loyihasi'],
          en: ['Game design & core loop', 'Character movement & physics', 'Levels, scoring & UI', 'Capstone game build'],
          ru: ['Геймдизайн и механики', 'Движение и физика', 'Уровни, счёт и интерфейс', 'Итоговый игровой проект']
        },
        topics: {
          uz: ['Game Loop', 'Fizika', 'Level Design', 'UI & Sound'],
          en: ['Game Loop', 'Physics', 'Level Design', 'UI & Sound'],
          ru: ['Игровой цикл', 'Физика', 'Левел-дизайн', 'UI и звук']
        }
      },
      {
        id: 'git-va-github',
        title: 'Git va GitHub',
        category: 'basics-games-tools',
        level: 'beginner',
        duration: { uz: '1.5 oy', en: '1.5 months', ru: '1.5 месяца' },
        price: 700000,
        teacherId: 't8',
        image: 'images/course-git.jpg',
        fallback: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=900&q=80',
        shortDesc: {
          uz: 'Versiyalar nazorati, branch’lar, merge, pull request va jamoaviy kod almashish jarayonlari.',
          en: 'Version control, branches, merges, pull requests, and collaborative code workflows.',
          ru: 'Контроль версий, ветки, слияние, pull request и командная работа с кодом.'
        },
        syllabus: {
          uz: ['Git asosiy buyruqlari va commit tarixi', 'Branch yaratish va birlashtirish (merge)', 'GitHub repozitoriy va Pull Request', 'Konfliktlarni hal qilish va jamoaviy ish'],
          en: ['Core Git commands & commit history', 'Branching & merging workflows', 'GitHub repos & Pull Requests', 'Resolving conflicts & teamwork'],
          ru: ['Базовые команды Git и история', 'Ветвление и слияние', 'Репозитории GitHub и Pull Request', 'Разрешение конфликтов']
        },
        topics: {
          uz: ['Commit & Log', 'Branch & Merge', 'Pull Request', 'GitHub Workflow'],
          en: ['Commit & Log', 'Branch & Merge', 'Pull Request', 'GitHub Workflow'],
          ru: ['Commit и Log', 'Branch и Merge', 'Pull Request', 'GitHub Workflow']
        }
      }
    ];
  
    /* ------------------------------------------------------------------------
       4. O'QUVCHILAR LOYIHALARI (NAMUNA)
       ------------------------------------------------------------------------ */
    const STUDENT_PROJECTS_DATA = [
      {
        title: { uz: 'TaskFlow — Vazifalar boshqaruv paneli', en: 'TaskFlow — Task Management Dashboard', ru: 'TaskFlow — Панель управления задачами' },
        course: 'Frontend Development',
        desc: {
          uz: 'Adaptiv interfeys va filtrlar bilan jihozlangan namuna veb-ilova.',
          en: 'Sample web app with responsive UI and task filtering.',
          ru: 'Учебное веб-приложение с адаптивным интерфейсом и фильтрацией.'
        },
        image: 'images/project-1.jpg',
        fallback: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: { uz: 'FinTrack — Shaxsiy byudjet prototipi', en: 'FinTrack — Personal Budget Prototype', ru: 'FinTrack — Прототип учёта бюджета' },
        course: 'UI/UX Design',
        desc: {
          uz: 'Mobil va veb ekranlar uchun tayyorlangan dizayn tizimi namunasi.',
          en: 'Sample design system built for mobile and web screens.',
          ru: 'Пример дизайн-системы для мобильных и веб-экранов.'
        },
        image: 'images/project-2.jpg',
        fallback: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: { uz: 'ShopAPI — Mahsulotlar katalog servisi', en: 'ShopAPI — Product Catalog Service', ru: 'ShopAPI — Сервис каталога товаров' },
        course: 'Backend Development',
        desc: {
          uz: 'REST endpoint’lar va ma’lumotlar tuzilmasi bilan ishlangan namuna servis.',
          en: 'Sample backend service with REST endpoints and structured data.',
          ru: 'Учебный серверный сервис с REST-эндпоинтами и структурой данных.'
        },
        image: 'images/project-3.jpg',
        fallback: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'
      }
    ];
  
    /* ------------------------------------------------------------------------
       5. O'QUVCHILAR FIKRLARI (6 ta kartochka)
       ------------------------------------------------------------------------ */
    const REVIEWS_DATA = [
      {
        name: 'Oybek Mahmudov',
        course: 'Frontend Development',
        rating: 5,
        comment: {
          uz: 'Darslarda nazariya darhol amaliy mashqlar bilan bog‘landi. Sahifalarni moslashtirishda o‘zimga ishonch paydo bo‘ldi.',
          en: 'Theory was immediately paired with practice. I gained confidence building responsive layouts.',
          ru: 'Теория сразу закреплялась на практике. Появилась уверенность в адаптивной вёрстке.'
        },
        image: 'images/student-1.jpg',
        fallback: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Malika Karimova',
        course: 'UI/UX Design',
        rating: 5,
        comment: {
          uz: 'Ustoz har bir maket bo‘yicha aniq izoh berdi. Prototip yaratish va foydalanuvchi oqimini tahlil qilishni o‘rgandim.',
          en: 'Detailed feedback on every screen helped me master prototyping and user flow analysis.',
          ru: 'Подробный разбор каждого макета помог освоить прототипирование и пользовательские сценарии.'
        },
        image: 'images/student-2.jpg',
        fallback: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Jasurbek Norqulov',
        course: 'Python Programming',
        rating: 5,
        comment: {
          uz: 'Noldan boshlaganman. Masalalarni bosqichma-bosqich yechish va kodni tartibli yozishni o‘rgandim.',
          en: 'Started from scratch and learned structured problem solving and clean Python code.',
          ru: 'Начинал с нуля, научился пошагово решать задачи и писать понятный код на Python.'
        },
        image: 'images/student-3.jpg',
        fallback: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Nilufar Abdullayeva',
        course: 'Data Science',
        rating: 5,
        comment: {
          uz: 'Ma’lumotlarni tahlil qilish va grafiklarni to‘g‘ri talqin qilish bo‘yicha foydali ko‘nikmalar oldim.',
          en: 'Gained practical skills in data exploration, chart interpretation, and analytical workflows.',
          ru: 'Получила практические навыки анализа данных, визуализации и работы с метриками.'
        },
        image: 'images/student-4.jpg',
        fallback: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Dostonbek Ergashev',
        course: 'Flutter',
        rating: 4,
        comment: {
          uz: 'Mobil ilova ekranlari va navigatsiyasini yig‘ish jarayoni tushunarli va qiziqarli o‘tdi.',
          en: 'Building mobile screens and navigation flows was clear, structured, and engaging.',
          ru: 'Сборка экранов и навигации мобильного приложения прошла понятно и увлекательно.'
        },
        image: 'images/student-5.jpg',
        fallback: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Zarina Yusupova',
        course: 'Cyber Security',
        rating: 5,
        comment: {
          uz: 'Tarmoq va veb-xavfsizlik asoslarini amaliy misollar orqali tushunish juda foydali bo‘ldi.',
          en: 'Understanding network and web security basics through practical examples was very valuable.',
          ru: 'Разбор основ сетевой и веб-безопасности на практических примерах оказался очень полезным.'
        },
        image: 'images/student-6.jpg',
        fallback: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
      }
    ];
  
    /* ------------------------------------------------------------------------
       6. BLOG VA YANGILIKLAR (6 ta majburiy mavzu)
       ------------------------------------------------------------------------ */
    const BLOG_DATA = [
      {
        id: 'b1',
        title: {
          uz: 'IT sohasidagi yangiliklar',
          en: 'Latest News in the IT Industry',
          ru: 'Новости в сфере IT'
        },
        excerpt: {
          uz: 'Veb-texnologiyalar, bulutli yechimlar va dasturiy muhandislikdagi dolzarb tendensiyalar sharhi.',
          en: 'An overview of current trends in web technologies, cloud tooling, and software engineering.',
          ru: 'Обзор актуальных тенденций в веб-технологиях, облачных решениях и разработке.'
        },
        content: {
          uz: 'Zamonaviy IT ekotizimida tezlik, xavfsizlik va kod sifati birinchi o‘ringa chiqmoqda. Jamoalar modulli arxitektura, avtomatlashtirilgan testlar va qulay foydalanuvchi interfeyslariga ko‘proq e’tibor qaratmoqda. Muntazam ravishda yangilanishlarni kuzatish va asosiy tamoyillarni chuqur bilish har qanday dasturchi uchun muhim.',
          en: 'In today’s IT ecosystem, speed, security, and code quality are top priorities. Teams focus heavily on modular architecture, automated testing, and smooth user interfaces. Tracking ecosystem shifts while mastering core fundamentals keeps developers adaptable.',
          ru: 'В современной IT-индустрии на первый план выходят скорость, безопасность и качество кода. Команды уделяют внимание модульной архитектуре, тестированию и удобному интерфейсу, опираясь на прочную базу.'
        },
        image: 'images/blog-news.jpg',
        fallback: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b2',
        title: {
          uz: 'Dasturlashni qanday boshlash kerak?',
          en: 'How to Start Learning Programming?',
          ru: 'Как начать изучать программирование?'
        },
        excerpt: {
          uz: 'Boshlang‘ich bosqichda adashmaslik, bitta yo‘nalish tanlash va muntazam amaliyot odatini shakllantirish.',
          en: 'Avoid early overwhelm by picking one clear track and building a consistent daily coding habit.',
          ru: 'Избежать перегрузки на старте помогает выбор одного направления и регулярная практика.'
        },
        content: {
          uz: 'Dasturlashni boshlashda eng muhimi — hamma texnologiyani birdan o‘rganishga urinmaslik. Avval bitta til yoki yo‘nalishni tanlang, algoritmik fikrlash va kod o‘qish ko‘nikmasini rivojlantiring hamda har hafta kichik amaliy mashqlar bajaring.',
          en: 'The key to starting programming is not trying to learn everything at once. Pick one language or track, practice algorithmic thinking and reading code, and build small weekly projects.',
          ru: 'Главное на старте — не пытаться выучить всё сразу. Выберите один язык или направление, развивайте алгоритмическое мышление и закрепляйте знания небольшими проектами.'
        },
        image: 'images/blog-start.jpg',
        fallback: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b3',
        title: {
          uz: 'Frontend va Backend farqi',
          en: 'Difference Between Frontend and Backend',
          ru: 'Разница между Frontend и Backend'
        },
        excerpt: {
          uz: 'Foydalanuvchi ko‘radigan interfeys va server tomonidagi ma’lumotlar logikasi qanday vazifalarni bajaradi?',
          en: 'How user-facing interfaces and server-side business logic divide responsibilities in a web app.',
          ru: 'Как разделяются задачи между пользовательским интерфейсом и серверной логикой.'
        },
        content: {
          uz: 'Frontend foydalanuvchi brauzerda ko‘radigan va o‘zaro ta’sir qiladigan qismni (layout, tugmalar, formalar, animatsiyalar) yaratadi. Backend esa so‘rovlarni qayta ishlaydi, ma’lumotlar bazasi bilan ishlaydi, autentifikatsiya va biznes logikasini boshqaradi. Ular API orqali bog‘lanadi.',
          en: 'Frontend builds what users see and interact with in the browser—layouts, buttons, forms, and state. Backend handles requests, databases, authentication, and business logic, communicating with the frontend via APIs.',
          ru: 'Frontend отвечает за то, что пользователь видит и с чем взаимодействует в браузере. Backend обрабатывает запросы, работает с базой данных, авторизацией и логикой через API.'
        },
        image: 'images/blog-front-back.jpg',
        fallback: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b4',
        title: {
          uz: 'Python nima?',
          en: 'What is Python?',
          ru: 'Что такое Python?'
        },
        excerpt: {
          uz: 'O‘qilishi oson sintaksis va keng ekotizimga ega Python tili qayerlarda qo‘llaniladi?',
          en: 'Why Python is widely used thanks to readable syntax, rich libraries, and versatile applications.',
          ru: 'Почему Python популярен благодаря читаемому синтаксису, библиотекам и сферам применения.'
        },
        content: {
          uz: 'Python — sodda va o‘qilishi qulay sintaksisga ega universal dasturlash tili. U veb-backend, ma’lumotlarni tahlil qilish, avtomatlashtirish skriptlari, sun’iy intellekt va ilmiy hisob-kitoblarda keng qo‘llaniladi.',
          en: 'Python is a versatile programming language known for clean, readable syntax. It is widely used in web backends, automation scripts, data analysis, and artificial intelligence.',
          ru: 'Python — универсальный язык программирования с понятным синтаксисом. Он применяется в веб-разработке, автоматизации, анализе данных и задачах искусственного интеллекта.'
        },
        image: 'images/blog-python.jpg',
        fallback: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b5',
        title: {
          uz: 'Sun’iy intellekt haqida',
          en: 'About Artificial Intelligence',
          ru: 'Об искусственном интеллекте'
        },
        excerpt: {
          uz: 'Sun’iy intellekt qanday ishlaydi, ma’lumotlarning o‘rni va amaliy loyihalardagi imkoniyatlari.',
          en: 'How AI systems learn from patterns in data and where practical AI tools create real value.',
          ru: 'Как работают системы ИИ, какую роль играют данные и где они приносят пользу на практике.'
        },
        content: {
          uz: 'Sun’iy intellekt tizimlari katta hajmdagi ma’lumotlardagi qonuniyatlarni aniqlash, matn/tasvir/tahlil vazifalarini yengillashtirish va qaror qabul qilishga ko‘maklashish uchun qo‘llaniladi. Natija sifati ko‘p jihatdan toza ma’lumotlar va to‘g‘ri qo‘yilgan vazifaga bog‘liq.',
          en: 'Artificial intelligence systems identify patterns in data to assist with text, vision, analytics, and workflow automation. Reliable results depend heavily on clean data and well-defined problem statements.',
          ru: 'Системы искусственного интеллекта находят закономерности в данных и помогают в аналитике, работе с текстом и автоматизации. Качество результата во многом зависит от данных и постановки задачи.'
        },
        image: 'images/blog-ai.jpg',
        fallback: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b6',
        title: {
          uz: 'IT sohasida ish topish',
          en: 'Finding a Job in Tech',
          ru: 'Как найти работу в IT'
        },
        excerpt: {
          uz: 'Portfolio, GitHub loyihalari, rezyume va texnik suhbatga tayyorgarlik bo‘yicha amaliy maslahatlar.',
          en: 'Practical advice on building a portfolio, GitHub projects, a clear resume, and interview readiness.',
          ru: 'Практические советы по портфолио, проектам на GitHub, резюме и подготовке к собеседованиям.'
        },
        content: {
          uz: 'Ish beruvchilar ko‘pincha nomzodning mustaqil bajargan loyihalari, kodni tushuntira olishi va asosiy tushunchalarni bilishiga e’tibor beradi. GitHub’da tartibli loyihalar yuritish, rezyumeni aniq yozish va suhbat savollarini mashq qilish muvaffaqiyat ehtimolini oshiradi.',
          en: 'Employers look for projects you built and can explain clearly, along with solid fundamentals. Maintaining clean GitHub repositories, writing a focused resume, and practicing interview questions improve your chances.',
          ru: 'Работодатели обращают внимание на самостоятельные проекты, умение объяснить код и знание базы. Аккуратный GitHub, понятное резюме и практика собеседований повышают шансы на успех.'
        },
        image: 'images/blog-career.jpg',
        fallback: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80'
      }
    ];
  
    /* ------------------------------------------------------------------------
       7. FAQ — SAVOL-JAVOB MA'LUMOTLARI
       ------------------------------------------------------------------------ */
    const FAQ_DATA = [
      {
        q: {
          uz: 'Dasturlashni o‘rganish uchun avvaldan kuchli bilim bo‘lishi shartmi?',
          en: 'Do I need prior coding experience before starting?',
          ru: 'Нужен ли опыт программирования перед началом обучения?'
        },
        a: {
          uz: 'Yo‘q. Boshlang‘ich darajadagi kurslar noldan boshlanadi — asosiy kompyuter ko‘nikmalari va o‘rganish istagi kifoya.',
          en: 'No. Beginner tracks start from the basics—fundamental computer familiarity and steady practice are enough.',
          ru: 'Нет. Курсы начального уровня начинаются с основ — достаточно базовых навыков работы за ПК и регулярности.'
        }
      },
      {
        q: {
          uz: 'Bepul konsultatsiyada nimalar muhokama qilinadi?',
          en: 'What is covered during a free consultation?',
          ru: 'Что обсуждается на бесплатной консультации?'
        },
        a: {
          uz: 'Maqsadingiz, bo‘sh vaqtingiz va qiziqishingiz asosida mos kurs yo‘nalishi, o‘quv rejasi va boshlash tartibi tushuntiriladi.',
          en: 'We help match a course track to your goals, schedule, and interests and explain how classes are structured.',
          ru: 'Подбираем подходящий курс под ваши цели, график и интересы, а также рассказываем о формате занятий.'
        }
      },
      {
        q: {
          uz: 'Kurs davomida amaliy loyihalar qilinadimi?',
          en: 'Will I build practical projects during the course?',
          ru: 'Будут ли практические проекты во время курса?'
        },
        a: {
          uz: 'Ha, o‘quv jarayonida mavzularga mos amaliy topshiriqlar va yakuniy loyihalar bajariladi.',
          en: 'Yes, modules include practical exercises and capstone projects to demonstrate your skills.',
          ru: 'Да, в рамках модулей выполняются практические задания и итоговые проекты.'
        }
      },
      {
        q: {
          uz: 'Saytdagi formalar va akkauntlar qanday ishlaydi?',
          en: 'How do the forms and accounts on this demo site work?',
          ru: 'Как работают формы и аккаунты в этой демо-версии сайта?'
        },
        a: {
          uz: 'Ushbu veb-sayt demo rejimda ishlaydi: ro‘yxatdan o‘tish, kirish, konsultatsiya va aloqa ma’lumotlari brauzer localStorage xotirasida saqlanadi; real server va to‘lovlar uchun backend API ulanadi.',
          en: 'This site runs in demo mode using browser localStorage for sign-up, login, consultation, and contact forms; a backend API is required for production accounts, persistence, and payments.',
          ru: 'Сайт работает в демо-режиме: данные регистрации, входа, консультации и формы обратной связи сохраняются в localStorage браузера; для продакшена и оплат нужен backend/API.'
        }
      },
      {
        q: {
          uz: 'Til va tun/kun rejimi qayta kirganda saqlanib qoladimi?',
          en: 'Are language and dark/light mode saved across visits?',
          ru: 'Сохраняются ли выбранный язык и тема при повторном открытии?'
        },
        a: {
          uz: 'Ha, tanlangan til (O‘zbek, English, Русский) va rejim (Dark / Light) localStorage orqali saqlanadi.',
          en: 'Yes, both your selected language (UZ, EN, RU) and theme (Dark / Light) persist via localStorage.',
          ru: 'Да, выбранный язык и тема (тёмная или светлая) сохраняются в localStorage.'
        }
      }
    ];
  
    /* ------------------------------------------------------------------------
       8. YORDAMCHI FUNKSIYALAR
       ------------------------------------------------------------------------ */
    function getCurrentLang() {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return TRANSLATIONS[saved] ? saved : 'uz';
    }
  
    function t(key) {
      const lang = getCurrentLang();
      return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.uz[key] || key;
    }
  
    function formatPrice(amount) {
      const lang = getCurrentLang();
      const formatted = Number(amount).toLocaleString('en-US').replace(/,/g, ' ');
      if (lang === 'en') return `${formatted} UZS`;
      if (lang === 'ru') return `${formatted} сум`;
      return `${formatted} so‘m`;
    }
  
    function getLevelLabel(level) {
      const map = {
        beginner: t('filter.levelBeginner'),
        intermediate: t('filter.levelIntermediate'),
        advanced: t('filter.levelAdvanced')
      };
      return map[level] || level;
    }
  
    function findTeacherById(id) {
      return TEACHERS_DATA.find((item) => item.id === id) || TEACHERS_DATA[0];
    }
  
    function findCourseById(id) {
      return COURSES_DATA.find((item) => item.id === id) || null;
    }
  
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }
  
    /* Rasm yuklanmasa buzilgan rasm belgisi chiqmasligi uchun fallback */
    function attachImageFallbackHandler() {
      $(document).on('error', 'img', function () {
        const $img = $(this);
        if ($img.data('fallbackApplied')) return;
        $img.data('fallbackApplied', true);
  
        const fallbackSrc = $img.attr('data-fallback');
        if (fallbackSrc) {
          $img.attr('src', fallbackSrc);
        } else {
          const label = encodeURIComponent($img.attr('alt') || 'META IT SCHOOL');
          $img.attr(
            'src',
            `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%25" stop-color="%232563eb"/><stop offset="100%25" stop-color="%237c3aed"/></linearGradient></defs><rect width="600" height="400" fill="url(%23g)"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="22" font-weight="bold">${label}</text></svg>`
          );
        }
      });
    }
  
    /* ------------------------------------------------------------------------
       9. TUN / KUN REJIMI (DARK / LIGHT MODE + localStorage)
       ------------------------------------------------------------------------ */
    function applyTheme(theme) {
      const validTheme = theme === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', validTheme);
      localStorage.setItem(STORAGE_KEYS.THEME, validTheme);
  
      const $icon = $('#themeIcon');
      if (validTheme === 'dark') {
        $icon.removeClass('bi-moon-stars-fill').addClass('bi-sun-fill');
      } else {
        $icon.removeClass('bi-sun-fill').addClass('bi-moon-stars-fill');
      }
    }
  
    function initThemeToggle() {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
      applyTheme(savedTheme);
  
      $('#themeToggleBtn').on('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  
    /* ------------------------------------------------------------------------
       10. 3 TA TIL (UZ / EN / RU + localStorage)
       ------------------------------------------------------------------------ */
    function applyLanguage(lang) {
      const validLang = TRANSLATIONS[lang] ? lang : 'uz';
      localStorage.setItem(STORAGE_KEYS.LANG, validLang);
      document.documentElement.setAttribute('lang', validLang);
      $('#languageSelect').val(validLang);
  
      $('[data-i18n]').each(function () {
        const key = $(this).attr('data-i18n');
        $(this).text(t(key));
      });
  
      $('[data-i18n-placeholder]').each(function () {
        const key = $(this).attr('data-i18n-placeholder');
        $(this).attr('placeholder', t(key));
      });
  
      populateCourseSelects();
      renderCourses();
      renderTeachers();
      renderStudentProjects();
      renderReviews();
      renderBlog();
      renderFaq();
    }
  
    function initLanguageSelector() {
      const savedLang = getCurrentLang();
      $('#languageSelect').val(savedLang);
  
      $('#languageSelect').on('change', function () {
        applyLanguage($(this).val());
      });
    }
  
    /* ------------------------------------------------------------------------
       11. KURSLAR RENDER, QIDIRUV, FILTR VA SARALASH
       ------------------------------------------------------------------------ */
    function populateCourseSelects() {
      const lang = getCurrentLang();
      const placeholderText =
        lang === 'en' ? 'Choose a course...' : lang === 'ru' ? 'Выберите курс...' : 'Kursni tanlang...';
  
      const optionsHtml =
        `<option value="">${escapeHtml(placeholderText)}</option>` +
        COURSES_DATA.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.title)}</option>`).join('');
  
      const prevReg = $('#regCourseSelect').val();
      const prevConsult = $('#consultCourseSelect').val();
  
      $('#regCourseSelect').html(optionsHtml);
      $('#consultCourseSelect').html(optionsHtml);
  
      if (prevReg) $('#regCourseSelect').val(prevReg);
      if (prevConsult) $('#consultCourseSelect').val(prevConsult);
    }
  
    function getFilteredAndSortedCourses() {
      const query = ($('#courseSearchInput').val() || '').trim().toLowerCase();
      const category = $('#courseCategorySelect').val() || 'all';
      const level = $('#courseLevelSelect').val() || 'all';
      const sortBy = $('#courseSortSelect').val() || 'default';
  
      const filtered = COURSES_DATA.filter((course) => {
        const matchesQuery = !query || course.title.toLowerCase().includes(query);
        const matchesCategory = category === 'all' || course.category === category;
        const matchesLevel = level === 'all' || course.level === level;
        return matchesQuery && matchesCategory && matchesLevel;
      });
  
      if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      }
  
      return filtered;
    }
  
    function renderCourses() {
      const lang = getCurrentLang();
      const list = getFilteredAndSortedCourses();
      const $grid = $('#coursesGrid');
      const $empty = $('#noCoursesMessage');
  
      $('#coursesCountText').text(`${list.length} ${t('filter.countSuffix')}`);
  
      if (list.length === 0) {
        $grid.empty();
        $empty.removeClass('d-none');
        return;
      }
  
      $empty.addClass('d-none');
  
      const cardsHtml = list
        .map((course) => {
          const desc = course.shortDesc[lang] || course.shortDesc.uz;
          const duration = course.duration[lang] || course.duration.uz;
          const levelText = getLevelLabel(course.level);
  
          return `
            <div class="col-sm-6 col-lg-4 col-xl-3">
              <article class="course-card">
                <div class="course-thumb-wrap">
                  <img
                    src="${escapeHtml(course.image)}"
                    alt="${escapeHtml(course.title)}"
                    data-fallback="${escapeHtml(course.fallback)}"
                    loading="lazy"
                  />
                  <span class="course-level-badge">${escapeHtml(levelText)}</span>
                </div>
                <div class="course-card-body">
                  <h3 class="course-title">${escapeHtml(course.title)}</h3>
                  <p class="course-desc">${escapeHtml(desc)}</p>
  
                  <div class="course-meta-list">
                    <span class="course-meta-item">
                      <i class="bi bi-clock"></i>${escapeHtml(duration)}
                    </span>
                    <span class="course-meta-item">
                      <i class="bi bi-bar-chart-fill"></i>${escapeHtml(levelText)}
                    </span>
                  </div>
  
                  <div class="course-price-row">
                    <span class="course-price-label">${escapeHtml(t('course.priceLabel'))}</span>
                    <span class="course-price-value">${escapeHtml(formatPrice(course.price))}</span>
                  </div>
  
                  <div class="d-grid gap-2">
                    <button
                      type="button"
                      class="btn btn-sm btn-outline-meta course-detail-btn"
                      data-course-id="${escapeHtml(course.id)}"
                    >
                      ${escapeHtml(t('course.detailBtn'))}
                    </button>
                    <button
                      type="button"
                      class="btn btn-sm btn-primary-meta course-enroll-btn"
                      data-course-id="${escapeHtml(course.id)}"
                    >
                      ${escapeHtml(t('course.enrollBtn'))}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          `;
        })
        .join('');
  
      $grid.html(cardsHtml);
    }
  
    function initCourseFilters() {
      $('#courseSearchInput').on('input', renderCourses);
      $('#courseCategorySelect, #courseLevelSelect, #courseSortSelect').on('change', renderCourses);
  
      $('#resetFiltersBtn, #emptyResetBtn').on('click', function () {
        $('#courseSearchInput').val('');
        $('#courseCategorySelect').val('all');
        $('#courseLevelSelect').val('all');
        $('#courseSortSelect').val('default');
        renderCourses();
      });
  
      /* Kurs kartochkasidagi tugmalar */
      $(document).on('click', '.course-detail-btn', function () {
        const courseId = $(this).attr('data-course-id');
        openCourseDetailModal(courseId);
      });
  
      $(document).on('click', '.course-enroll-btn', function () {
        const courseId = $(this).attr('data-course-id');
        openRegisterWithCourse(courseId);
      });
  
      /* Footer'dagi mashhur kurs havolalari */
      $(document).on('click', '.footer-course-jump', function () {
        const searchName = $(this).attr('data-course-search') || '';
        $('#courseCategorySelect').val('all');
        $('#courseLevelSelect').val('all');
        $('#courseSortSelect').val('default');
        $('#courseSearchInput').val(searchName);
        renderCourses();
      });
    }
  
    /* ------------------------------------------------------------------------
       12. KURS BATAFSIL MODAL VA RO'YXATDAN O'TISHGA O'TISH
       ------------------------------------------------------------------------ */
    function openCourseDetailModal(courseId) {
      const course = findCourseById(courseId);
      if (!course) return;
  
      const lang = getCurrentLang();
      const teacher = findTeacherById(course.teacherId);
      const desc = course.shortDesc[lang] || course.shortDesc.uz;
      const duration = course.duration[lang] || course.duration.uz;
      const levelText = getLevelLabel(course.level);
      const syllabus = course.syllabus[lang] || course.syllabus.uz;
      const topics = course.topics[lang] || course.topics.uz;
      const teacherSpec = teacher.specialty[lang] || teacher.specialty.uz;
      const teacherExp = teacher.experience[lang] || teacher.experience.uz;
      const teacherBio = teacher.bio[lang] || teacher.bio.uz;
  
      $('#courseDetailModalLabel').text(course.title);
      $('#modalEnrollCourseBtn').attr('data-course-id', course.id);
  
      const html = `
        <div class="row g-4 align-items-center mb-4">
          <div class="col-md-5">
            <div class="rounded-3 overflow-hidden border" style="height: 200px;">
              <img
                src="${escapeHtml(course.image)}"
                alt="${escapeHtml(course.title)}"
                data-fallback="${escapeHtml(course.fallback)}"
                class="w-100 h-100 object-fit-cover"
              />
            </div>
          </div>
          <div class="col-md-7">
            <p class="mb-3">${escapeHtml(desc)}</p>
            <div class="row g-2 small">
              <div class="col-6">
                <div class="p-2 rounded-3 border">
                  <div class="opacity-75">${escapeHtml(t('course.durationLabel'))}</div>
                  <div class="fw-bold">${escapeHtml(duration)}</div>
                </div>
              </div>
              <div class="col-6">
                <div class="p-2 rounded-3 border">
                  <div class="opacity-75">${escapeHtml(t('course.levelLabel'))}</div>
                  <div class="fw-bold">${escapeHtml(levelText)}</div>
                </div>
              </div>
              <div class="col-12">
                <div class="p-2 rounded-3 border">
                  <div class="opacity-75">${escapeHtml(t('course.priceLabel'))}</div>
                  <div class="fw-bold fs-6">${escapeHtml(formatPrice(course.price))}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <div class="row g-4 mb-4">
          <div class="col-md-6">
            <h6 class="fw-bold mb-2"><i class="bi bi-journal-code me-1"></i>${escapeHtml(t('course.syllabusHeading'))}</h6>
            <ul class="syllabus-list">
              ${syllabus.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
          <div class="col-md-6">
            <h6 class="fw-bold mb-2"><i class="bi bi-tags me-1"></i>${escapeHtml(t('course.topicsHeading'))}</h6>
            <div class="d-flex flex-wrap gap-2">
              ${topics.map((topic) => `<span class="badge rounded-pill text-bg-primary">${escapeHtml(topic)}</span>`).join('')}
            </div>
          </div>
        </div>
  
        <div class="p-3 rounded-3 border d-flex align-items-center gap-3">
          <img
            src="${escapeHtml(teacher.image)}"
            alt="${escapeHtml(teacher.name)}"
            data-fallback="${escapeHtml(teacher.fallback)}"
            class="rounded-circle object-fit-cover object-top"
            style="width: 60px; height: 60px;"
          />
          <div>
            <div class="small opacity-75 fw-semibold">${escapeHtml(t('course.teacherHeading'))}</div>
            <div class="fw-bold">${escapeHtml(teacher.name)} — <span class="fw-normal">${escapeHtml(teacherSpec)} (${escapeHtml(teacherExp)})</span></div>
            <div class="small opacity-75">${escapeHtml(teacherBio)}</div>
          </div>
        </div>
      `;
  
      $('#courseDetailModalBody').html(html);
  
      const detailModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('courseDetailModal'));
      detailModal.show();
    }
  
    function openRegisterWithCourse(courseId) {
      populateCourseSelects();
      if (courseId) {
        $('#regCourseSelect').val(courseId);
      }
      $('#registerAlert').addClass('d-none');
      $('#registerForm').removeClass('was-validated');
  
      const detailEl = document.getElementById('courseDetailModal');
      const detailInstance = bootstrap.Modal.getInstance(detailEl);
      if (detailInstance) {
        detailInstance.hide();
      }
  
      const regModal = bootstrap.Modal.getOrCreateInstance(document.getElementById('registerModal'));
      regModal.show();
    }
  
    /* ------------------------------------------------------------------------
       13. USTOZLAR, LOYIHALAR, FIKRLAR, BLOG VA FAQ RENDER
       ------------------------------------------------------------------------ */
    function renderTeachers() {
      const lang = getCurrentLang();
      const html = TEACHERS_DATA.map((teacher) => {
        const spec = teacher.specialty[lang] || teacher.specialty.uz;
        const exp = teacher.experience[lang] || teacher.experience.uz;
        const bio = teacher.bio[lang] || teacher.bio.uz;
  
        return `
          <div class="col-sm-6 col-lg-3">
            <article class="teacher-card">
              <div class="teacher-avatar-wrap">
                <img
                  src="${escapeHtml(teacher.image)}"
                  alt="${escapeHtml(teacher.name)}"
                  data-fallback="${escapeHtml(teacher.fallback)}"
                  loading="lazy"
                />
              </div>
              <div class="teacher-card-body">
                <h3 class="teacher-name">${escapeHtml(teacher.name)}</h3>
                <div class="teacher-specialty">${escapeHtml(spec)}</div>
                <div class="teacher-exp"><i class="bi bi-award me-1"></i>${escapeHtml(exp)}</div>
                <p class="teacher-bio">${escapeHtml(bio)}</p>
              </div>
            </article>
          </div>
        `;
      }).join('');
  
      $('#teachersGrid').html(html);
    }
  
    function renderStudentProjects() {
      const lang = getCurrentLang();
      const html = STUDENT_PROJECTS_DATA.map((proj) => {
        const title = proj.title[lang] || proj.title.uz;
        const desc = proj.desc[lang] || proj.desc.uz;
  
        return `
          <div class="col-md-4">
            <article class="project-card">
              <div class="project-img-wrap">
                <img
                  src="${escapeHtml(proj.image)}"
                  alt="${escapeHtml(title)}"
                  data-fallback="${escapeHtml(proj.fallback)}"
                  loading="lazy"
                />
              </div>
              <div class="p-3">
                <div class="small fw-semibold text-info mb-1">${escapeHtml(proj.course)}</div>
                <h4 class="h6 fw-bold mb-1">${escapeHtml(title)}</h4>
                <p class="small opacity-75 mb-0">${escapeHtml(desc)}</p>
              </div>
            </article>
          </div>
        `;
      }).join('');
  
      $('#studentProjectsGrid').html(html);
    }
  
    function renderReviews() {
      const lang = getCurrentLang();
      const html = REVIEWS_DATA.map((rev) => {
        const comment = rev.comment[lang] || rev.comment.uz;
        const starsHtml = Array.from({ length: 5 }, (_, idx) =>
          idx < rev.rating ? '<i class="bi bi-star-fill"></i>' : '<i class="bi bi-star"></i>'
        ).join('');
  
        return `
          <div class="col-md-6 col-lg-4">
            <article class="review-card">
              <div class="d-flex align-items-center justify-content-between gap-3 mb-3">
                <div class="d-flex align-items-center gap-3">
                  <img
                    src="${escapeHtml(rev.image)}"
                    alt="${escapeHtml(rev.name)}"
                    data-fallback="${escapeHtml(rev.fallback)}"
                    class="review-avatar"
                    loading="lazy"
                  />
                  <div>
                    <h3 class="h6 fw-bold mb-0">${escapeHtml(rev.name)}</h3>
                    <div class="small opacity-75">${escapeHtml(rev.course)}</div>
                  </div>
                </div>
                <div class="review-stars" aria-label="Rating: ${rev.rating} out of 5">${starsHtml}</div>
              </div>
              <p class="review-quote">“${escapeHtml(comment)}”</p>
            </article>
          </div>
        `;
      }).join('');
  
      $('#reviewsGrid').html(html);
    }
  
    function renderBlog() {
      const lang = getCurrentLang();
      const html = BLOG_DATA.map((post) => {
        const title = post.title[lang] || post.title.uz;
        const excerpt = post.excerpt[lang] || post.excerpt.uz;
  
        return `
          <div class="col-md-6 col-lg-4">
            <article class="blog-card">
              <div class="blog-thumb-wrap">
                <img
                  src="${escapeHtml(post.image)}"
                  alt="${escapeHtml(title)}"
                  data-fallback="${escapeHtml(post.fallback)}"
                  loading="lazy"
                />
              </div>
              <div class="blog-card-body">
                <h3 class="blog-title">${escapeHtml(title)}</h3>
                <p class="blog-excerpt">${escapeHtml(excerpt)}</p>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-meta blog-read-btn mt-auto align-self-start"
                  data-blog-id="${escapeHtml(post.id)}"
                >
                  ${escapeHtml(t('blog.readMore'))}
                </button>
              </div>
            </article>
          </div>
        `;
      }).join('');
  
      $('#blogGrid').html(html);
    }
  
    function initBlogModal() {
      $(document).on('click', '.blog-read-btn', function () {
        const id = $(this).attr('data-blog-id');
        const post = BLOG_DATA.find((item) => item.id === id);
        if (!post) return;
  
        const lang = getCurrentLang();
        const title = post.title[lang] || post.title.uz;
        const content = post.content[lang] || post.content.uz;
  
        $('#blogDetailModalLabel').text(title);
        $('#blogDetailModalBody').html(`
          <div class="rounded-3 overflow-hidden mb-3" style="max-height: 280px;">
            <img
              src="${escapeHtml(post.image)}"
              alt="${escapeHtml(title)}"
              data-fallback="${escapeHtml(post.fallback)}"
              class="w-100 h-100 object-fit-cover"
            />
          </div>
          <p class="mb-0" style="line-height: 1.75;">${escapeHtml(content)}</p>
        `);
  
        const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('blogDetailModal'));
        modal.show();
      });
    }
  
    function renderFaq() {
      const lang = getCurrentLang();
      const html = FAQ_DATA.map((item, idx) => {
        const q = item.q[lang] || item.q.uz;
        const a = item.a[lang] || item.a.uz;
        const collapseId = `faqCollapse${idx}`;
        const headingId = `faqHeading${idx}`;
  
        return `
          <div class="accordion-item">
            <h3 class="accordion-header" id="${headingId}">
              <button
                class="accordion-button ${idx === 0 ? '' : 'collapsed'}"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#${collapseId}"
                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                aria-controls="${collapseId}"
              >
                ${escapeHtml(q)}
              </button>
            </h3>
            <div
              id="${collapseId}"
              class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}"
              aria-labelledby="${headingId}"
              data-bs-parent="#faqAccordion"
            >
              <div class="accordion-body">${escapeHtml(a)}</div>
            </div>
          </div>
        `;
      }).join('');
  
      $('#faqAccordion').html(html);
    }
  
    /* ------------------------------------------------------------------------
       14. FORMALAR VALIDATSIYASI VA DEMO SAQLASH (localStorage)
       ------------------------------------------------------------------------ */
    function isValidEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val).trim());
    }
  
    function isValidPhone(val) {
      const digitsOnly = String(val).replace(/\D/g, '');
      return digitsOnly.length >= 9;
    }
  
    function readJsonStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    }
  
    function writeJsonStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        // Storage kvotasi to'lgan holatda xatolik chiqarmaslik
      }
    }
  
    function initFormsAndModals() {
      $('#modalEnrollCourseBtn').on('click', function () {
        const courseId = $(this).attr('data-course-id');
        openRegisterWithCourse(courseId);
      });
  
      $('#switchToLoginBtn').on('click', function () {
        bootstrap.Modal.getInstance(document.getElementById('registerModal'))?.hide();
        $('#loginAlert').addClass('d-none');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).show();
      });
  
      $('#switchToRegisterBtn').on('click', function () {
        bootstrap.Modal.getInstance(document.getElementById('loginModal'))?.hide();
        $('#registerAlert').addClass('d-none');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('registerModal')).show();
      });
  
      /* Parolni ko'rsatish / yashirish */
      $('#toggleLoginPasswordBtn').on('click', function () {
        const $input = $('#loginPassword');
        const $icon = $('#loginPasswordIcon');
        const isPassword = $input.attr('type') === 'password';
        $input.attr('type', isPassword ? 'text' : 'password');
        $icon.toggleClass('bi-eye bi-eye-slash');
      });
  
      /* RO'YXATDAN O'TISH FORMASI */
      $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#registerAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const firstName = ($('#regFirstName').val() || '').trim();
        const lastName = ($('#regLastName').val() || '').trim();
        const phone = ($('#regPhone').val() || '').trim();
        const email = ($('#regEmail').val() || '').trim();
        const password = $('#regPassword').val() || '';
        const passwordConfirm = $('#regPasswordConfirm').val() || '';
        const courseId = $('#regCourseSelect').val() || '';
  
        const errors = [];
        if (!firstName) errors.push(t('validation.firstNameRequired'));
        if (!lastName) errors.push(t('validation.lastNameRequired'));
        if (!isValidPhone(phone)) errors.push(t('validation.phoneInvalid'));
        if (!isValidEmail(email)) errors.push(t('validation.emailInvalid'));
        if (password.length < 6) errors.push(t('validation.passwordMin'));
        if (password !== passwordConfirm) errors.push(t('validation.passwordMismatch'));
        if (!courseId) errors.push(t('validation.courseRequired'));
  
        $form.addClass('was-validated');
  
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const users = readJsonStorage(STORAGE_KEYS.USERS, []);
        const courseObj = findCourseById(courseId);
  
        users.push({
          firstName,
          lastName,
          phone,
          email,
          password,
          courseId,
          courseTitle: courseObj ? courseObj.title : courseId,
          createdAt: new Date().toISOString()
        });
  
        writeJsonStorage(STORAGE_KEYS.USERS, users);
        writeJsonStorage(STORAGE_KEYS.SESSION, { firstName, lastName, email, phone, courseId });
  
        $alert.addClass('alert-success').text(t('reg.success')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* LOGIN / KIRISH FORMASI */
      $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#loginAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const identifier = ($('#loginIdentifier').val() || '').trim().toLowerCase();
        const password = $('#loginPassword').val() || '';
  
        const errors = [];
        if (!identifier) errors.push(t('validation.identifierRequired'));
        if (!password) errors.push(t('validation.passwordRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const users = readJsonStorage(STORAGE_KEYS.USERS, []);
        const matchedUser = users.find((u) => {
          const emailMatch = (u.email || '').toLowerCase() === identifier;
          const phoneMatch = (u.phone || '').replace(/\D/g, '') === identifier.replace(/\D/g, '') && identifier.replace(/\D/g, '').length >= 9;
          return (emailMatch || phoneMatch) && u.password === password;
        });
  
        if (!matchedUser) {
          $alert.addClass('alert-danger').text(t('login.notFound')).removeClass('d-none');
          return;
        }
  
        writeJsonStorage(STORAGE_KEYS.SESSION, {
          firstName: matchedUser.firstName,
          lastName: matchedUser.lastName,
          email: matchedUser.email
        });
  
        $alert
          .addClass('alert-success')
          .text(`${t('login.success')} ${matchedUser.firstName} ${matchedUser.lastName}!`)
          .removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* BEPUL KONSULTATSIYA FORMASI */
      $('#consultationForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#consultationAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const name = ($('#consultName').val() || '').trim();
        const phone = ($('#consultPhone').val() || '').trim();
        const courseId = $('#consultCourseSelect').val() || '';
        const time = ($('#consultTime').val() || '').trim();
  
        const errors = [];
        if (!name) errors.push(t('validation.nameRequired'));
        if (!isValidPhone(phone)) errors.push(t('validation.phoneInvalid'));
        if (!courseId) errors.push(t('validation.courseRequired'));
        if (!time) errors.push(t('validation.timeRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const list = readJsonStorage(STORAGE_KEYS.CONSULTATIONS, []);
        const courseObj = findCourseById(courseId);
        list.push({
          name,
          phone,
          courseId,
          courseTitle: courseObj ? courseObj.title : courseId,
          preferredTime: time,
          createdAt: new Date().toISOString()
        });
        writeJsonStorage(STORAGE_KEYS.CONSULTATIONS, list);
  
        $alert.addClass('alert-success').text(t('consult.success')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* ALOQA FORMASI */
      $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#contactFormAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const name = ($('#contactName').val() || '').trim();
        const email = ($('#contactEmail').val() || '').trim();
        const message = ($('#contactMessage').val() || '').trim();
  
        const errors = [];
        if (!name) errors.push(t('validation.nameRequired'));
        if (!isValidEmail(email)) errors.push(t('validation.emailInvalid'));
        if (!message) errors.push(t('validation.messageRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const messages = readJsonStorage(STORAGE_KEYS.CONTACTS, []);
        messages.push({
          name,
          email,
          message,
          createdAt: new Date().toISOString()
        });
        writeJsonStorage(STORAGE_KEYS.CONTACTS, messages);
  
        $alert.addClass('alert-success').text(t('contact.success')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
    }
  
    /* ------------------------------------------------------------------------
       15. NAVBAR HARAKATLANISHI VA MOBIL MENYU YOPILISHI
       ------------------------------------------------------------------------ */
    function initNavbarNavigation() {
      $('.meta-nav-link').on('click', function () {
        $('.meta-nav-link').removeClass('active');
        $(this).addClass('active');
  
        const $collapse = $('#metaNavbarContent');
        if ($collapse.hasClass('show')) {
          bootstrap.Collapse.getOrCreateInstance($collapse[0]).hide();
        }
      });
  
      $(window).on('scroll', function () {
        const scrollPos = $(window).scrollTop() + 130;
        $('section[id]').each(function () {
          const $sec = $(this);
          const top = $sec.offset().top;
          const bottom = top + $sec.outerHeight();
          const id = $sec.attr('id');
  
          if (scrollPos >= top && scrollPos < bottom) {
            $('.meta-nav-link').removeClass('active');
            $(`.meta-nav-link[href="#${id}"]`).addClass('active');
          }
        });
      });
    }
  
    /* ------------------------------------------------------------------------
       16. ISHGA TUSHIRISH
       ------------------------------------------------------------------------ */
    $(document).ready(function () {
      attachImageFallbackHandler();
      initThemeToggle();
      initLanguageSelector();
      initCourseFilters();
      initBlogModal();
      initFormsAndModals();
      initNavbarNavigation();
      applyLanguage(getCurrentLang());
    });
  })(jQuery);