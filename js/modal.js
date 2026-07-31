(function () {
  var detailModal = document.getElementById("detail-modal");
  var detailClose = document.getElementById("detail-modal-close");
  var detailImage = document.getElementById("detail-modal-image");
  var detailTitle = document.getElementById("detail-modal-title");
  var detailPrice = document.getElementById("detail-modal-price");
  var detailDescription = document.getElementById("detail-modal-description");
  var detailQuantity = document.getElementById("detail-modal-quantity");
  var addToCartButton = document.getElementById("detail-modal-add-to-cart");
  var catalogueList = document.getElementById("catalogue-list");

  var orderModal = document.getElementById("order-modal");
  var orderClose = document.getElementById("order-modal-close");
  var orderTitle = document.getElementById("order-modal-title");
  var orderForm = document.getElementById("order-modal-form");

  var currentOrderContext = null;

  function anyModalOpen() {
    return (
      (detailModal && detailModal.classList.contains("is-open")) ||
      (orderModal && orderModal.classList.contains("is-open"))
    );
  }

  function syncBodyScrollLock() {
    document.body.classList.toggle("modal-open", anyModalOpen());
  }

  function openDetailModal(product) {
    if (!detailModal) {
      return;
    }
    var base = "./images/" + product.image;
    detailImage.src = base + "@x1.jpg";
    detailImage.setAttribute("srcset", base + "@x2.jpg 2x");
    detailImage.alt = product.title + " bouquet";
    detailTitle.textContent = product.title;
    detailPrice.textContent = "$" + product.price;
    detailDescription.textContent = product.description;
    detailQuantity.value = 1;

    currentOrderContext = product;

    detailModal.classList.add("is-open");
    syncBodyScrollLock();
  }

  function closeDetailModal() {
    if (!detailModal) {
      return;
    }
    detailModal.classList.remove("is-open");
    syncBodyScrollLock();
  }

  function openOrderModal() {
    if (!orderModal) {
      return;
    }
    if (orderTitle) {
      orderTitle.textContent = currentOrderContext
        ? "Order: " + currentOrderContext.title
        : "Place Your Order";
    }
    orderModal.classList.add("is-open");
    syncBodyScrollLock();
  }

  function closeOrderModal() {
    if (!orderModal) {
      return;
    }
    orderModal.classList.remove("is-open");
    syncBodyScrollLock();
    orderForm.reset();
  }

  if (catalogueList) {
    catalogueList.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open-detail-modal]");
      if (!trigger) {
        return;
      }
      var productId = trigger.getAttribute("data-product-id");
      var product = window.floraProducts && window.floraProducts[productId];
      if (product) {
        openDetailModal(product);
      }
    });
  }

  if (addToCartButton) {
    addToCartButton.addEventListener("click", function () {
      closeDetailModal();
      openOrderModal();
    });
  }

  if (detailClose) {
    detailClose.addEventListener("click", closeDetailModal);
  }
  if (orderClose) {
    orderClose.addEventListener("click", closeOrderModal);
  }

  if (detailModal) {
    detailModal.addEventListener("click", function (event) {
      if (event.target === detailModal) {
        closeDetailModal();
      }
    });
  }
  if (orderModal) {
    orderModal.addEventListener("click", function (event) {
      if (event.target === orderModal) {
        closeOrderModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
      return;
    }
    if (orderModal && orderModal.classList.contains("is-open")) {
      closeOrderModal();
    } else if (detailModal && detailModal.classList.contains("is-open")) {
      closeDetailModal();
    }
  });

  if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var formData = new FormData(orderForm);
      var name = formData.get("name");
      showSuccessNotification("Thanks, " + name + "! We'll call you to confirm your order.");
      closeOrderModal();
    });
  }

  var subscribeForm = document.getElementById("footer-subscribe-form");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", function (event) {
      event.preventDefault();
      showSuccessNotification("You're subscribed! Watch your inbox for new arrivals.");
      subscribeForm.reset();
    });
  }
})();
