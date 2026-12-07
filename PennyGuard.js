const translations = {
  uz: {
    languageLabel: "Til", dashboardHeading: "Moliyaviy holatingiz", tagline: "Kundalik xarajatlaringizni tushunarli boshqaring.",
    darkMode: "Tungi rejim", lightMode: "Yorug‘ rejim",
    switchToDark: "Tungi rejimga o‘tish", switchToLight: "Yorug‘ rejimga o‘tish",
    mainNavLabel: "Asosiy menyu", navDashboard: "Bosh sahifa", navExpenses: "Xarajatlar",
    navBudget: "Byudjet", navReports: "Hisobotlar", navAbout: "Biz haqimizda", navProfile: "Profil va sozlamalar",
    dashboardSectionEyebrow: "BUGUNGI HOLAT", dashboardSectionDescription: "Xarajatlaringiz va rejalaringizni bir joyda kuzating.",
    quickAddExpense: "+ Xarajat kiritish", reportsEyebrow: "TAHLIL VA NATIJALAR",
    reportsPageTitle: "Hisobotlar", reportsPageDescription: "Xarajatlaringizni davr va kategoriya bo‘yicha tahlil qiling.",
    expensesEyebrow: "KUNDALIK NAZORAT", expensesPageTitle: "Xarajatlar",
    expensesPageDescription: "Yangi xarajat kiriting va oldingilarini boshqaring.",
    budgetEyebrow: "REJALASHTIRISH", budgetPageTitle: "Byudjet",
    budgetPageDescription: "Oylik pulingizni belgilang va kategoriyalar bo‘yicha taqsimlang.",
    budgetSetupTitle: "Oylik reja", budgetSetupDescription: "Limit va kategoriya rejalari shu qurilmada saqlanadi.",
    budgetMonthLabel: "Oy", availableMoneyLabel: "Shu oy uchun ajratilgan pul",
    saveBudget: "Byudjetni saqlash", budgetPlannedLabel: "Rejalashtirilgan pul",
    budgetSpentLabel: "Shu oy sarflandi", budgetRemainingLabel: "Qolgan pul",
    budgetUnassignedLabel: "Taqsimlanmagan pul", budgetProgressLabel: "Oylik byudjet sarfi",
    budgetEnterAmount: "Oylik pul miqdorini kiriting, PennyGuard sarf va qoldiqni hisoblaydi.",
    budgetUsedMessage: "Umumiy limitning {percent}% sarflandi.",
    budgetNearMessage: "Diqqat: umumiy limitning {percent}% sarflandi. Qolgan pul: {amount}.",
    budgetExceededMessage: "Oylik limitdan {amount} ko‘p sarflandi.",
    categoryNearMessage: "Limitga yaqin", categoryExceededMessage: "Limitdan oshdi",
    unallocatedMessage: "Kategoriyalarga ajratilmagan pul: {amount}.",
    allocationExceededMessage: "Kategoriya limitlari umumiy byudjetdan {amount} ga oshdi.",
    categoryBudgetTitle: "Kategoriya limitlari",
    categoryBudgetDescription: "Har bir kategoriyaga qancha sarflashni rejalayotganingizni belgilang.",
    categoryLimitLabel: "Kategoriya limiti", saveCategoryLimit: "Limitni saqlash",
    chooseBudgetCategory: "Kategoriyani tanlang", budgetAmountError: "Musbat butun summa kiriting.",
    budgetAmountPlaceholder: "Masalan: 3000000", categoryLimitPlaceholder: "Masalan: 500000",
    categoryLimitError: "Kategoriya va musbat limitni tanlang.", noCategoryBudgets: "Hali kategoriya limitlari kiritilmagan.",
    customCategoryLabel: "Yangi kategoriya", customCategoryPlaceholder: "Masalan: Kiyim-kechak",
    addCustomCategory: "Kategoriya qo‘shish", customCategoryError: "Kategoriya nomini kiriting.",
    duplicateCategoryError: "Bu kategoriya allaqachon mavjud.",
    manageCategoriesTitle: "O‘z kategoriyalarim", noCustomCategories: "Hali shaxsiy kategoriya qo‘shilmagan.",
    editCategory: "Nomini o‘zgartirish", deleteCategory: "O‘chirish", saveCategory: "Saqlash", cancelEdit: "Bekor qilish",
    categoryNamePrompt: "Yangi kategoriya nomi", categoryDeleteConfirm: "Kategoriyani o‘chirasizmi? Eski xarajatlar ‘Boshqa’ga o‘tkaziladi, shu kategoriya limitlari olib tashlanadi.",
    profileEyebrow: "SHAXSIY SOZLAMALAR", profilePageTitle: "Profil va sozlamalar",
    profilePageDescription: "PennyGuard ko‘rinishini va profilingizni o‘zingizga moslang.",
    profileDetailsTitle: "Profil ma’lumotlari", profileNameLabel: "Ismingiz",
    profileNamePlaceholder: "Masalan: Ali", saveProfile: "Profilni saqlash",
    profilePhotoTitle: "Profil rasmi", profilePhotoHint: "Rasm faqat shu brauzerda saqlanadi.",
    choosePhoto: "Rasm tanlash", removePhoto: "Rasmni olib tashlash",
    avatarButtonLabel: "Profil rasmini tanlash", photoError: "8 MB gacha bo‘lgan PNG, JPG yoki WebP rasm tanlang.",
    profileSaved: "Profil saqlandi.", aboutTitle: "PennyGuard haqida",
    aboutDescription: "PennyGuard kundalik xarajatlarni qayd etish, oylik pulni rejalashtirish va sarflarni tushunishga yordam beradigan shaxsiy moliya loyihasi.",
    aboutHowItWorks: "Xarajatlaringizni sana va kategoriya bilan kiriting. PennyGuard jami sarf, byudjet qoldig‘i va hisobotlarni hisoblaydi.",
    aboutEyebrow: "PENNYGUARD · SHAXSIY MOLIYA TIZIMI",
    aboutHeroTitle: "Pulning har biri bir maqsadga.",
    aboutHeroText: "Mayda xarajatlar ham qayerga ketayotganini bilsang, tanlov o‘zingda. PennyGuard kundalik sarfni ko‘rinarli, rejalashni esa yengil qiladi.",
    aboutHeroAction: "Rejangni ko‘r", aboutStoryEyebrow: "G‘OYA",
    aboutStoryTitle: "Nazorat aybdor qilish uchun emas.",
    aboutStoryText: "Pul qayerga ketayotganini ko‘rish — o‘zingni cheklash degani emas. Bu keyingi qarorni ongli tanlash uchun kerak. PennyGuard xarajatlarni qayd etadi, byudjetni hisoblaydi va umumiy manzarani ko‘rsatadi.",
    aboutPrincipleOneTitle: "Aniqlik", aboutPrincipleOneText: "Xarajat, kategoriya va davr — hammasi bir qarashda.",
    aboutPrincipleTwoTitle: "O‘zing boshqar", aboutPrincipleTwoText: "Oylik reja va kategoriya limitlarini o‘zing belgilaysan.",
    aboutPrincipleThreeTitle: "Avval maxfiylik", aboutPrincipleThreeText: "Hozirgi beta’da ma’lumotlar shu brauzerda qoladi.",
    aboutCreditsEyebrow: "KREATIV KREDIT", aboutCreditsTitle: "Aql bilan qurilgan. Ozgina fantastika bilan.",
    aboutCreditsText: "PennyGuard hikoyasini Tony Stark va uning AI yordamchisi J.A.R.V.I.S. bilan tasavvur qil. Moliyaviy tartibga ham biroz superqahramoncha yondashuv yarashadi.",
    aboutAuthorRole: "KONSEPT MUALLIFI", aboutAiRole: "AI HAMKOR",
    aboutFictionNote: "Tony Stark va J.A.R.V.I.S. — badiiy obrazlar; bu kreditlar PennyGuard’ning fantastik konsept uslubi uchun.",
    appearanceSettingsTitle: "Ko‘rinish va til", themeSettingLabel: "Rang rejimi",
    privacyNote: "Ma’lumotlar shu brauzerda saqlanadi", summaryLabel: "Xarajatlar ko‘rsatkichlari",
    totalLabel: "Jami xarajat", todayLabel: "Bugungi xarajat", periodTotalLabel: "Tanlangan davr jami",
    averageLabel: "O‘rtacha kunlik", reportTitle: "Hisobot", reportModeLabel: "Hisobot turi:",
    monthMode: "Oy bo‘yicha", rangeMode: "Sana oralig‘i bo‘yicha", monthLabel: "Oyni tanlang:",
    startDateLabel: "Boshlanish sanasi:", endDateLabel: "Tugash sanasi:", showReport: "Hisobotni ko‘rsatish",
    categoryFilterLabel: "Kategoriya bo‘yicha filtrlash", allCategories: "Barchasi",
    categoryTotalsTitle: "Kategoriyalar bo‘yicha", chartTitle: "Xarajatlar diagrammasi",
    chartAria: "Tanlangan davr xarajatlari kategoriyalar diagrammasi", newExpenseTitle: "Yangi xarajat",
    expenseNameLabel: "Xarajat nomi:", expenseNamePlaceholder: "Masalan: Oshxonada tushlik",
    categoryLabel: "Kategoriya", chooseCategory: "Kategoriyani tanlang", amountLabel: "Summa:",
    amountPlaceholder: "Masalan: 20000", dateLabel: "Sana:", addExpense: "Xarajat qo‘shish",
    saveChanges: "O‘zgarishni saqlash", expenseListTitle: "Xarajatlar ro‘yxati",
    feedbackEyebrow: "PENNYGUARD · FIKR SIGNALI", feedbackTitle: "Fikringizni eshitmoqchimiz",
    feedbackPromptDashboard: "Bosh sahifadagi ko‘rsatkichlar pul holatingizni tez tushunishga yordam berdimi?",
    feedbackPromptExpenses: "Xarajat qo‘shish, tahrirlash va o‘chirish jarayoni tushunarlimi?",
    feedbackPromptBudget: "Oylik va kategoriya limitlarini belgilash sizga qulay bo‘ldimi?",
    feedbackPromptReports: "Hisobot, filtr va diagramma xarajatlaringizni tushunishga yordam berdimi?",
    feedbackPromptAbout: "PennyGuard g‘oyasi va dizayni sizda qanday taassurot qoldirdi?",
    feedbackPromptProfile: "Profil, til va ko‘rinish sozlamalarini topish oson bo‘ldimi?",
    feedbackDescription: "Qaysi qismi qulay bo‘ldi yoki nimani yaxshilash kerak? Qisqa fikringiz keyingi versiyani yaxshilashga yordam beradi.",
    feedbackButton: "Fikr bildirish", chartEmpty: "Diagramma uchun xarajat yo‘q.",
    listEmpty: "Tanlangan davrda xarajat topilmadi.", datePrefix: "Sana:", edit: "Tahrirlash",
    delete: "O‘chirish", deleteConfirm: "Bu xarajatni o‘chirishni xohlaysizmi?",
    reportDateError: "Hisobot uchun oy yoki to‘g‘ri sana oralig‘ini tanlang.",
    expenseError: "Xarajat nomi, sana va musbat butun summani kiriting.",
    chartImageLabel: "Kategoriyalar bo‘yicha xarajatlar diagrammasi", chartCenterLabel: "Jami xarajat",
    category: {
      nonushta: ["Nonushta", "Ovqat — nonushta"], tushlik: ["Tushlik", "Ovqat — tushlik"],
      "kechki-ovqat": ["Kechki ovqat", "Ovqat — kechki ovqat"], avtobus: ["Avtobus", "Transport — avtobus"],
      taksi: ["Taksi", "Transport — taksi"], uy: ["Uy-ro‘zg‘or", "Uy-ro‘zg‘or"],
      talim: ["Ta’lim", "Ta’lim"], aloqa: ["Aloqa", "Aloqa"], sogliq: ["Sog‘liq", "Sog‘liq"],
      kiyim: ["Kiyim-kechak", "Kiyim-kechak"],
      boshqa: ["Boshqa", "Boshqa"]
    }
  },
  ru: {
    languageLabel: "Язык", dashboardHeading: "Ваши финансы", tagline: "Управляйте ежедневными расходами проще.",
    darkMode: "Тёмная тема", lightMode: "Светлая тема",
    switchToDark: "Включить тёмную тему", switchToLight: "Включить светлую тему",
    mainNavLabel: "Главное меню", navDashboard: "Главная", navExpenses: "Расходы",
    navBudget: "Бюджет", navReports: "Отчёты", navAbout: "О проекте", navProfile: "Профиль и настройки",
    dashboardSectionEyebrow: "СЕГОДНЯ", dashboardSectionDescription: "Следите за расходами и планами в одном месте.",
    quickAddExpense: "+ Добавить расход", reportsEyebrow: "АНАЛИЗ И РЕЗУЛЬТАТЫ",
    reportsPageTitle: "Отчёты", reportsPageDescription: "Анализируйте расходы по периоду и категории.",
    expensesEyebrow: "ЕЖЕДНЕВНЫЙ КОНТРОЛЬ", expensesPageTitle: "Расходы",
    expensesPageDescription: "Добавляйте новые расходы и управляйте сохранёнными.",
    budgetEyebrow: "ПЛАНИРОВАНИЕ", budgetPageTitle: "Бюджет",
    budgetPageDescription: "Укажите сумму на месяц и распределите её по категориям.",
    budgetSetupTitle: "План на месяц", budgetSetupDescription: "Лимит и планы категорий сохраняются на этом устройстве.",
    budgetMonthLabel: "Месяц", availableMoneyLabel: "Деньги на этот месяц",
    saveBudget: "Сохранить бюджет", budgetPlannedLabel: "Запланировано",
    budgetSpentLabel: "Потрачено за месяц", budgetRemainingLabel: "Осталось",
    budgetUnassignedLabel: "Не распределено", budgetProgressLabel: "Расход месячного бюджета",
    budgetEnterAmount: "Введите сумму на месяц, PennyGuard рассчитает расходы и остаток.",
    budgetUsedMessage: "Потрачено {percent}% общего лимита.",
    budgetNearMessage: "Внимание: использовано {percent}% лимита. Осталось: {amount}.",
    budgetExceededMessage: "Превышение месячного лимита на {amount}.",
    categoryNearMessage: "Лимит почти достигнут", categoryExceededMessage: "Лимит превышен",
    unallocatedMessage: "Не распределено по категориям: {amount}.",
    allocationExceededMessage: "Лимиты категорий превышают общий бюджет на {amount}.",
    categoryBudgetTitle: "Лимиты категорий",
    categoryBudgetDescription: "Укажите планируемый лимит расходов для каждой категории.",
    categoryLimitLabel: "Лимит категории", saveCategoryLimit: "Сохранить лимит",
    chooseBudgetCategory: "Выберите категорию", budgetAmountError: "Введите положительную целую сумму.",
    budgetAmountPlaceholder: "Например: 3000000", categoryLimitPlaceholder: "Например: 500000",
    categoryLimitError: "Выберите категорию и положительный лимит.", noCategoryBudgets: "Лимиты категорий пока не заданы.",
    customCategoryLabel: "Новая категория", customCategoryPlaceholder: "Например: Одежда",
    addCustomCategory: "Добавить категорию", customCategoryError: "Введите название категории.",
    duplicateCategoryError: "Такая категория уже существует.",
    manageCategoriesTitle: "Мои категории", noCustomCategories: "Пользовательских категорий пока нет.",
    editCategory: "Изменить название", deleteCategory: "Удалить", saveCategory: "Сохранить", cancelEdit: "Отмена",
    categoryNamePrompt: "Новое название категории", categoryDeleteConfirm: "Удалить категорию? Старые расходы будут перенесены в «Другое», лимиты этой категории будут удалены.",
    profileEyebrow: "ЛИЧНЫЕ НАСТРОЙКИ", profilePageTitle: "Профиль и настройки",
    profilePageDescription: "Настройте PennyGuard и профиль под себя.",
    profileDetailsTitle: "Данные профиля", profileNameLabel: "Ваше имя",
    profileNamePlaceholder: "Например: Алексей", saveProfile: "Сохранить профиль",
    profilePhotoTitle: "Фото профиля", profilePhotoHint: "Фото хранится только в этом браузере.",
    choosePhoto: "Выбрать фото", removePhoto: "Удалить фото",
    avatarButtonLabel: "Выбрать фото профиля", photoError: "Выберите PNG, JPG или WebP до 8 МБ.",
    profileSaved: "Профиль сохранён.", aboutTitle: "О PennyGuard",
    aboutDescription: "PennyGuard — проект для учёта повседневных расходов, планирования месячных средств и понимания своих трат.",
    aboutHowItWorks: "Добавляйте расходы с датой и категорией. PennyGuard рассчитает общие траты, остаток бюджета и отчёты.",
    aboutEyebrow: "PENNYGUARD · ЛИЧНАЯ ФИНАНСОВАЯ СИСТЕМА",
    aboutHeroTitle: "У каждой суммы есть цель.",
    aboutHeroText: "Когда видно, куда уходят даже небольшие суммы, выбор остаётся за вами. PennyGuard помогает замечать ежедневные траты и проще планировать бюджет.",
    aboutHeroAction: "Посмотреть план", aboutStoryEyebrow: "ИДЕЯ",
    aboutStoryTitle: "Контроль — не повод себя винить.",
    aboutStoryText: "Понимать, куда уходят деньги, не значит запрещать себе покупки. Это помогает осознанно выбирать следующий шаг. PennyGuard записывает расходы, считает бюджет и показывает общую картину.",
    aboutPrincipleOneTitle: "Ясность", aboutPrincipleOneText: "Расходы, категории и периоды — всё видно с первого взгляда.",
    aboutPrincipleTwoTitle: "Вы управляете", aboutPrincipleTwoText: "Вы сами задаёте месячный план и лимиты категорий.",
    aboutPrincipleThreeTitle: "Приватность прежде всего", aboutPrincipleThreeText: "В текущей бета-версии данные остаются в этом браузере.",
    aboutCreditsEyebrow: "КРЕАТИВНЫЕ ТИТРЫ", aboutCreditsTitle: "Создано с умом и каплей фантастики.",
    aboutCreditsText: "Представьте историю PennyGuard как проект Тони Старка и его ИИ-помощника J.A.R.V.I.S. Финансовому порядку тоже немного не помешает супергеройский подход.",
    aboutAuthorRole: "АВТОР КОНЦЕПТА", aboutAiRole: "ИИ-ПАРТНЁР",
    aboutFictionNote: "Тони Старк и J.A.R.V.I.S. — вымышленные персонажи; эти титры являются частью фантастической концепции PennyGuard.",
    appearanceSettingsTitle: "Внешний вид и язык", themeSettingLabel: "Цветовая тема",
    privacyNote: "Данные хранятся в этом браузере", summaryLabel: "Показатели расходов",
    totalLabel: "Всего расходов", todayLabel: "Расходы за сегодня", periodTotalLabel: "Итого за период",
    averageLabel: "В среднем за день", reportTitle: "Отчёт", reportModeLabel: "Тип отчёта:",
    monthMode: "По месяцу", rangeMode: "По диапазону дат", monthLabel: "Выберите месяц:",
    startDateLabel: "Дата начала:", endDateLabel: "Дата окончания:", showReport: "Показать отчёт",
    categoryFilterLabel: "Фильтр по категории", allCategories: "Все",
    categoryTotalsTitle: "По категориям", chartTitle: "Диаграмма расходов",
    chartAria: "Диаграмма расходов по категориям за выбранный период", newExpenseTitle: "Новый расход",
    expenseNameLabel: "Название расхода:", expenseNamePlaceholder: "Например: Обед в кафе",
    categoryLabel: "Категория", chooseCategory: "Выберите категорию", amountLabel: "Сумма:",
    amountPlaceholder: "Например: 20000", dateLabel: "Дата:", addExpense: "Добавить расход",
    saveChanges: "Сохранить изменения", expenseListTitle: "Список расходов",
    feedbackEyebrow: "PENNYGUARD · СИГНАЛ ОТЗЫВА", feedbackTitle: "Нам важно ваше мнение",
    feedbackPromptDashboard: "Помогают ли показатели на главной быстро понять состояние ваших денег?",
    feedbackPromptExpenses: "Понятно ли добавлять, редактировать и удалять расходы?",
    feedbackPromptBudget: "Удобно ли задавать месячный бюджет и лимиты категорий?",
    feedbackPromptReports: "Помогают ли отчёт, фильтр и диаграмма понять ваши расходы?",
    feedbackPromptAbout: "Какое впечатление оставили идея и дизайн PennyGuard?",
    feedbackPromptProfile: "Легко ли найти настройки профиля, языка и оформления?",
    feedbackDescription: "Что было удобно и что стоит улучшить? Ваш отзыв поможет сделать следующую версию лучше.",
    feedbackButton: "Оставить отзыв", chartEmpty: "Нет расходов для диаграммы.",
    listEmpty: "За выбранный период расходов нет.", datePrefix: "Дата:", edit: "Изменить",
    delete: "Удалить", deleteConfirm: "Вы хотите удалить этот расход?",
    reportDateError: "Выберите месяц или корректный диапазон дат для отчёта.",
    expenseError: "Введите название расхода, дату и положительную целую сумму.",
    chartImageLabel: "Диаграмма расходов по категориям", chartCenterLabel: "Всего расходов",
    category: {
      nonushta: ["Завтрак", "Еда — завтрак"], tushlik: ["Обед", "Еда — обед"],
      "kechki-ovqat": ["Ужин", "Еда — ужин"], avtobus: ["Автобус", "Транспорт — автобус"],
      taksi: ["Такси", "Транспорт — такси"], uy: ["Дом и быт", "Дом и быт"],
      talim: ["Образование", "Образование"], aloqa: ["Связь", "Связь"], sogliq: ["Здоровье", "Здоровье"],
      kiyim: ["Одежда", "Одежда"],
      boshqa: ["Другое", "Другое"]
    }
  },
  en: {
    languageLabel: "Language", dashboardHeading: "Your money overview", tagline: "Manage your daily spending with clarity.",
    darkMode: "Dark mode", lightMode: "Light mode",
    switchToDark: "Switch to dark mode", switchToLight: "Switch to light mode",
    mainNavLabel: "Main menu", navDashboard: "Dashboard", navExpenses: "Expenses",
    navBudget: "Budget", navReports: "Reports", navAbout: "About", navProfile: "Profile & settings",
    dashboardSectionEyebrow: "YOUR OVERVIEW", dashboardSectionDescription: "Keep your spending and plans together in one place.",
    quickAddExpense: "+ Add expense", reportsEyebrow: "ANALYSIS AND INSIGHTS",
    reportsPageTitle: "Reports", reportsPageDescription: "Review your spending by date range and category.",
    expensesEyebrow: "DAILY TRACKING", expensesPageTitle: "Expenses",
    expensesPageDescription: "Add a new expense or manage saved entries.",
    budgetEyebrow: "PLANNING", budgetPageTitle: "Budget",
    budgetPageDescription: "Set your monthly amount and plan it across categories.",
    budgetSetupTitle: "Monthly plan", budgetSetupDescription: "Your monthly limit and category plans stay on this device.",
    budgetMonthLabel: "Month", availableMoneyLabel: "Money available this month",
    saveBudget: "Save budget", budgetPlannedLabel: "Planned amount",
    budgetSpentLabel: "Spent this month", budgetRemainingLabel: "Remaining",
    budgetUnassignedLabel: "Unassigned", budgetProgressLabel: "Monthly budget usage",
    budgetEnterAmount: "Enter your monthly amount; PennyGuard will calculate spending and what remains.",
    budgetUsedMessage: "{percent}% of the overall limit has been spent.",
    budgetNearMessage: "Heads up: {percent}% of the limit is used. Remaining: {amount}.",
    budgetExceededMessage: "Monthly limit exceeded by {amount}.",
    categoryNearMessage: "Approaching limit", categoryExceededMessage: "Limit exceeded",
    unallocatedMessage: "Not assigned to categories: {amount}.",
    allocationExceededMessage: "Category limits exceed the overall budget by {amount}.",
    categoryBudgetTitle: "Category limits",
    categoryBudgetDescription: "Set the amount you plan to spend in each category.",
    categoryLimitLabel: "Category limit", saveCategoryLimit: "Save limit",
    chooseBudgetCategory: "Choose a category", budgetAmountError: "Enter a positive whole amount.",
    budgetAmountPlaceholder: "For example: 3000000", categoryLimitPlaceholder: "For example: 500000",
    categoryLimitError: "Choose a category and a positive limit.", noCategoryBudgets: "No category limits have been set yet.",
    customCategoryLabel: "New category", customCategoryPlaceholder: "For example: Clothing",
    addCustomCategory: "Add category", customCategoryError: "Enter a category name.",
    duplicateCategoryError: "This category already exists.",
    manageCategoriesTitle: "My categories", noCustomCategories: "No custom categories yet.",
    editCategory: "Rename", deleteCategory: "Delete", saveCategory: "Save", cancelEdit: "Cancel",
    categoryNamePrompt: "New category name", categoryDeleteConfirm: "Delete this category? Existing expenses will move to Other, and this category’s limits will be removed.",
    profileEyebrow: "PERSONAL SETTINGS", profilePageTitle: "Profile & settings",
    profilePageDescription: "Personalize PennyGuard and your profile.",
    profileDetailsTitle: "Profile details", profileNameLabel: "Your name",
    profileNamePlaceholder: "For example: Alex", saveProfile: "Save profile",
    profilePhotoTitle: "Profile photo", profilePhotoHint: "The photo is saved only in this browser.",
    choosePhoto: "Choose photo", removePhoto: "Remove photo",
    avatarButtonLabel: "Choose profile photo", photoError: "Choose a PNG, JPG, or WebP image up to 8 MB.",
    profileSaved: "Profile saved.", aboutTitle: "About PennyGuard",
    aboutDescription: "PennyGuard is a personal finance project that helps track daily expenses, plan monthly spending, and understand where money goes.",
    aboutHowItWorks: "Add expenses with a date and category. PennyGuard calculates total spending, remaining budget, and reports.",
    aboutEyebrow: "PENNYGUARD · PERSONAL FINANCE SYSTEM",
    aboutHeroTitle: "Every amount has a purpose.",
    aboutHeroText: "When you can see where even small expenses go, the choice stays yours. PennyGuard makes daily spending visible and planning easier.",
    aboutHeroAction: "See your plan", aboutStoryEyebrow: "THE IDEA",
    aboutStoryTitle: "Awareness without the guilt.",
    aboutStoryText: "Knowing where your money goes is not about denying yourself. It helps you make the next choice with intention. PennyGuard records expenses, tracks your budget, and shows the bigger picture.",
    aboutPrincipleOneTitle: "Clarity", aboutPrincipleOneText: "Expenses, categories, and time periods at a glance.",
    aboutPrincipleTwoTitle: "You stay in control", aboutPrincipleTwoText: "Set your own monthly plan and category limits.",
    aboutPrincipleThreeTitle: "Privacy first", aboutPrincipleThreeText: "In this beta, your data stays in this browser.",
    aboutCreditsEyebrow: "CREATIVE CREDITS", aboutCreditsTitle: "Built with intelligence and a little imagination.",
    aboutCreditsText: "Imagine PennyGuard as a project by Tony Stark and his AI assistant J.A.R.V.I.S. A little superhero thinking can help bring order to everyday spending, too.",
    aboutAuthorRole: "CONCEPT AUTHOR", aboutAiRole: "AI PARTNER",
    aboutFictionNote: "Tony Stark and J.A.R.V.I.S. are fictional characters; these credits are part of PennyGuard’s sci-fi concept.",
    appearanceSettingsTitle: "Appearance and language", themeSettingLabel: "Color theme",
    privacyNote: "Your data stays in this browser", summaryLabel: "Spending overview",
    totalLabel: "Total spending", todayLabel: "Today’s spending", periodTotalLabel: "Selected period total",
    averageLabel: "Daily average", reportTitle: "Report", reportModeLabel: "Report type:",
    monthMode: "By month", rangeMode: "By date range", monthLabel: "Choose month:",
    startDateLabel: "Start date:", endDateLabel: "End date:", showReport: "Show report",
    categoryFilterLabel: "Filter by category", allCategories: "All",
    categoryTotalsTitle: "By category", chartTitle: "Spending chart",
    chartAria: "Spending by category for the selected period", newExpenseTitle: "New expense",
    expenseNameLabel: "Expense name:", expenseNamePlaceholder: "For example: Lunch at a café",
    categoryLabel: "Category", chooseCategory: "Choose a category", amountLabel: "Amount:",
    amountPlaceholder: "For example: 20000", dateLabel: "Date:", addExpense: "Add expense",
    saveChanges: "Save changes", expenseListTitle: "Expense list",
    feedbackEyebrow: "PENNYGUARD · FEEDBACK SIGNAL", feedbackTitle: "We’d love your feedback",
    feedbackPromptDashboard: "Do the dashboard figures help you understand your money at a glance?",
    feedbackPromptExpenses: "Is it clear how to add, edit, and delete an expense?",
    feedbackPromptBudget: "Is it easy to set a monthly budget and category limits?",
    feedbackPromptReports: "Do the report, filters, and chart help you understand your spending?",
    feedbackPromptAbout: "What impression did PennyGuard’s idea and design leave on you?",
    feedbackPromptProfile: "Was it easy to find profile, language, and appearance settings?",
    feedbackDescription: "What felt useful, and what could be better? Your feedback will help improve the next version.",
    feedbackButton: "Share feedback", chartEmpty: "No expenses to show in the chart.",
    listEmpty: "No expenses found for this period.", datePrefix: "Date:", edit: "Edit",
    delete: "Delete", deleteConfirm: "Would you like to delete this expense?",
    reportDateError: "Choose a month or a valid date range for the report.",
    expenseError: "Enter an expense name, date, and a positive whole amount.",
    chartImageLabel: "Spending by category chart", chartCenterLabel: "Total spending",
    category: {
      nonushta: ["Breakfast", "Food — breakfast"], tushlik: ["Lunch", "Food — lunch"],
      "kechki-ovqat": ["Dinner", "Food — dinner"], avtobus: ["Bus", "Transport — bus"],
      taksi: ["Taxi", "Transport — taxi"], uy: ["Home & household", "Home & household"],
      talim: ["Education", "Education"], aloqa: ["Phone & internet", "Phone & internet"],
      sogliq: ["Health", "Health"], kiyim: ["Clothing", "Clothing"], boshqa: ["Other", "Other"]
    }
  }
};

