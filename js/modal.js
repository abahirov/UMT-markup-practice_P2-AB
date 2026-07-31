(function () {
  var modal = document.getElementById("order-modal");
  var closeButton = document.getElementById("order-modal-close");
  var form = document.getElementById("order-modal-form");
  var productLabel = document.getElementById("order-modal-product");
  var catalogueList = document.getElementById("catalogue-list");

  if (!modal || !form) {
    return;
  }

  function openModal(productTitle) {
    if (productLabel) {
      productLabel.textContent = productTitle ? "For: " + productTitle : "";
    }
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    form.reset();
  }

  if (catalogueList) {
    catalogueList.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open-order-modal]");
      if (!trigger) {
        return;
      }
      openModal(trigger.getAttribute("data-product-title"));
    });
  }

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var formData = new FormData(form);
    var name = formData.get("name");
    showSuccessNotification("Thanks, " + name + "! We'll call you to confirm your order.");
    closeModal();
  });

  var subscribeForm = document.getElementById("footer-subscribe-form");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (event) {
      event.preventDefault();
      showSuccessNotification("You're subscribed! Watch your inbox for new arrivals.");
      subscribeForm.reset();
    });
  }
})();
