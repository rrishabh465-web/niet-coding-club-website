"use strict";

document.addEventListener("DOMContentLoaded", () => {
  setupMenu();
  setupJoinForm();
  setupEventFilters();
  setupCurrentYear();
});

function setupMenu() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-nav");

  if (!(menuButton instanceof HTMLButtonElement) || !(navigation instanceof HTMLElement)) {
    return;
  }

  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

function setupJoinForm() {
  const form = document.querySelector("#join-form");

  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  const rules = [
    { id: "name", errorId: "name-error", message: "Enter at least 3 letters.", test: (value) => /^[A-Za-z ]{3,}$/.test(value) },
    { id: "email", errorId: "email-error", message: "Enter a valid email address.", test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) },
    { id: "phone", errorId: "phone-error", message: "Enter a 10-digit mobile number starting with 6 to 9.", test: (value) => /^[6-9]\d{9}$/.test(value) },
    { id: "message", errorId: "message-error", message: "Write at least 10 characters.", test: (value) => value.length >= 10 }
  ];

  const message = document.querySelector("#message");
  const counter = document.querySelector("#message-count");

  if (message instanceof HTMLTextAreaElement && counter instanceof HTMLElement) {
    const updateCount = () => {
      counter.textContent = `${message.value.length} / ${message.maxLength} characters`;
    };

    message.addEventListener("input", updateCount);
    updateCount();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let errors = 0;
    let firstInvalidField = null;

    for (const rule of rules) {
      const field = document.getElementById(rule.id);
      const errorMessage = document.getElementById(rule.errorId);

      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !(errorMessage instanceof HTMLElement)) {
        throw new Error(`Join form is missing the field or error message for "${rule.id}".`);
      }

      const isValid = rule.test(field.value.trim());
      errorMessage.textContent = isValid ? "" : rule.message;
      field.setAttribute("aria-invalid", String(!isValid));

      if (!isValid) {
        errors += 1;
        firstInvalidField = firstInvalidField || field;
      }
    }

    const status = document.querySelector("#form-status");

    if (errors > 0) {
      window.alert(`Please correct ${errors} field${errors === 1 ? "" : "s"}.`);
      if (status instanceof HTMLElement) {
        status.textContent = "Please correct the highlighted fields and try again.";
      }
      firstInvalidField.focus();
      return;
    }

    window.alert("Thank you! Your details passed validation. This demo does not send or save submissions.");
    form.reset();
    rules.forEach((rule) => {
      const field = document.getElementById(rule.id);
      const errorMessage = document.getElementById(rule.errorId);
      if (field instanceof HTMLElement) {
        field.setAttribute("aria-invalid", "false");
      }
      if (errorMessage instanceof HTMLElement) {
        errorMessage.textContent = "";
      }
    });
    if (message instanceof HTMLTextAreaElement && counter instanceof HTMLElement) {
      counter.textContent = `0 / ${message.maxLength} characters`;
    }
    if (status instanceof HTMLElement) {
      status.textContent = "Details validated successfully. Nothing was sent or saved.";
    }
  });
}

function setupEventFilters() {
  const eventList = document.querySelector("[data-event-list]");
  const buttons = document.querySelectorAll("[data-filter]");

  if (!(eventList instanceof HTMLElement) || buttons.length === 0) {
    return;
  }

  const cards = eventList.querySelectorAll("[data-event-status]");
  const emptyMessage = document.querySelector("[data-filter-empty]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!(button instanceof HTMLButtonElement)) {
        return;
      }

      const filter = button.dataset.filter;
      let visibleCards = 0;

      cards.forEach((card) => {
        const shouldShow = filter === "all" || card.getAttribute("data-event-status") === filter;
        card.toggleAttribute("hidden", !shouldShow);
        if (shouldShow) {
          visibleCards += 1;
        }
      });

      buttons.forEach((filterButton) => {
        if (filterButton instanceof HTMLButtonElement) {
          filterButton.setAttribute("aria-pressed", String(filterButton === button));
        }
      });

      if (emptyMessage instanceof HTMLElement) {
        emptyMessage.toggleAttribute("hidden", visibleCards > 0);
      }
    });
  });
}

function setupCurrentYear() {
  document.querySelectorAll("[data-current-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });
}