const LANGUAGE_KEY = "pennyguard_v3_language";
const CUSTOM_CATEGORIES_KEY = "pennyguard_v3_custom_categories";
let customCategories = [];
try {
  const savedCustomCategories = JSON.parse(localStorage.getItem(CUSTOM_CATEGORIES_KEY) || "[]");
  if (Array.isArray(savedCustomCategories)) {
    customCategories = savedCustomCategories.filter(function (item) {
      return item && typeof item.id === "string" && item.id.startsWith("custom-") &&
        typeof item.name === "string" && item.name.trim().length > 0;
    });
  }
} catch (error) {
  customCategories = [];
}
const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
let currentLanguage = translations[savedLanguage] ? savedLanguage : "uz";
const languageButtons = document.querySelectorAll(".language-option");
const THEME_KEY = "pennyguard_v3_theme";
const savedTheme = localStorage.getItem(THEME_KEY);
let currentTheme = savedTheme === "dark" ? "dark" : "light";
const themeToggleButtons = document.querySelectorAll(".theme-toggle");

function t(key) {
  return translations[currentLanguage][key];
}

function applyTheme() {
  document.body.dataset.theme = currentTheme;
  const switchToDark = currentTheme === "light";
  themeToggleButtons.forEach(function (button) {
    button.querySelector(".theme-toggle-label").textContent =
      switchToDark ? t("darkMode") : t("lightMode");
    button.setAttribute("aria-label", t(switchToDark ? "switchToDark" : "switchToLight"));
    button.setAttribute("aria-pressed", String(currentTheme === "dark"));
    button.querySelector("[aria-hidden='true']").textContent = switchToDark ? "☾" : "☼";
  });
}

