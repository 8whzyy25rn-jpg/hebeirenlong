(function () {
  var fields = Array.prototype.slice.call(document.querySelectorAll("[data-cert-field]"));
  if (!fields.length) return;

  var title = document.getElementById("cert-detail-title");
  var text = document.getElementById("cert-detail-text");
  var why = document.getElementById("cert-detail-why");

  function activate(field) {
    fields.forEach(function (item) {
      item.classList.toggle("is-active", item === field);
      item.setAttribute("aria-pressed", item === field ? "true" : "false");
    });
    title.textContent = field.dataset.title;
    text.textContent = field.dataset.detail;
    why.textContent = field.dataset.why;
  }

  fields.forEach(function (field) {
    field.addEventListener("click", function () {
      activate(field);
    });
  });

  activate(fields[0]);
})();
