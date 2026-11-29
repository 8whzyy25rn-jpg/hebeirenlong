(function () {
  var form = document.getElementById("rfq-form");
  if (!form) return;

  var linesWrap = document.getElementById("rfq-lines");
  var template = document.getElementById("rfq-line-template");
  var addButton = document.getElementById("rfq-add-line");
  var generateButton = document.getElementById("rfq-generate");
  var output = document.getElementById("rfq-output");
  var status = document.getElementById("rfq-status");
  var lineCount = document.getElementById("rfq-line-count");
  var copyButton = document.getElementById("rfq-copy");
  var emailButton = document.getElementById("rfq-email");
  var whatsappButton = document.getElementById("rfq-whatsapp");
  var country = document.getElementById("rfq-country");
  var rfqText = "";
  var isArabic = document.documentElement.lang === "ar";
  var messages = isArabic ? {
    oneLine: "بند واحد",
    manyLines: "بنود",
    keepOne: "أبقِ بنداً واحداً على الأقل في الطلب.",
    removed: "تم حذف البند.",
    added: "تمت إضافة بند. أكمل مواصفاته الشرائية.",
    incomplete: "أكمل الحقول المحددة قبل إنشاء طلب عرض السعر.",
    prepared: "تم تجهيز الطلب. اختر طريقة الإرسال.",
    copied: "تم نسخ الطلب إلى الحافظة.",
    copyFailed: "تعذر النسخ. حدّد نص الطلب يدوياً.",
    changed: "تغيرت المواصفات. أنشئ طلباً محدثاً قبل الإرسال.",
    regenerate: "تغيرت المواصفات. أعد إنشاء طلب عرض السعر."
  } : {
    oneLine: "line",
    manyLines: "lines",
    keepOne: "Keep at least one line item in the request.",
    removed: "Line removed.",
    added: "Line added. Complete its buying specification.",
    incomplete: "Complete the highlighted fields before generating the RFQ.",
    prepared: "RFQ prepared. Choose how to send it.",
    copied: "RFQ copied to the clipboard.",
    copyFailed: "Copy failed. Select the RFQ text manually.",
    changed: "The specification changed. Generate a fresh RFQ before sending.",
    regenerate: "Specification changed. Generate the RFQ again."
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  function setStatus(message, isError) {
    status.textContent = message;
    status.classList.toggle("error", Boolean(isError));
  }

  function markDirty() {
    if (!rfqText) return;
    rfqText = "";
    enableActions(false);
    output.classList.add("empty");
    output.textContent = messages.regenerate;
    setStatus(messages.changed, false);
  }

  function fieldsIn(line) {
    return Array.prototype.slice.call(line.querySelectorAll("[data-field]"));
  }

  function updateLineNumbers() {
    var lines = Array.prototype.slice.call(linesWrap.querySelectorAll(".rfq-line"));
    lines.forEach(function (line, index) {
      var label = line.querySelector(".rfq-line-number");
      if (label) label.textContent = (isArabic ? "البند " : "Line ") + String(index + 1).padStart(2, "0");
    });
    lineCount.textContent = isArabic
      ? (lines.length === 1 ? messages.oneLine : lines.length + " " + messages.manyLines)
      : lines.length + " " + (lines.length === 1 ? messages.oneLine : messages.manyLines);
  }

  function addLine(focus) {
    var fragment = template.content.cloneNode(true);
    var line = fragment.querySelector(".rfq-line");
    linesWrap.appendChild(fragment);
    updateLineNumbers();
    if (focus) {
      var first = line.querySelector("[data-field]");
      if (first) first.focus();
    }
  }

  function clearInvalid(line) {
    fieldsIn(line).forEach(function (field) {
      field.removeAttribute("aria-invalid");
    });
  }

  linesWrap.addEventListener("input", function (event) {
    if (event.target.matches("[data-field]")) {
      event.target.removeAttribute("aria-invalid");
      markDirty();
    }
  });

  form.addEventListener("input", function (event) {
    if (event.target.matches("input, select, textarea")) markDirty();
  });

  form.addEventListener("change", function (event) {
    if (event.target.matches("input, select, textarea")) markDirty();
  });

  linesWrap.addEventListener("change", function (event) {
    if (event.target.matches("[data-field]")) {
      event.target.removeAttribute("aria-invalid");
      markDirty();
    }
  });

  linesWrap.addEventListener("click", function (event) {
    var remove = event.target.closest(".rfq-line-remove");
    if (!remove) return;
    var lines = linesWrap.querySelectorAll(".rfq-line");
    if (lines.length === 1) {
      setStatus(messages.keepOne, true);
      return;
    }
    remove.closest(".rfq-line").remove();
    updateLineNumbers();
    markDirty();
    setStatus(messages.removed, false);
  });

  addButton.addEventListener("click", function () {
    addLine(true);
    markDirty();
    setStatus(messages.added, false);
  });

  function value(line, name) {
    var field = line.querySelector('[data-field="' + name + '"]');
    if (!field) return "";
    if (field.tagName === "SELECT" && field.selectedOptions[0]) {
      return field.selectedOptions[0].textContent.trim();
    }
    return field.value.trim();
  }

  function selectedDocuments() {
    return Array.prototype.slice.call(form.querySelectorAll('input[name="documents"]:checked'))
      .map(function (item) { return item.value; });
  }

  function buildText() {
    var lines = Array.prototype.slice.call(linesWrap.querySelectorAll(".rfq-line"));
    var valid = true;
    var firstInvalid = null;

    lines.forEach(function (line) {
      clearInvalid(line);
      ["product", "item", "size", "standard", "material", "quantity"].forEach(function (name) {
        var field = line.querySelector('[data-field="' + name + '"]');
        if (!field || !field.value.trim()) {
          valid = false;
          if (field) field.setAttribute("aria-invalid", "true");
          if (!firstInvalid && field) firstInvalid = field;
        }
      });
    });

    if (!valid) {
      if (firstInvalid) firstInvalid.focus();
      return null;
    }

    var buyerCompany = document.getElementById("rfq-buyer-company").value.trim();
    var buyerContact = document.getElementById("rfq-buyer-contact").value.trim();
    var buyerEmail = document.getElementById("rfq-buyer-email").value.trim();
    var destinationCountry = country.value.trim();
    var destinationPort = document.getElementById("rfq-port").value.trim();
    var notes = document.getElementById("rfq-notes").value.trim();
    var docs = selectedDocuments();
    var result = [];

    result.push(isArabic ? "طلب عرض سعر / REQUEST FOR QUOTATION" : "REQUEST FOR QUOTATION");
    result.push((isArabic ? "التاريخ: " : "Prepared: ") + new Intl.DateTimeFormat(isArabic ? "ar" : "en-GB", {
      day: "2-digit", month: "short", year: "numeric"
    }).format(new Date()));
    result.push("");

    if (buyerCompany || buyerContact || buyerEmail) {
      result.push(isArabic ? "بيانات المشتري" : "BUYER");
      if (buyerCompany) result.push((isArabic ? "الشركة: " : "Company: ") + buyerCompany);
      if (buyerContact) result.push((isArabic ? "جهة الاتصال: " : "Contact: ") + buyerContact);
      if (buyerEmail) result.push((isArabic ? "البريد / الهاتف: " : "Email / phone: ") + buyerEmail);
      result.push("");
    }

    if (destinationCountry || destinationPort) {
      result.push(isArabic ? "التسليم" : "DELIVERY");
      if (destinationCountry) result.push((isArabic ? "الدولة: " : "Country: ") + country.selectedOptions[0].textContent.trim());
      if (destinationPort) result.push((isArabic ? "ميناء الوصول: " : "Destination port: ") + destinationPort);
      result.push("");
    }

    result.push(isArabic ? "البنود" : "LINE ITEMS");
    lines.forEach(function (line, index) {
      result.push((isArabic ? "البند " : "Line ") + String(index + 1).padStart(2, "0"));
      result.push((isArabic ? "مجموعة المنتج: " : "Product group: ") + value(line, "product"));
      result.push((isArabic ? "الصنف / الشكل: " : "Item / form: ") + value(line, "item"));
      result.push((isArabic ? "المقاس: " : "Size: ") + value(line, "size"));
      result.push((isArabic ? "المعيار: " : "Standard: ") + value(line, "standard"));
      result.push((isArabic ? "المادة: " : "Material: ") + value(line, "material"));
      result.push((isArabic ? "الكمية: " : "Quantity: ") + value(line, "quantity"));
      if (value(line, "detail")) result.push((isArabic ? "الجدل / الفئة / الوجه / الأطراف: " : "Wall / class / facing / ends: ") + value(line, "detail"));
      result.push("");
    });

    if (docs.length) {
      result.push(isArabic ? "المستندات المطلوبة" : "REQUIRED DOCUMENTS");
      docs.forEach(function (doc) { result.push("- " + doc); });
      result.push("");
    }

    if (notes) {
      result.push(isArabic ? "ملاحظات" : "NOTES");
      result.push(notes);
      result.push("");
    }

    result.push(isArabic
      ? "يرجى مراجعة المواصفات وتحديد أي تفاصيل شرائية ناقصة وتأكيد التوافر والشروط التجارية."
      : "Please review the specification, identify any missing buying details, and confirm availability and commercial terms.");
    return result.join("\n");
  }

  function generatedSubject() {
    var lines = linesWrap.querySelectorAll(".rfq-line").length;
    var market = country.value.trim();
    return "RFQ - " + lines + (lines === 1 ? " line item" : " line items") + (market ? " - " + market : "");
  }

  function enableActions(enabled) {
    [copyButton, emailButton, whatsappButton].forEach(function (button) {
      button.disabled = !enabled;
    });
  }

  function trackAction(action) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", "rfq_" + action, {
      method: action === "generated" ? "builder" : action,
      line_count: linesWrap.querySelectorAll(".rfq-line").length,
      page_location: window.location.href
    });
  }

  generateButton.addEventListener("click", function (event) {
    event.preventDefault();
    var built = buildText();
    if (!built) {
      setStatus(messages.incomplete, true);
      return;
    }
    rfqText = built;
    output.textContent = rfqText;
    output.classList.remove("empty");
    enableActions(true);
    setStatus(messages.prepared, false);
    trackAction("generated");
  });

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var copied = document.execCommand("copy");
    area.remove();
    return copied;
  }

  copyButton.addEventListener("click", function () {
    if (!rfqText) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(rfqText).then(function () {
        setStatus(messages.copied, false);
        trackAction("copy");
      }).catch(function () {
        var copied = fallbackCopy(rfqText);
        setStatus(copied ? messages.copied : messages.copyFailed, !copied);
        if (copied) trackAction("copy");
      });
      return;
    }
    var copied = fallbackCopy(rfqText);
    setStatus(copied ? messages.copied : messages.copyFailed, !copied);
    if (copied) trackAction("copy");
  });

  emailButton.addEventListener("click", function () {
    if (!rfqText) return;
    var subject = encodeURIComponent(generatedSubject());
    var body = encodeURIComponent(rfqText);
    trackAction("email");
    window.location.href = "mailto:renlongguandao@zohomail.cn?subject=" + subject + "&body=" + body;
  });

  whatsappButton.addEventListener("click", function () {
    if (!rfqText) return;
    var url = "https://wa.me/8613513483281?text=" + encodeURIComponent(rfqText);
    trackAction("whatsapp");
    window.open(url, "_blank", "noopener");
  });

  var params = new URLSearchParams(window.location.search);
  var market = (params.get("market") || "").toUpperCase();
  if (market === "UAE" || market === "AE") country.value = "United Arab Emirates";
  if (market === "SA" || market === "KSA" || market === "SAUDI") country.value = "Saudi Arabia";

  addLine(false);
  var productCode = (params.get("product") || "").toLowerCase();
  var productMap = {
    "steel-pipe": "Steel pipe / tube",
    "butt-weld": "Butt-weld fitting",
    "flange": "Flange",
    "forged": "Forged fitting",
    "pipe-cap": "Pipe cap",
    "custom": "Custom fabrication"
  };
  var firstProduct = linesWrap.querySelector('[data-field="product"]');
  if (firstProduct && productMap[productCode]) firstProduct.value = productMap[productCode];
  enableActions(false);
})();