function getCategoryLabel(category, fullLabel = false) {
  const labels = translations[currentLanguage].category[category];
  if (labels) {
    return labels[fullLabel ? 1 : 0];
  }
  const customCategory = customCategories.find(function (item) {
    return item.id === category;
  });
  return customCategory ? customCategory.name : category;
}

function getAllCategoryIds() {
  return Object.keys(translations[currentLanguage].category).concat(
    customCategories.map(function (item) { return item.id; })
  );
}

function populateExpenseCategorySelect() {
  const selectedValue = categorySelect.value;
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.textContent = t("chooseCategory");
  categorySelect.replaceChildren(placeholder);
  getAllCategoryIds().forEach(function (categoryId) {
    const option = document.createElement("option");
    option.value = categoryId;
    option.textContent = getCategoryLabel(categoryId, true);
    categorySelect.appendChild(option);
  });
  categorySelect.value = selectedValue;
  if (!categorySelect.value) {
    placeholder.selected = true;
  }
}

function renderCategoryFilters() {
  categoryFiltersContainer.replaceChildren();
  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "category-filter";
  allButton.dataset.category = "all";
  allButton.textContent = t("allCategories");
  categoryFiltersContainer.appendChild(allButton);
  getAllCategoryIds().forEach(function (categoryId) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category-filter";
    button.dataset.category = categoryId;
    button.textContent = getCategoryLabel(categoryId, true);
    categoryFiltersContainer.appendChild(button);
  });
  const activeButton = categoryFiltersContainer.querySelector('[data-category="' + activeCategory + '"]') || allButton;
  if (activeButton === allButton && activeCategory !== "all") {
    activeCategory = "all";
  }
  categoryFiltersContainer.querySelectorAll(".category-filter").forEach(function (button) {
    const isActive = button === activeButton;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function populateBudgetCategorySelect() {
  if (!budgetCategorySelect) {
    return;
  }

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.disabled = true;
  placeholder.selected = true;
  placeholder.textContent = t("chooseBudgetCategory");
  budgetCategorySelect.replaceChildren(placeholder);

  getAllCategoryIds().forEach(function (categoryId) {
    const option = document.createElement("option");
    option.value = categoryId;
    option.textContent = getCategoryLabel(categoryId, true);
    budgetCategorySelect.appendChild(option);
  });
}

function renderCustomCategoryManager() {
  if (!customCategoryList) return;
  customCategoryList.replaceChildren();
  if (customCategories.length === 0) {
    const empty = document.createElement("p");
    empty.className = "budget-empty";
    empty.textContent = t("noCustomCategories");
    customCategoryList.appendChild(empty);
    return;
  }

  customCategories.forEach(function (category) {
    const row = document.createElement("div");
    row.className = "custom-category-row";
    row.dataset.categoryId = category.id;
    const name = document.createElement("strong");
    name.textContent = category.name;
    const actions = document.createElement("div");
    actions.className = "custom-category-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "secondary-button";
    edit.dataset.action = "edit";
    edit.textContent = t("editCategory");
    edit.setAttribute("aria-label", t("editCategory") + ": " + category.name);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.dataset.action = "delete";
    remove.textContent = t("deleteCategory");
    remove.setAttribute("aria-label", t("deleteCategory") + ": " + category.name);
    actions.append(edit, remove);
    row.append(name, actions);
    customCategoryList.appendChild(row);
  });
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-category]").forEach(function (element) {
    element.textContent = getCategoryLabel(
      element.dataset.i18nCategory,
      element.tagName === "OPTION"
    );
  });
  populateExpenseCategorySelect();
  renderCategoryFilters();
  languageButtons.forEach(function (button) {
    const isActive = button.dataset.language === currentLanguage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  populateBudgetCategorySelect();
  renderCustomCategoryManager();
  applyTheme();
  if (!profileStatus.hidden) {
    profileStatus.textContent = t("profileSaved");
  }
}

const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#expense-name");
const categorySelect = document.querySelector("#expense-category");
const amountInput = document.querySelector("#expense-amount");
const expenseDateInput = document.querySelector("#expense-date");
const submitButton = form.querySelector('button[type="submit"]');
const expenseList = document.querySelector("#expense-list");
const totalAmountElement = document.querySelector("#total-amount");
let editingExpense = null;

const pageViews = document.querySelectorAll("[data-page-view]");
const pageLinks = document.querySelectorAll("[data-page-link]");

function showPageFromHash() {
  const pageId = window.location.hash.slice(1);
  const targetPage = Array.from(pageViews).find(function (page) {
    return page.id === pageId;
  }) || document.querySelector('[data-page-view="dashboard"]');

  pageViews.forEach(function (page) {
    page.hidden = page !== targetPage;
  });
  pageLinks.forEach(function (link) {
    if (link.dataset.pageLink === targetPage.dataset.pageView) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (window.location.hash !== "#" + targetPage.id) {
    history.replaceState(null, "", window.location.pathname + window.location.search + "#" + targetPage.id);
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showPageFromHash);
showPageFromHash();

const budgetMonthInput = document.querySelector("#budget-month");
const monthlyBudgetInput = document.querySelector("#monthly-budget");
const budgetForm = document.querySelector("#budget-form");
const budgetSpentValue = document.querySelector("#budget-spent-value");
const budgetTotalValue = document.querySelector("#budget-total-value");
const budgetRemainingValue = document.querySelector("#budget-remaining-value");
const budgetUnassignedValue = document.querySelector("#budget-unassigned-value");
const budgetOverallProgress = document.querySelector("#budget-overall-progress");
const budgetOverallTrack = document.querySelector(".budget-progress-track");
const budgetOverallNote = document.querySelector("#budget-overall-note");
const categoryBudgetForm = document.querySelector("#category-budget-form");
const budgetCategorySelect = document.querySelector("#budget-category-select");
const budgetCategoryAmountInput = document.querySelector("#budget-category-amount");
const budgetCategoryList = document.querySelector("#budget-category-list");
const customCategoryForm = document.querySelector("#custom-category-form");
const customCategoryNameInput = document.querySelector("#custom-category-name");
const customCategoryList = document.querySelector("#custom-category-list");
const profileForm = document.querySelector("#profile-form");
const profileNameInput = document.querySelector("#profile-name");
const profileStatus = document.querySelector("#profile-status");
const profilePhotoInput = document.querySelector("#profile-photo-input");
const profilePhotoButtons = [
  document.querySelector("#header-avatar-button"),
  document.querySelector("#profile-photo-trigger")
];
const removeProfilePhotoButton = document.querySelector("#remove-profile-photo");
const profileAvatarImages = document.querySelectorAll(".profile-avatar-image");
const profileAvatarInitials = document.querySelectorAll(".profile-avatar-initials");
const PROFILE_KEY = "pennyguard_v3_profile_name";
const PROFILE_PHOTO_KEY = "pennyguard_v3_profile_photo";
const BUDGET_KEY_PREFIX = "pennyguard_v3_budget_";

function getCurrentMonthKey() {
  return getTodayDate().slice(0, 7);
}

function getBudgetForMonth(month) {
  try {
    const savedBudget = localStorage.getItem(BUDGET_KEY_PREFIX + month);
    if (!savedBudget) {
      return { monthlyLimit: 0, categoryLimits: {} };
    }
    const budget = JSON.parse(savedBudget);
    return {
      monthlyLimit: Number.isSafeInteger(budget.monthlyLimit) && budget.monthlyLimit > 0
        ? budget.monthlyLimit : 0,
      categoryLimits: budget.categoryLimits && typeof budget.categoryLimits === "object"
        ? budget.categoryLimits : {}
    };
  } catch (error) {
    return { monthlyLimit: 0, categoryLimits: {} };
  }
}

function saveBudgetForMonth(month, budget) {
  localStorage.setItem(BUDGET_KEY_PREFIX + month, JSON.stringify(budget));
}

function renderBudget() {
  const month = budgetMonthInput.value;
  if (!month) {
    return;
  }

  const budget = getBudgetForMonth(month);
  monthlyBudgetInput.value = budget.monthlyLimit || "";

  const monthExpenses = expenses.filter(function (expense) {
    return expense.date && expense.date.slice(0, 7) === month;
  });
  const spent = monthExpenses.reduce(function (sum, expense) {
    return sum + expense.amount;
  }, 0);
  const allocated = Object.values(budget.categoryLimits).reduce(function (sum, amount) {
    return sum + (Number.isSafeInteger(amount) && amount > 0 ? amount : 0);
  }, 0);
  const remaining = budget.monthlyLimit - spent;
  const unassigned = budget.monthlyLimit - allocated;
  const percentage = budget.monthlyLimit > 0
    ? Math.round((spent / budget.monthlyLimit) * 100) : 0;

  budgetTotalValue.textContent = formatMoney(budget.monthlyLimit);
  budgetSpentValue.textContent = formatMoney(spent);
  budgetRemainingValue.textContent = formatMoney(remaining);
  budgetUnassignedValue.textContent = formatMoney(unassigned);

  const progressWidth = Math.min(Math.max(percentage, 0), 100);
  budgetOverallProgress.style.width = progressWidth + "%";
  budgetOverallProgress.dataset.status = percentage >= 100 ? "over" : percentage >= 80 ? "near" : "normal";
  budgetOverallTrack.setAttribute("aria-valuenow", String(progressWidth));
  budgetOverallTrack.setAttribute("aria-valuetext", formatMoney(spent) + " / " + formatMoney(budget.monthlyLimit));

  if (budget.monthlyLimit === 0) {
    budgetOverallNote.textContent = t("budgetEnterAmount");
    budgetOverallNote.dataset.status = "normal";
  } else if (remaining < 0) {
    budgetOverallNote.textContent = t("budgetExceededMessage").replace("{amount}", formatMoney(Math.abs(remaining)));
    budgetOverallNote.dataset.status = "over";
  } else if (percentage >= 80) {
    budgetOverallNote.textContent = t("budgetNearMessage")
      .replace("{percent}", String(percentage))
      .replace("{amount}", formatMoney(remaining));
    budgetOverallNote.dataset.status = "near";
  } else {
    budgetOverallNote.textContent = t("budgetUsedMessage").replace("{percent}", String(percentage));
    budgetOverallNote.dataset.status = "normal";
  }
  budgetUnassignedValue.dataset.status = unassigned < 0 ? "over" : "normal";

  budgetCategoryList.replaceChildren();
  const categoryIds = Object.keys(budget.categoryLimits).filter(function (categoryId) {
    return Number.isSafeInteger(budget.categoryLimits[categoryId]) && budget.categoryLimits[categoryId] > 0;
  });

  if (categoryIds.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "budget-empty";
    emptyMessage.textContent = t("noCategoryBudgets");
    budgetCategoryList.appendChild(emptyMessage);
  }

  categoryIds.forEach(function (categoryId) {
    const limit = budget.categoryLimits[categoryId];
    const categorySpent = monthExpenses.filter(function (expense) {
      return expense.category === categoryId;
    }).reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);
    const categoryRemaining = limit - categorySpent;
    const categoryPercent = Math.round((categorySpent / limit) * 100);
    const status = categoryPercent >= 100 ? "over" : categoryPercent >= 80 ? "near" : "normal";

    const row = document.createElement("article");
    row.className = "budget-category-row";
    row.dataset.status = status;
    const name = document.createElement("strong");
    name.className = "budget-category-name";
    name.textContent = getCategoryLabel(categoryId, true);

    const meta = document.createElement("div");
    meta.className = "budget-category-meta";
    const values = document.createElement("span");
    values.className = "budget-category-values";
    values.textContent = formatMoney(categorySpent) + " / " + formatMoney(limit);
    const track = document.createElement("div");
    track.className = "category-budget-progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(Math.min(Math.max(categoryPercent, 0), 100)));
    const fill = document.createElement("div");
    fill.className = "category-budget-progress-fill";
    fill.dataset.status = status;
    fill.style.width = Math.min(Math.max(categoryPercent, 0), 100) + "%";
    track.appendChild(fill);
    meta.append(values, track);

    const remainingLabel = document.createElement("span");
    remainingLabel.className = "budget-category-remaining";
    remainingLabel.dataset.status = categoryRemaining < 0 ? "over" : "normal";
    if (categoryRemaining < 0) {
      remainingLabel.textContent = t("categoryExceededMessage") + " · " + formatMoney(Math.abs(categoryRemaining));
      remainingLabel.dataset.status = "over";
    } else if (categoryPercent >= 80) {
      remainingLabel.textContent = t("categoryNearMessage") + " · " + formatMoney(categoryRemaining);
      remainingLabel.dataset.status = "near";
    } else {
      remainingLabel.textContent = formatMoney(categoryRemaining);
      remainingLabel.dataset.status = "normal";
    }
    row.append(name, meta, remainingLabel);
    budgetCategoryList.appendChild(row);
  });

  if (budget.monthlyLimit > 0 && allocated > budget.monthlyLimit) {
    budgetOverallNote.textContent = t("allocationExceededMessage")
      .replace("{amount}", formatMoney(allocated - budget.monthlyLimit));
    budgetOverallNote.dataset.status = "over";
  } else if (budget.monthlyLimit > 0 && unassigned > 0) {
    budgetUnassignedValue.setAttribute("aria-label", t("unallocatedMessage").replace("{amount}", formatMoney(unassigned)));
  } else {
    budgetUnassignedValue.removeAttribute("aria-label");
  }
}

const reportMode = document.querySelector("#report-mode");
const monthFilter = document.querySelector("#month-filter");
const reportMonthInput = document.querySelector("#report-month");
const rangeFilter = document.querySelector("#range-filter");
const reportStartInput = document.querySelector("#report-start");
const reportEndInput = document.querySelector("#report-end");
const applyReportButton = document.querySelector("#apply-report");
const todayTotalElement = document.querySelector("#today-total");
const reportTotalElement = document.querySelector("#report-total");
const averageDailyElement = document.querySelector("#average-daily");
const reportCategoryList = document.querySelector("#report-category-list");
const categoryFiltersContainer = document.querySelector("#category-filters");
const categoryChart = document.querySelector("#category-chart");
let activeCategory = "all";

languageButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentLanguage = button.dataset.language;
    localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    applyTranslations();
    submitButton.textContent = getSubmitButtonText();
    renderReport();
  });
});

themeToggleButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
  });
});

// V3 o'zining alohida kalitidan foydalanadi, shuning uchun V1 va V2 ma'lumotlari ajralib turadi.
const STORAGE_KEY = "pennyguard_v3_expenses";
const savedExpenses = localStorage.getItem(STORAGE_KEY);
const expenses = savedExpenses ? JSON.parse(savedExpenses) : [];

function formatMoney(amount) {
  const localeByLanguage = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  const currencyByLanguage = { uz: "so‘m", ru: "сум", en: "UZS" };
  const formattedNumber = new Intl.NumberFormat(
    localeByLanguage[currentLanguage]
  ).format(amount);
  return formattedNumber + " " + currencyByLanguage[currentLanguage];
}

function formatDate(dateValue) {
  if (!dateValue) {
    return "";
  }
  const parts = dateValue.split("-").map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const localeByLanguage = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" };
  return new Intl.DateTimeFormat(localeByLanguage[currentLanguage], {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(date);
}

function getSubmitButtonText() {
  return editingExpense ? t("saveChanges") : t("addExpense");
}

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function getCurrentMonth() {
  return getTodayDate().slice(0, 7);
}

function setDefaultReportDates() {
  const currentMonth = getCurrentMonth();
  const parts = currentMonth.split("-").map(Number);
  const lastDay = new Date(parts[0], parts[1], 0).getDate();

  reportMonthInput.value = currentMonth;
  reportStartInput.value = currentMonth + "-01";
  reportEndInput.value = currentMonth + "-" + String(lastDay).padStart(2, "0");
}

function getSelectedDateRange() {
  if (reportMode.value === "month") {
    if (!reportMonthInput.value) {
      return null;
    }

    const parts = reportMonthInput.value.split("-").map(Number);
    const lastDay = new Date(parts[0], parts[1], 0).getDate();

    return {
      start: reportMonthInput.value + "-01",
      end: reportMonthInput.value + "-" + String(lastDay).padStart(2, "0")
    };
  }

  const start = reportStartInput.value;
  const end = reportEndInput.value;

  if (!start || !end || start > end) {
    return null;
  }

  return { start: start, end: end };
}

function getDaysInRange(start, end) {
  const startDate = new Date(start + "T00:00:00");
  const endDate = new Date(end + "T00:00:00");
  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  return Math.floor((endDate - startDate) / millisecondsPerDay) + 1;
}

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function renderCategoryChart(categoryEntries) {
  categoryChart.replaceChildren();

  if (categoryEntries.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = t("chartEmpty");
    categoryChart.appendChild(emptyMessage);
    return;
  }

  const colorsByCategory = {
    nonushta: "#e3ae42", tushlik: "#d77e68", "kechki-ovqat": "#c56f4e",
    avtobus: "#6097b5", taksi: "#1f6b50", uy: "#9174ae", talim: "#6479a8",
    aloqa: "#408e90", sogliq: "#93a24b", boshqa: "#88948e"
  };
  const fallbackColors = ["#1f6b50", "#54a987", "#e3ae42", "#6097b5"];
  const total = categoryEntries.reduce(function (sum, entry) {
    return sum + entry[1];
  }, 0);
  const segments = [];
  let currentAngle = 0;

  categoryEntries.forEach(function (entry, index) {
    const segmentAngle = (entry[1] / total) * 360;
    const nextAngle = currentAngle + segmentAngle;
    const segmentColor = colorsByCategory[entry[0]] ||
      fallbackColors[index % fallbackColors.length];
    segments.push(
      segmentColor + " " + currentAngle + "deg " + nextAngle + "deg"
    );
    currentAngle = nextAngle;
  });

  const chartLayout = document.createElement("div");
  chartLayout.className = "chart-layout";

  const donut = document.createElement("div");
  donut.className = "chart-donut";
  donut.style.background = "conic-gradient(" + segments.join(", ") + ")";
  donut.setAttribute("role", "img");
  donut.setAttribute("aria-label", t("chartImageLabel"));

  const center = document.createElement("div");
  center.className = "chart-center";

  const centerLabel = document.createElement("span");
  centerLabel.textContent = t("chartCenterLabel");

  const centerTotal = document.createElement("strong");
  centerTotal.textContent = formatMoney(total);
  center.append(centerLabel, centerTotal);
  donut.appendChild(center);

  const legend = document.createElement("ul");
  legend.className = "chart-legend";

  categoryEntries.forEach(function (entry, index) {
    const categoryId = entry[0];
    const categoryLabel = getCategoryLabel(categoryId, true);
    const amount = entry[1];
    const item = document.createElement("li");
    item.className = "chart-legend-item";

    const dot = document.createElement("span");
    dot.className = "chart-color-dot";
    dot.style.backgroundColor = colorsByCategory[categoryId] ||
      fallbackColors[index % fallbackColors.length];
    dot.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.className = "chart-legend-name";
    name.textContent = categoryLabel;

    const value = document.createElement("span");
    value.className = "chart-legend-value";
    const percentage = ((amount / total) * 100).toFixed(1);
    value.textContent = formatMoney(amount) + " · " + percentage + "%";

    item.append(dot, name, value);
    legend.appendChild(item);
  });

  chartLayout.append(donut, legend);
  categoryChart.appendChild(chartLayout);
}

function renderExpenseList(filteredExpenses) {
  expenseList.replaceChildren();

  if (filteredExpenses.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = t("listEmpty");
    expenseList.appendChild(emptyMessage);
    return;
  }

  filteredExpenses.forEach(function (expense) {
    const listItem = document.createElement("li");
    listItem.textContent =
      expense.name + " - " + getCategoryLabel(expense.category, true) + " - " +
      formatMoney(expense.amount) + " - " + t("datePrefix") + " " + formatDate(expense.date);

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = t("edit");
    editButton.addEventListener("click", function () {
      editingExpense = expense;
      nameInput.value = expense.name;
      categorySelect.value = expense.category;
      amountInput.value = expense.amount;
      expenseDateInput.value = expense.date;
      submitButton.textContent = getSubmitButtonText();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      nameInput.focus();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = t("delete");
    deleteButton.addEventListener("click", function () {
      const confirmed = confirm(t("deleteConfirm"));
      if (!confirmed) {
        return;
      }

      const expenseIndex = expenses.indexOf(expense);
      expenses.splice(expenseIndex, 1);
      if (editingExpense === expense) {
        editingExpense = null;
        form.reset();
        expenseDateInput.value = getTodayDate();
        submitButton.textContent = getSubmitButtonText();
      }
      saveExpenses();
      renderReport();
    });

    listItem.appendChild(editButton);
    listItem.appendChild(deleteButton);
    expenseList.appendChild(listItem);
  });
}

function renderReport(showValidationMessage = false) {
  const range = getSelectedDateRange();

  if (!range) {
    if (showValidationMessage) {
      alert(t("reportDateError"));
    }
    return;
  }

  const reportExpenses = expenses.filter(function (expense) {
    return expense.date >= range.start && expense.date <= range.end;
  });

  const filteredExpenses = activeCategory === "all"
    ? reportExpenses
    : reportExpenses.filter(function (expense) {
        return expense.category === activeCategory;
      });

  const reportTotal = filteredExpenses.reduce(function (sum, expense) {
    return sum + expense.amount;
  }, 0);

  const today = getTodayDate();
  const todayTotal = expenses
    .filter(function (expense) {
      return expense.date === today;
    })
    .reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0);

  const averageDaily = Math.round(
    reportTotal / getDaysInRange(range.start, range.end)
  );

  totalAmountElement.textContent = formatMoney(
    expenses.reduce(function (sum, expense) {
      return sum + expense.amount;
    }, 0)
  );
  todayTotalElement.textContent = formatMoney(todayTotal);
  reportTotalElement.textContent = formatMoney(reportTotal);
  averageDailyElement.textContent = formatMoney(averageDaily);

  reportCategoryList.replaceChildren();
  const categoryTotals = {};

  filteredExpenses.forEach(function (expense) {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) + expense.amount;
  });

  const sortedCategoryTotals = Object.entries(categoryTotals)
    .sort(function (first, second) {
      return second[1] - first[1];
    });

  sortedCategoryTotals.forEach(function (entry) {
      const item = document.createElement("li");
      item.textContent = getCategoryLabel(entry[0], true) + ": " + formatMoney(entry[1]);
      reportCategoryList.appendChild(item);
    });

  renderCategoryChart(sortedCategoryTotals);
  renderExpenseList(filteredExpenses);
  renderBudget();
}

categoryFiltersContainer.addEventListener("click", function (event) {
  const button = event.target.closest(".category-filter");
  if (!button) {
    return;
  }
  activeCategory = button.dataset.category;
  renderCategoryFilters();
  renderReport();
});

reportMode.addEventListener("change", function () {
  const isMonthMode = reportMode.value === "month";
  monthFilter.hidden = !isMonthMode;
  rangeFilter.hidden = isMonthMode;
  renderReport();
});

applyReportButton.addEventListener("click", function () {
  renderReport(true);
});

budgetMonthInput.value = getCurrentMonthKey();
budgetMonthInput.addEventListener("change", renderBudget);

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const amount = Number(monthlyBudgetInput.value);
  if (!Number.isSafeInteger(amount) || amount < 1) {
    alert(t("budgetAmountError"));
    return;
  }

  const budget = getBudgetForMonth(budgetMonthInput.value);
  budget.monthlyLimit = amount;
  saveBudgetForMonth(budgetMonthInput.value, budget);
  renderBudget();
});

categoryBudgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const categoryId = budgetCategorySelect.value;
  const amount = Number(budgetCategoryAmountInput.value);
  if (!categoryId || !Number.isSafeInteger(amount) || amount < 1) {
    alert(t("categoryLimitError"));
    return;
  }

  const budget = getBudgetForMonth(budgetMonthInput.value);
  budget.categoryLimits[categoryId] = amount;
  saveBudgetForMonth(budgetMonthInput.value, budget);
  categoryBudgetForm.reset();
  renderBudget();
});

profileNameInput.value = localStorage.getItem(PROFILE_KEY) || "";
function updateProfileInitials() {
  const words = profileNameInput.value.trim().split(/\s+/).filter(Boolean);
  const initials = words.length > 1
    ? words[0].charAt(0) + words[words.length - 1].charAt(0)
    : (words[0] || "PG").slice(0, 2);
  profileAvatarInitials.forEach(function (element) {
    element.textContent = initials.toLocaleUpperCase();
  });
}

function renderProfilePhoto() {
  const photo = localStorage.getItem(PROFILE_PHOTO_KEY);
  const hasPhoto = typeof photo === "string" && photo.startsWith("data:image/jpeg;base64,");
  profileAvatarImages.forEach(function (image) {
    image.hidden = !hasPhoto;
    if (hasPhoto) {
      image.src = photo;
    } else {
      image.removeAttribute("src");
    }
  });
  profileAvatarInitials.forEach(function (element) {
    element.hidden = hasPhoto;
  });
  removeProfilePhotoButton.disabled = !hasPhoto;
}

