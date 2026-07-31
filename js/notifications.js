function ensureNotificationRoot() {
  var root = document.getElementById("notification-root");
  if (!root) {
    root = document.createElement("div");
    root.id = "notification-root";
    root.className = "notification-root";
    root.setAttribute("aria-live", "polite");
    document.body.appendChild(root);
  }
  return root;
}

function showErrorNotification(message) {
  var root = ensureNotificationRoot();
  var element = document.createElement("div");
  element.className = "notification notification-error";
  element.textContent = message;
  root.appendChild(element);

  window.setTimeout(function () {
    element.remove();
  }, 6000);
}

function showSuccessNotification(message) {
  var root = ensureNotificationRoot();
  var element = document.createElement("div");
  element.className = "notification notification-success";
  element.textContent = message;
  root.appendChild(element);

  window.setTimeout(function () {
    element.remove();
  }, 6000);
}
