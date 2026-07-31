(function () {
  var list = document.getElementById("bestsellers-list");
  var wrapper = document.querySelector(".bestsellers-slider-wrapper");
  if (!list || !wrapper) {
    return;
  }

  function buildCardMarkup() {
    return (
      '<li class="bouquet-card">' +
      '<picture>' +
      '<source type="image/webp" class="bouquet-card-webp-source" />' +
      '<img class="bouquet-card-image" loading="lazy" width="380" height="380" alt="" />' +
      "</picture>" +
      '<h3 class="bouquet-title"></h3>' +
      '<p class="bouquet-description"></p>' +
      '<p class="bouquet-price"></p>' +
      "</li>"
    );
  }

  function fillCard(item, product) {
    var base = "./images/" + product.image;
    var source = item.querySelector(".bouquet-card-webp-source");
    source.setAttribute("srcset", base + "@x1.webp 1x, " + base + "@x2.webp 2x");

    var img = item.querySelector(".bouquet-card-image");
    img.src = base + "@x1.jpg";
    img.setAttribute("srcset", base + "@x2.jpg 2x");
    img.alt = product.title + " bouquet";

    item.querySelector(".bouquet-title").textContent = product.title;
    item.querySelector(".bouquet-description").textContent = product.description;
    item.querySelector(".bouquet-price").textContent = "$" + product.price;
  }

  async function loadBestsellers() {
    try {
      var response = await apiClient.get("/products", {
        params: { featured: true },
      });
      var products = Array.isArray(response.data) ? response.data : [];

      list.replaceChildren();
      var markup = products.map(buildCardMarkup).join("");
      list.insertAdjacentHTML("beforeend", markup);

      var items = list.querySelectorAll(":scope > .bouquet-card");
      for (var i = 0; i < products.length; i += 1) {
        fillCard(items[i], products[i]);
      }

      initSlider(wrapper, ".bestsellers-list");
    } catch (error) {
      showErrorNotification(extractErrorMessage(error, "Could not load bestsellers right now."));
    }
  }

  loadBestsellers();
})();