updateProfileInitials();
renderProfilePhoto();
profilePhotoButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    profilePhotoInput.click();
  });
});

profilePhotoInput.addEventListener("change", function () {
  const file = profilePhotoInput.files[0];
  if (!file) {
    return;
  }
  if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 8 * 1024 * 1024) {
    alert(t("photoError"));
    profilePhotoInput.value = "";
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  const sourceImage = new Image();
  sourceImage.onload = function () {
    URL.revokeObjectURL(objectUrl);
    const maxSide = 320;
    const scale = Math.min(1, maxSide / Math.max(sourceImage.width, sourceImage.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(sourceImage.width * scale));
    canvas.height = Math.max(1, Math.round(sourceImage.height * scale));
    const context = canvas.getContext("2d");
    if (!context) {
      alert(t("photoError"));
      return;
    }
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(function (blob) {
      if (!blob) {
        alert(t("photoError"));
        return;
      }
      const reader = new FileReader();
      reader.onload = function () {
        try {
          localStorage.setItem(PROFILE_PHOTO_KEY, reader.result);
          renderProfilePhoto();
        } catch (error) {
          alert(t("photoError"));
        }
        profilePhotoInput.value = "";
      };
      reader.onerror = function () {
        alert(t("photoError"));
        profilePhotoInput.value = "";
      };
      reader.readAsDataURL(blob);
    }, "image/jpeg", 0.82);
  };
  sourceImage.onerror = function () {
    URL.revokeObjectURL(objectUrl);
    alert(t("photoError"));
    profilePhotoInput.value = "";
  };
  sourceImage.src = objectUrl;
});

removeProfilePhotoButton.addEventListener("click", function () {
  localStorage.removeItem(PROFILE_PHOTO_KEY);
  renderProfilePhoto();
});

profileForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = profileNameInput.value.trim();
  localStorage.setItem(PROFILE_KEY, name);
  updateProfileInitials();
  profileStatus.textContent = t("profileSaved");
  profileStatus.hidden = false;
});

customCategoryForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = customCategoryNameInput.value.trim();
  if (!name) {
    alert(t("customCategoryError"));
    return;
  }
  const knownNames = getAllCategoryIds().map(function (categoryId) {
    return getCategoryLabel(categoryId, true).trim().toLocaleLowerCase();
  });
  if (knownNames.includes(name.toLocaleLowerCase())) {
    alert(t("duplicateCategoryError"));
    return;
  }

  customCategories.push({
    id: "custom-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    name: name
  });
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
  customCategoryForm.reset();
  populateExpenseCategorySelect();
  populateBudgetCategorySelect();
  renderCustomCategoryManager();
  renderCategoryFilters();
  renderBudget();
});

customCategoryList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const row = button.closest(".custom-category-row");
  const categoryId = row && row.dataset.categoryId;
  const category = customCategories.find(function (item) { return item.id === categoryId; });
  if (!category) return;

  if (button.dataset.action === "edit") {
    const editor = document.createElement("form");
    editor.className = "custom-category-editor";
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 30;
    input.required = true;
    input.value = category.name;
    input.setAttribute("aria-label", t("categoryNamePrompt"));
    const save = document.createElement("button");
    save.type = "submit";
    save.className = "secondary-button";
    save.textContent = t("saveCategory");
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "secondary-button";
    cancel.dataset.action = "cancel";
    cancel.textContent = t("cancelEdit");
    editor.append(input, save, cancel);
    row.replaceChildren(editor);
    input.focus();
    return;
  }

  if (button.dataset.action === "cancel") {
    renderCustomCategoryManager();
    return;
  }

  if (button.dataset.action === "delete") {
    if (!confirm(t("categoryDeleteConfirm"))) return;
    expenses.forEach(function (expense) {
      if (expense.category === categoryId) {
        expense.category = "boshqa";
        expense.categoryLabel = getCategoryLabel("boshqa", true);
      }
    });
    saveExpenses();
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key || !key.startsWith(BUDGET_KEY_PREFIX)) continue;
      try {
        const budget = JSON.parse(localStorage.getItem(key) || "{}");
        if (budget.categoryLimits && Object.prototype.hasOwnProperty.call(budget.categoryLimits, categoryId)) {
          delete budget.categoryLimits[categoryId];
          localStorage.setItem(key, JSON.stringify(budget));
        }
      } catch (error) {
        // A damaged saved budget should not prevent removing the custom category.
      }
    }
    customCategories = customCategories.filter(function (item) { return item.id !== categoryId; });
    localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
    if (activeCategory === categoryId) activeCategory = "all";
    populateExpenseCategorySelect();
    populateBudgetCategorySelect();
    renderCustomCategoryManager();
    renderCategoryFilters();
    renderReport();
    return;
  }
});

