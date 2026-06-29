document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    kk: {
      "Язык": "Тіл",
      "Организатор форума": "Форум ұйымдастырушысы",
      "О форуме": "Форум туралы",
      "Аудитория": "Аудитория",
      "Темы": "Тақырыптар",
      "Спикеры": "Спикерлер",
      "Партнёрам": "Серіктестерге",
      "Партнёрам и спонсорам": "Серіктестер мен демеушілерге",
      "Программа": "Бағдарлама",
      "Контакты": "Байланыс",
      "Стать партнёром": "Серіктес болу",
      "Строительный инжиниринг • контроль качества • отраслевые партнёрства": "Құрылыс инжинирингі • сапаны бақылау • салалық серіктестік",
      "Отраслевой B2B-форум": "Салалық B2B-форум",
      "СТРОИТЕЛЕЙ": "ҚҰРЫЛЫСШЫЛАР",
      "Отраслевая B2B-платформа для строительной индустрии Казахстана: девелоперы, застройщики, подрядчики, производители, инженеры, инвесторы и представители отраслевых институтов на одной площадке.": "Қазақстанның құрылыс индустриясына арналған салалық B2B-платформа: девелоперлер, құрылыс салушылар, мердігерлер, өндірушілер, инженерлер, инвесторлар және салалық институт өкілдері бір алаңда.",
      "2 августа 2026 года": "2026 жылғы 2 тамыз",
      "Алматы, Swissôtel Almaty": "Алматы, Swissôtel Almaty",
      "Скачать партнёрскую презентацию": "Серіктестік презентацияны жүктеу",
      "Масштаб форума": "Форум ауқымы",
      "Участников": "Қатысушы",
      "ЛПР": "Шешім қабылдайтындар",
      "И руководители": "Және басшылар",
      "Деловые встречи": "Іскерлік кездесулер",
      "Собственники бизнеса, CEO, ЛПР и профильные специалисты строительного рынка Казахстана.": "Қазақстан құрылыс нарығының бизнес иелері, CEO, шешім қабылдайтын тұлғалары және профильді мамандары.",
      "Организатор с фокусом на качество, системность и деловую репутацию.": "Сапаға, жүйелілікке және іскерлік беделге басымдық беретін ұйымдастырушы.",
      "Ваша целевая аудитория —": "Сіздің мақсатты аудиторияңыз —",
      "на одной отраслевой площадке": "бір салалық алаңда",
      "QURULTAY СТРОИТЕЛЕЙ 2026 объединяет ключевых участников строительной цепочки Казахстана. Ожидаемая аудитория форума — 500+ участников: собственники бизнеса, руководители компаний, девелоперы, производители, подрядчики, инвесторы, инженеры и профильные эксперты.": "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 Қазақстанның құрылыс тізбегіндегі негізгі қатысушыларды біріктіреді. Күтілетін аудитория — 500+ қатысушы: бизнес иелері, компания басшылары, девелоперлер, өндірушілер, мердігерлер, инвесторлар, инженерлер және профильді сарапшылар.",
      "Капитал и управление": "Капитал және басқару",
      "девелоперы, строительные холдинги, инвесторы, банки и финансовые институты.": "девелоперлер, құрылыс холдингтері, инвесторлар, банктер және қаржы институттары.",
      "Государство и отраслевые институты": "Мемлекет және салалық институттар",
      "представители государственных органов, отраслевых союзов, ассоциаций, НПП «Атамекен» и научно-исследовательских организаций.": "мемлекеттік органдар, салалық одақтар, қауымдастықтар, «Атамекен» ҰКП және ғылыми-зерттеу ұйымдарының өкілдері.",
      "Производство и поставки": "Өндіріс және жеткізу",
      "производители строительных материалов, поставщики оборудования, инженерных решений и логистические компании.": "құрылыс материалдарын өндірушілер, жабдық, инженерлік шешім жеткізушілер және логистикалық компаниялар.",
      "Проектирование и технологии": "Жобалау және технологиялар",
      "архитекторы, инженеры, BIM-специалисты, проектные организации и PropTech-компании.": "сәулетшілер, инженерлер, BIM-мамандар, жобалау ұйымдары және PropTech-компаниялар.",
      "Подрядчики": "Мердігерлер",
      "генеральные подрядчики, субподрядчики, монтажные и специализированные строительные команды.": "бас мердігерлер, қосалқы мердігерлер, монтаж және мамандандырылған құрылыс командалары.",
      "Отраслевая платформа для прямого диалога строительного рынка": "Құрылыс нарығының тікелей диалогына арналған салалық платформа",
      "QURULTAY СТРОИТЕЛЕЙ 2026 — это бизнес-форум, созданный для синхронизации ключевых игроков строительной индустрии Казахстана. Площадка объединяет бизнес, государственные институты, отраслевые союзы, экспертов и производителей для обсуждения практических задач рынка: себестоимость, сроки, качество, закупки, регулирование, технологии и партнёрство.": "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 — Қазақстан құрылыс индустриясының негізгі ойыншыларын синхрондауға арналған бизнес-форум. Алаң бизнес, мемлекеттік институттар, салалық одақтар, сарапшылар және өндірушілерді нарықтың практикалық мәселелерін талқылау үшін біріктіреді: өзіндік құн, мерзім, сапа, сатып алу, реттеу, технология және серіктестік.",
      "Фокус форума — не теория, а прямой индустриальный диалог, новые деловые контакты и практические решения для развития строительной отрасли.": "Форумның фокусы — теория емес, тікелей индустриялық диалог, жаңа іскерлік байланыстар және құрылыс саласын дамытуға арналған практикалық шешімдер.",
      "участников": "қатысушы",
      "и руководители": "және басшылар",
      "встречи": "кездесулер",
      "Закрытый нетворкинг": "Жабық нетворкинг",
      "Ключевые вопросы строительной индустрии Казахстана": "Қазақстан құрылыс индустриясының негізгі мәселелері",
      "Развитие строительной отрасли Казахстана, отраслевые приоритеты и точки роста.": "Қазақстан құрылыс саласының дамуы, салалық басымдықтар және өсу нүктелері.",
      "Законодательные изменения, регулирование, налоги и разрешительные процессы в строительстве.": "Құрылыстағы заңнамалық өзгерістер, реттеу, салықтар және рұқсат беру процестері.",
      "Себестоимость, сроки, контроль качества и снижение потерь на строительных проектах.": "Құрылыс жобаларындағы өзіндік құн, мерзім, сапаны бақылау және шығындарды азайту.",
      "Закупочные процессы, критерии отбора подрядчиков и поставщиков, требования девелоперов к надёжности партнёров.": "Сатып алу процестері, мердігерлер мен жеткізушілерді таңдау критерийлері, девелоперлердің серіктес сенімділігіне қоятын талаптары.",
      "Инвестиции, стратегическое управление строительными холдингами и масштабирование бизнеса.": "Инвестициялар, құрылыс холдингтерін стратегиялық басқару және бизнесті масштабтау.",
      "Новые материалы, инженерные решения, цифровизация, BIM и PropTech.": "Жаңа материалдар, инженерлік шешімдер, цифрландыру, BIM және PropTech.",
      "Эксперты, предприниматели и представители отрасли на сцене QURULTAY": "QURULTAY сахнасындағы сарапшылар, кәсіпкерлер және сала өкілдері",
      "Финальный состав спикеров и темы выступлений утверждаются оргкомитетом форума.": "Спикерлердің соңғы құрамы мен баяндамалар тақырыптарын форумның ұйымдастыру комитеті бекітеді.",
      "Интеграция вашего бренда в ключевую отраслевую площадку строительного рынка": "Брендіңізді құрылыс нарығының негізгі салалық алаңына интеграциялау",
      "Обсудить партнёрство": "Серіктестікті талқылау",
      "Генеральный партнёр": "Бас серіктес",
      "Стратегический партнёр": "Стратегиялық серіктес",
      "Официальный партнёр": "Ресми серіктес",
      "Партнёр BUSINESS SHOWCASE": "BUSINESS SHOWCASE серіктесі",
      "Программа форума": "Форум бағдарламасы",
      "Открытие форума": "Форумның ашылуы",
      "Приветственное слово оргкомитета. Представление миссии QURULTAY СТРОИТЕЛЕЙ 2026 и ключевых задач форума.": "Ұйымдастыру комитетінің құттықтау сөзі. QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 миссиясы мен негізгі міндеттерін таныстыру.",
      "Экспертные выступления: управление, регулирование и развитие строительной отрасли": "Сараптамалық баяндамалар: құрылыс саласын басқару, реттеу және дамыту",
      "Кумар Мусаев": "Күмар Мұсаев",
      "Тема: Кайдзен в строительном бизнесе: системное управление, операционная эффективность и масштабирование компании.": "Тақырып: Құрылыс бизнесіндегі кайдзен: жүйелі басқару, операциялық тиімділік және компанияны масштабтау.",
      "Талгат Ергалиев": "Талғат Ерғалиев",
      "Тема: Консолидация строительной отрасли Казахстана: вызовы рынка, роль профессиональных объединений и новые точки роста.": "Тақырып: Қазақстан құрылыс саласын консолидациялау: нарық сын-қатерлері, кәсіби бірлестіктердің рөлі және жаңа өсу нүктелері.",
      "Тимур Нуртаев": "Тимур Нұртаев",
      "Тема: Новые правила игры в строительстве: Строительный кодекс, регулирование, GR и взаимодействие бизнеса с отраслевыми институтами.": "Тақырып: Құрылыстағы жаңа ойын ережелері: Құрылыс кодексі, реттеу, GR және бизнестің салалық институттармен өзара әрекеті.",
      "Жумагали Тютебаев": "Жұмағали Тютебаев",
      "Тема: Контроль качества в строительстве: снижение потерь, ответственность участников рынка и повышение надежности строительных проектов.": "Тақырып: Құрылыстағы сапаны бақылау: шығындарды азайту, нарық қатысушыларының жауапкершілігі және құрылыс жобаларының сенімділігін арттыру.",
      "Панельная сессия с представителями девелоперского рынка и строительных компаний": "Девелоперлік нарық және құрылыс компаниялары өкілдерімен панельдік сессия",
      "Фокус сессии: перспективы строительного рынка, новые проекты, требования девелоперов к подрядчикам, поставщикам, производителям строительных материалов и инженерных решений.": "Сессия фокусы: құрылыс нарығының перспективалары, жаңа жобалар, девелоперлердің мердігерлерге, жеткізушілерге, құрылыс материалдары мен инженерлік шешім өндірушілеріне қоятын талаптары.",
      "Станьте частью QURULTAY СТРОИТЕЛЕЙ 2026": "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 бөлігі болыңыз",
      "Количество партнёрских и спонсорских мест ограничено форматом форума, категориями интеграции и условиями эксклюзивности.": "Серіктестік және демеушілік орындар саны форум форматына, интеграция санаттарына және эксклюзивтілік шарттарына байланысты шектеулі.",
      "Контактное лицо": "Байланыс тұлғасы",
      "Мадина Дюсенова": "Мадина Дүйсенова",
      "Оргкомитет по внешним связям": "Сыртқы байланыстар жөніндегі ұйымдастыру комитеті",
      "Swissôtel Almaty, Казахстан": "Swissôtel Almaty, Қазақстан",
      "Написать в WhatsApp": "WhatsApp-қа жазу",
      "Организатор форума QURULTAY СТРОИТЕЛЕЙ 2026.": "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 форумының ұйымдастырушысы.",
      "Дата и место": "Күні мен орны",
      "Контакт": "Байланыс",
      "Связь": "Қатынас",
      "QURULTAY СТРОИТЕЛЕЙ 2026 • BEREKET STROY": "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 • BEREKET STROY"
    },
    en: {
      "Язык": "Language",
      "Организатор форума": "Forum organizer",
      "О форуме": "About",
      "Аудитория": "Audience",
      "Темы": "Topics",
      "Спикеры": "Speakers",
      "Партнёрам": "Partners",
      "Партнёрам и спонсорам": "Partners and sponsors",
      "Программа": "Program",
      "Контакты": "Contacts",
      "Стать партнёром": "Become a partner",
      "Строительный инжиниринг • контроль качества • отраслевые партнёрства": "Construction engineering • quality control • industry partnerships",
      "Отраслевой B2B-форум": "Industry B2B forum",
      "СТРОИТЕЛЕЙ": "BUILDERS",
      "Отраслевая B2B-платформа для строительной индустрии Казахстана: девелоперы, застройщики, подрядчики, производители, инженеры, инвесторы и представители отраслевых институтов на одной площадке.": "An industry B2B platform for Kazakhstan's construction sector: developers, builders, contractors, manufacturers, engineers, investors and industry institutions on one platform.",
      "2 августа 2026 года": "August 2, 2026",
      "Алматы, Swissôtel Almaty": "Almaty, Swissôtel Almaty",
      "Скачать партнёрскую презентацию": "Download partner presentation",
      "Масштаб форума": "Forum scale",
      "Участников": "Participants",
      "ЛПР": "Decision makers",
      "И руководители": "And executives",
      "Деловые встречи": "Business meetings",
      "Собственники бизнеса, CEO, ЛПР и профильные специалисты строительного рынка Казахстана.": "Business owners, CEOs, decision makers and specialized professionals from Kazakhstan's construction market.",
      "Организатор с фокусом на качество, системность и деловую репутацию.": "An organizer focused on quality, structure and business reputation.",
      "Ваша целевая аудитория —": "Your target audience —",
      "на одной отраслевой площадке": "on one industry platform",
      "QURULTAY СТРОИТЕЛЕЙ 2026 объединяет ключевых участников строительной цепочки Казахстана. Ожидаемая аудитория форума — 500+ участников: собственники бизнеса, руководители компаний, девелоперы, производители, подрядчики, инвесторы, инженеры и профильные эксперты.": "QURULTAY BUILDERS 2026 brings together key players across Kazakhstan's construction value chain. Expected audience: 500+ participants, including business owners, company leaders, developers, manufacturers, contractors, investors, engineers and industry experts.",
      "Капитал и управление": "Capital and management",
      "девелоперы, строительные холдинги, инвесторы, банки и финансовые институты.": "developers, construction holdings, investors, banks and financial institutions.",
      "Государство и отраслевые институты": "Government and industry institutions",
      "представители государственных органов, отраслевых союзов, ассоциаций, НПП «Атамекен» и научно-исследовательских организаций.": "representatives of government bodies, industry unions, associations, Atameken NCE and research organizations.",
      "Производство и поставки": "Manufacturing and supply",
      "производители строительных материалов, поставщики оборудования, инженерных решений и логистические компании.": "construction material manufacturers, equipment suppliers, engineering solution providers and logistics companies.",
      "Проектирование и технологии": "Design and technology",
      "архитекторы, инженеры, BIM-специалисты, проектные организации и PropTech-компании.": "architects, engineers, BIM specialists, design firms and PropTech companies.",
      "Подрядчики": "Contractors",
      "генеральные подрядчики, субподрядчики, монтажные и специализированные строительные команды.": "general contractors, subcontractors, installation teams and specialized construction crews.",
      "Отраслевая платформа для прямого диалога строительного рынка": "An industry platform for direct construction market dialogue",
      "QURULTAY СТРОИТЕЛЕЙ 2026 — это бизнес-форум, созданный для синхронизации ключевых игроков строительной индустрии Казахстана. Площадка объединяет бизнес, государственные институты, отраслевые союзы, экспертов и производителей для обсуждения практических задач рынка: себестоимость, сроки, качество, закупки, регулирование, технологии и партнёрство.": "QURULTAY BUILDERS 2026 is a business forum created to synchronize key players in Kazakhstan's construction industry. The platform brings together business, public institutions, industry unions, experts and manufacturers to discuss practical market issues: cost, timelines, quality, procurement, regulation, technology and partnerships.",
      "Фокус форума — не теория, а прямой индустриальный диалог, новые деловые контакты и практические решения для развития строительной отрасли.": "The forum focuses not on theory, but on direct industry dialogue, new business contacts and practical solutions for construction sector growth.",
      "участников": "participants",
      "и руководители": "and executives",
      "встречи": "meetings",
      "Закрытый нетворкинг": "Private networking",
      "Ключевые вопросы строительной индустрии Казахстана": "Key issues in Kazakhstan's construction industry",
      "Развитие строительной отрасли Казахстана, отраслевые приоритеты и точки роста.": "Development of Kazakhstan's construction industry, sector priorities and growth points.",
      "Законодательные изменения, регулирование, налоги и разрешительные процессы в строительстве.": "Legislative changes, regulation, taxes and permitting processes in construction.",
      "Себестоимость, сроки, контроль качества и снижение потерь на строительных проектах.": "Cost, timelines, quality control and loss reduction on construction projects.",
      "Закупочные процессы, критерии отбора подрядчиков и поставщиков, требования девелоперов к надёжности партнёров.": "Procurement processes, contractor and supplier selection criteria, and developer requirements for partner reliability.",
      "Инвестиции, стратегическое управление строительными холдингами и масштабирование бизнеса.": "Investment, strategic management of construction holdings and business scaling.",
      "Новые материалы, инженерные решения, цифровизация, BIM и PropTech.": "New materials, engineering solutions, digitalization, BIM and PropTech.",
      "Эксперты, предприниматели и представители отрасли на сцене QURULTAY": "Experts, entrepreneurs and industry representatives on the QURULTAY stage",
      "Финальный состав спикеров и темы выступлений утверждаются оргкомитетом форума.": "The final speaker lineup and presentation topics are approved by the forum organizing committee.",
      "Интеграция вашего бренда в ключевую отраслевую площадку строительного рынка": "Integrate your brand into a key industry platform for the construction market",
      "Обсудить партнёрство": "Discuss partnership",
      "Генеральный партнёр": "General partner",
      "Стратегический партнёр": "Strategic partner",
      "Официальный партнёр": "Official partner",
      "Партнёр BUSINESS SHOWCASE": "BUSINESS SHOWCASE partner",
      "Программа форума": "Forum program",
      "Открытие форума": "Forum opening",
      "Приветственное слово оргкомитета. Представление миссии QURULTAY СТРОИТЕЛЕЙ 2026 и ключевых задач форума.": "Welcome remarks from the organizing committee. Presentation of the QURULTAY BUILDERS 2026 mission and key objectives.",
      "Экспертные выступления: управление, регулирование и развитие строительной отрасли": "Expert talks: management, regulation and development of the construction industry",
      "Кумар Мусаев": "Kumar Mussayev",
      "Тема: Кайдзен в строительном бизнесе: системное управление, операционная эффективность и масштабирование компании.": "Topic: Kaizen in the construction business: systematic management, operational efficiency and company scaling.",
      "Талгат Ергалиев": "Talgat Yergaliyev",
      "Тема: Консолидация строительной отрасли Казахстана: вызовы рынка, роль профессиональных объединений и новые точки роста.": "Topic: Consolidating Kazakhstan's construction industry: market challenges, the role of professional associations and new growth points.",
      "Тимур Нуртаев": "Timur Nurtayev",
      "Тема: Новые правила игры в строительстве: Строительный кодекс, регулирование, GR и взаимодействие бизнеса с отраслевыми институтами.": "Topic: New rules in construction: the Construction Code, regulation, GR and business interaction with industry institutions.",
      "Жумагали Тютебаев": "Zhumagali Tyutebayev",
      "Тема: Контроль качества в строительстве: снижение потерь, ответственность участников рынка и повышение надежности строительных проектов.": "Topic: Quality control in construction: reducing losses, market participant responsibility and improving project reliability.",
      "Панельная сессия с представителями девелоперского рынка и строительных компаний": "Panel session with representatives of the developer market and construction companies",
      "Фокус сессии: перспективы строительного рынка, новые проекты, требования девелоперов к подрядчикам, поставщикам, производителям строительных материалов и инженерных решений.": "Session focus: construction market outlook, new projects, and developer requirements for contractors, suppliers, construction material manufacturers and engineering solution providers.",
      "Станьте частью QURULTAY СТРОИТЕЛЕЙ 2026": "Become part of QURULTAY BUILDERS 2026",
      "Количество партнёрских и спонсорских мест ограничено форматом форума, категориями интеграции и условиями эксклюзивности.": "The number of partner and sponsor slots is limited by the forum format, integration categories and exclusivity terms.",
      "Контактное лицо": "Contact person",
      "Мадина Дюсенова": "Madina Dyussenova",
      "Оргкомитет по внешним связям": "External relations organizing committee",
      "Swissôtel Almaty, Казахстан": "Swissôtel Almaty, Kazakhstan",
      "Написать в WhatsApp": "Message on WhatsApp",
      "Организатор форума QURULTAY СТРОИТЕЛЕЙ 2026.": "Organizer of QURULTAY BUILDERS 2026.",
      "Дата и место": "Date and venue",
      "Контакт": "Contact",
      "Связь": "Get in touch",
      "QURULTAY СТРОИТЕЛЕЙ 2026 • BEREKET STROY": "QURULTAY BUILDERS 2026 • BEREKET STROY"
    }
  };

  const pageMeta = {
    ru: {
      title: "QURULTAY СТРОИТЕЛЕЙ 2026 — B2B-форум строительной индустрии Казахстана",
      description: "QURULTAY СТРОИТЕЛЕЙ 2026 — B2B-форум строительной индустрии Казахстана. 2 августа 2026 года, Алматы, Swissôtel Almaty."
    },
    kk: {
      title: "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 — Қазақстан құрылыс индустриясының B2B-форумы",
      description: "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026 — Қазақстан құрылыс индустриясының B2B-форумы. 2026 жылғы 2 тамыз, Алматы, Swissôtel Almaty."
    },
    en: {
      title: "QURULTAY BUILDERS 2026 — B2B forum for Kazakhstan's construction industry",
      description: "QURULTAY BUILDERS 2026 is a B2B forum for Kazakhstan's construction industry. August 2, 2026, Almaty, Swissôtel Almaty."
    }
  };

  const attributeTranslations = {
    kk: {
      "QURULTAY СТРОИТЕЛЕЙ 2026": "QURULTAY ҚҰРЫЛЫСШЫЛАР 2026",
      "Основная навигация": "Негізгі навигация",
      "Открыть меню": "Мәзірді ашу",
      "Мобильная навигация": "Мобильді навигация",
      "Организатор форума BEREKET STROY": "BEREKET STROY форум ұйымдастырушысы",
      "Дата и место проведения": "Өтетін күні мен орны",
      "Масштаб форума": "Форум ауқымы",
      "Фотографии спикеров форума": "Форум спикерлерінің афишалары",
      "Афиша спикера форума": "Форум спикерінің афишасы",
      "Выбор языка": "Тілді таңдау",
      "Языки сайта": "Сайт тілдері"
    },
    en: {
      "QURULTAY СТРОИТЕЛЕЙ 2026": "QURULTAY BUILDERS 2026",
      "Основная навигация": "Main navigation",
      "Открыть меню": "Open menu",
      "Мобильная навигация": "Mobile navigation",
      "Организатор форума BEREKET STROY": "BEREKET STROY forum organizer",
      "Дата и место проведения": "Event date and venue",
      "Масштаб форума": "Forum scale",
      "Фотографии спикеров форума": "Forum speaker posters",
      "Афиша спикера форума": "Forum speaker poster",
      "Выбор языка": "Language selection",
      "Языки сайта": "Site languages"
    }
  };

  const getStoredLanguage = () => {
    try {
      const language = localStorage.getItem("qurultay-language");
      return ["ru", "kk", "en"].includes(language) ? language : "ru";
    } catch (error) {
      return "ru";
    }
  };

  const saveLanguage = (language) => {
    try {
      localStorage.setItem("qurultay-language", language);
    } catch (error) {
      // The language still changes for the current session if storage is unavailable.
    }
  };

  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const languageButtons = Array.from(document.querySelectorAll(".language-option"));
  const navLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
  const sectionLinks = Array.from(document.querySelectorAll(".desktop-nav a, .mobile-menu a"))
    .filter((link) => link.hash && document.querySelector(link.hash));
  const linkedSections = Array.from(
    new Map(sectionLinks.map((link) => [link.hash, document.querySelector(link.hash)])).values()
  );
  const revealItems = document.querySelectorAll(".reveal");
  const originalTextNodes = new WeakMap();

  const translateTextNode = (node, language) => {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.textContent);
    }

    const original = originalTextNodes.get(node);
    const text = original.trim();

    if (!text) {
      node.textContent = original;
      return;
    }

    const translated = language === "ru" ? text : translations[language]?.[text];
    const replacement = translated || text;
    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";

    node.textContent = `${leading}${replacement}${trailing}`;
  };

  const translateTextNodes = (language) => {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;

          if (!parent || parent.closest("script, style, svg")) {
            return NodeFilter.FILTER_REJECT;
          }

          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    let node = walker.nextNode();

    while (node) {
      nodes.push(node);
      node = walker.nextNode();
    }

    nodes.forEach((textNode) => translateTextNode(textNode, language));
  };

  const translateAttributes = (language) => {
    document.querySelectorAll("[aria-label], [alt]").forEach((element) => {
      ["aria-label", "alt"].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) {
          return;
        }

        const originalAttribute = `data-original-${attribute}`;

        if (!element.hasAttribute(originalAttribute)) {
          element.setAttribute(originalAttribute, element.getAttribute(attribute));
        }

        const original = element.getAttribute(originalAttribute);
        const translated = language === "ru" ? original : attributeTranslations[language]?.[original];

        if (translated) {
          element.setAttribute(attribute, translated);
        }
      });
    });
  };

  const applyLanguage = (language) => {
    document.documentElement.lang = language;
    document.title = pageMeta[language].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", pageMeta[language].description);

    translateTextNodes(language);
    translateAttributes(language);

    languageButtons.forEach((button) => {
      const isActive = button.dataset.lang === language;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    saveLanguage(language);
  };

  const closeMenu = () => {
    document.body.classList.remove("menu-open");
    header.classList.remove("menu-active");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    document.body.classList.add("menu-open");
    header.classList.add("menu-active");
    menuToggle.setAttribute("aria-expanded", "true");
  };

  const toggleHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = header.classList.contains("menu-active");
    isOpen ? closeMenu() : openMenu();
  });

  mobileMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.lang;

      if (["ru", "kk", "en"].includes(language)) {
        applyLanguage(language);
      }
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.hash);

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", link.hash);
    });
  });

  const setActiveLink = () => {
    const activationLine = header.offsetHeight + Math.min(260, window.innerHeight * 0.3);
    let currentId = "";

    linkedSections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= activationLine && rect.bottom > activationLine) {
        currentId = section.id;
      }
    });

    if (!currentId) {
      linkedSections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentId = section.id;
        }
      });
    }

    sectionLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${currentId}`);
    });
  };

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  window.addEventListener("scroll", () => {
    toggleHeaderState();
    setActiveLink();
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1200) {
      closeMenu();
    }
    setActiveLink();
  });

  applyLanguage(getStoredLanguage());
  toggleHeaderState();
  setActiveLink();
});
