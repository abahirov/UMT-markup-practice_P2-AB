(function () {
  var itemsPerPage = 8;

  var list = document.getElementById("catalogue-list");
  var loadMoreButton = document.getElementById("catalogue-load-more");
  var statusMessage = document.getElementById("catalogue-status");
  var searchForm = document.getElementById("catalogue-search-form");
  var searchInput = document.getElementById("catalogue-search-input");

  if (!list || !loadMoreButton) {
    return;
  }

  // All app state (current page, active search query, seen ids) lives here,
  // in one place, per the assignment's requirement.
  var state = {
    page: 0,
    query: "",
    renderedIds: new Set(),
  };

  window.floraProducts = window.floraProducts || {};

  function buildCardMarkup() {
    return (
      '<li class="bouquet-card">' +
      '<img class="bouquet-card-image" loading="lazy" width="280" height="280" alt="" />' +
      '<h3 class="bouquet-title"></h3>' +
      '<p class="bouquet-price"></p>' +
      '<button type="button" class="button button-primary bouquet-order-button" data-open-detail-modal></button>' +
      "</li>"
    );
  }

  function fillCard(item, product) {
    var base = "./images/" + product.image;
    var img = item.querySelector(".bouquet-card-image");
    img.src = base + "@x1.jpg";
    img.setAttribute("srcset", base + "@x2.jpg 2x");
    img.alt = product.title + " bouquet";
    item.querySelector(".bouquet-title").textContent = product.title;
    item.querySelector(".bouquet-price").textContent = "$" + product.price;

    window.floraProducts[product.id] = product;
    var trigger = item.querySelector(".bouquet-order-button");
    trigger.textContent = "View Details";
    trigger.setAttribute("data-product-id", product.id);
  }

  function setStatus(message) {
    if (!statusMessage) {
      return;
    }
    if (!message) {
      statusMessage.hidden = true;
      statusMessage.textContent = "";
      return;
    }
    statusMessage.hidden = false;
    statusMessage.textContent = message;
  }

  function setLoadMoreLoading(isLoading) {
    loadMoreButton.disabled = isLoading;
    loadMoreButton.textContent = isLoading ? "Loading..." : "Show More";
  }

  async function fetchPage(page, options) {
    var append = options && options.append;

    if (!append) {
      setLoadMoreLoading(false);
      loadMoreButton.hidden = true;
      list.replaceChildren();
      state.renderedIds.clear();
      setStatus("Loading bouquets...");
    } else {
      setLoadMoreLoading(true);
    }

    try {
      // mockapi.io convention: `page`/`limit` for pagination, and a plain
      // field=value query param for filtering (partial match on strings).
      // (json-server instead uses `_page`/`_limit` and a `q` full-text param —
      // if you switch back to json-server locally, change these two lines.)
      var params = { page: page, limit: itemsPerPage };
      if (state.query) {
        params.title = state.query;
      }

      var response = await apiClient.get("/products", { params: params });
      var products = Array.isArray(response.data) ? response.data : [];

      // mockapi.io doesn't send a total-count header the way json-server does,
      // so the only reliable "no more pages" signal is a short/empty batch.
      var totalHeader = response.headers && response.headers["x-total-count"];
      var total = totalHeader ? Number(totalHeader) : null;

      // Guard against duplicates even if a page is re-requested.
      var freshProducts = products.filter(function (product) {
        if (state.renderedIds.has(product.id)) {
          return false;
        }
        state.renderedIds.add(product.id);
        return true;
      });

      if (freshProducts.length > 0) {
        var markup = freshProducts.map(buildCardMarkup).join("");
        list.insertAdjacentHTML("beforeend", markup);
        var items = list.querySelectorAll(":scope > .bouquet-card");
        var startIndex = items.length - freshProducts.length;
        for (var i = 0; i < freshProducts.length; i += 1) {
          fillCard(items[startIndex + i], freshProducts[i]);
        }
      }

      state.page = page;

      if (state.renderedIds.size === 0) {
        setStatus("No bouquets match your search.");
      } else {
        setStatus(null);
      }

      var reachedEnd = products.length < itemsPerPage || (total !== null && state.renderedIds.size >= total);
      loadMoreButton.hidden = reachedEnd;
    } catch (error) {
      setStatus(null);
      showErrorNotification(extractErrorMessage(error, "Could not load bouquets right now."));
      loadMoreButton.hidden = true;
    } finally {
      setLoadMoreLoading(false);
    }
  }

  function resetAndLoadFirstPage() {
    fetchPage(1, { append: false });
  }

  loadMoreButton.addEventListener("click", function () {
    fetchPage(state.page + 1, { append: true });
  });

  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }

  if (searchInput) {
    var debounceTimer;
    searchInput.addEventListener("input", function () {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(function () {
        state.query = searchInput.value.trim();
        resetAndLoadFirstPage();
      }, 300);
    });
  }

  resetAndLoadFirstPage();
})();