customCategoryList.addEventListener("submit", function (event) {
  const editor = event.target.closest(".custom-category-editor");
  if (!editor) return;
  event.preventDefault();
  const row = editor.closest(".custom-category-row");
  const category = customCategories.find(function (item) { return item.id === row.dataset.categoryId; });
  const newName = editor.querySelector("input").value.trim();
  if (!newName) return;
  const duplicate = customCategories.some(function (item) {
    return item.id !== category.id && item.name.trim().toLocaleLowerCase() === newName.toLocaleLowerCase();
  }) || Object.keys(translations[currentLanguage].category).some(function (id) {
    return getCategoryLabel(id, true).trim().toLocaleLowerCase() === newName.toLocaleLowerCase();
  });
  if (duplicate) {
    alert(t("duplicateCategoryError"));
    return;
  }
  category.name = newName;
  localStorage.setItem(CUSTOM_CATEGORIES_KEY, JSON.stringify(customCategories));
  populateExpenseCategorySelect();
  populateBudgetCategorySelect();
  renderCustomCategoryManager();
  renderCategoryFilters();
  renderReport();
});

expenseDateInput.value = getTodayDate();
setDefaultReportDates();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const category = categorySelect.value;
  const categoryLabel =
    categorySelect.options[categorySelect.selectedIndex].text;
  const amount = Number(amountInput.value);
  const date = expenseDateInput.value;

  if (!name || !Number.isSafeInteger(amount) || amount < 1 || !date) {
    alert(t("expenseError"));
    return;
  }

  if (editingExpense) {
    editingExpense.name = name;
    editingExpense.category = category;
    editingExpense.categoryLabel = categoryLabel;
    editingExpense.amount = amount;
    editingExpense.date = date;
  } else {
    expenses.push({
      name: name,
      category: category,
      categoryLabel: categoryLabel,
      amount: amount,
      date: date
    });
  }

  saveExpenses();
  form.reset();
  editingExpense = null;
  submitButton.textContent = getSubmitButtonText();
  expenseDateInput.value = getTodayDate();
  renderReport();
});

const feedbackCardTemplate = document.querySelector("#feedback-card-template");
pageViews.forEach(function (page, index) {
  const feedbackCard = feedbackCardTemplate.content.firstElementChild.cloneNode(true);
  const pageKey = page.dataset.pageView.charAt(0).toUpperCase() + page.dataset.pageView.slice(1);
  const title = feedbackCard.querySelector(".feedback-title");
  title.id = "feedback-title-" + page.dataset.pageView;
  feedbackCard.setAttribute("aria-labelledby", title.id);
  feedbackCard.querySelector(".feedback-page-prompt").dataset.i18n = "feedbackPrompt" + pageKey;
  feedbackCard.querySelector(".feedback-page-index").textContent =
    String(index + 1).padStart(2, "0") + " / " + String(pageViews.length).padStart(2, "0");
  page.appendChild(feedbackCard);
});

applyTranslations();
renderReport();
renderBudget();

