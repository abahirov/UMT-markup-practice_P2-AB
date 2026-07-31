(function () {
  var list = document.getElementById("feedback-list");
  var wrapper = document.querySelector(".feedback-slider-wrapper");
  if (!list || !wrapper) {
    return;
  }

  function buildCardMarkup() {
    return (
      '<li class="feedback-card">' +
      '<p class="feedback-text"></p>' +
      '<p class="feedback-author"></p>' +
      "</li>"
    );
  }

  function fillCard(item, feedback) {
    item.querySelector(".feedback-text").textContent = feedback.text;
    item.querySelector(".feedback-author").textContent = feedback.author;
  }

  async function loadFeedback() {
    try {
      var response = await apiClient.get("/feedbacks");
      var feedbacks = Array.isArray(response.data) ? response.data : [];

      list.replaceChildren();
      var markup = feedbacks.map(buildCardMarkup).join("");
      list.insertAdjacentHTML("beforeend", markup);

      var items = list.querySelectorAll(":scope > .feedback-card");
      for (var i = 0; i < feedbacks.length; i += 1) {
        fillCard(items[i], feedbacks[i]);
      }

      initSlider(wrapper, ".feedback-list");
    } catch (error) {
      showErrorNotification(extractErrorMessage(error, "Could not load feedback right now."));
    }
  }

  loadFeedback();
})();
