(() => {
  const KEY = "her-cycle-last-period";
  const CYCLE_LENGTH = 28;
  const input = document.getElementById("lastPeriod");
  const daysCount = document.getElementById("daysCount");
  const countLabel = document.getElementById("countLabel");
  const expectedDate = document.getElementById("expectedDate");
  const message = document.getElementById("message");
  const languageButton = document.getElementById("languageButton");
  let language = "en";

  const copy = {
    en: {
      eyebrow: "A little care, every cycle",
      title: "Your cycle,<br><em>gently in sync.</em>",
      intro: "A calm little space to keep track of the next expected period date.",
      nextPeriod: "NEXT EXPECTED PERIOD",
      daysToGo: "days to go",
      today: "expected around today",
      overdue: "days past the estimated date",
      addDate: "Add your last period date",
      lastPeriodLabel: "First day of the last period",
      dateHint: "Only this date is needed. Your date stays saved on this device.",
      privacy: "Your cycle date stays on this device. No account, password, or personal details.",
      estimate: "Estimates use a 28-day cycle and may not match your actual cycle.",
      invalid: "Please choose a date that is not in the future.",
      language: "العربية",
      dateLocale: "en-US"
    },
    ar: {
      eyebrow: "اهتمام بسيط، في كل دورة",
      title: "دورتكِ،<br><em>بكل هدوء واهتمام.</em>",
      intro: "مساحة بسيطة لمعرفة الموعد المتوقع للدورة الشهرية القادمة.",
      nextPeriod: "موعد الدورة المتوقع",
      daysToGo: "يوم متبقي",
      today: "الموعد المتوقع اليوم",
      overdue: "يوم بعد الموعد المتوقع",
      addDate: "أضيفي تاريخ آخر دورة",
      lastPeriodLabel: "أول يوم في آخر دورة شهرية",
      dateHint: "نحتاج هذا التاريخ فقط، وسيظل محفوظًا على هذا الجهاز.",
      privacy: "تاريخ الدورة محفوظ على هذا الجهاز فقط. بدون حساب أو كلمة مرور أو بيانات شخصية.",
      estimate: "الحساب تقديري على أساس دورة مدتها 28 يومًا، وقد يختلف عن موعد دورتك الفعلي.",
      invalid: "من فضلك اختاري تاريخًا ليس في المستقبل.",
      language: "English",
      dateLocale: "ar-EG"
    }
  };

  function localDateFromInput(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day, 12);
  }
  function formatDate(date) {
    return new Intl.DateTimeFormat(copy[language].dateLocale, {
      day: "numeric", month: "long", year: "numeric"
    }).format(date);
  }
  function dayDifference(a, b) {
    const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((utcB - utcA) / 86400000);
  }
  function render() {
    const t = copy[language];
    message.textContent = "";
    if (!input.value) {
      daysCount.textContent = "—";
      countLabel.textContent = t.daysToGo;
      expectedDate.textContent = t.addDate;
      return;
    }
    const last = localDateFromInput(input.value);
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    if (last > today) {
      message.textContent = t.invalid;
      daysCount.textContent = "—";
      countLabel.textContent = t.daysToGo;
      expectedDate.textContent = t.addDate;
      return;
    }
    const next = new Date(last);
    next.setDate(next.getDate() + CYCLE_LENGTH);
    while (next < today) next.setDate(next.getDate() + CYCLE_LENGTH);
    const remaining = dayDifference(today, next);
    daysCount.textContent = String(remaining);
    countLabel.textContent = remaining === 0 ? t.today : t.daysToGo;
    expectedDate.textContent = formatDate(next);
  }
  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (copy[language][key]) el.innerHTML = copy[language][key];
    });
    languageButton.textContent = copy[language].language;
    render();
  }

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  input.max = localToday;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) input.value = saved;
  } catch (_) {}
  input.addEventListener("change", () => {
    if (input.value && input.value <= localToday) {
      try { localStorage.setItem(KEY, input.value); } catch (_) {}
    } else if (input.value > localToday) {
      input.value = "";
    }
    render();
  });
  languageButton.addEventListener("click", () => setLanguage(language === "en" ? "ar" : "en"));
  setLanguage("en");
})();