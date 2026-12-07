// JavaScript used in the Road Safety Awareness website

document.addEventListener("DOMContentLoaded", function () {
  // Show or hide the navigation menu on smaller screens.
  const menuButton = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-links");

  if (menuButton && navMenu) {
    menuButton.addEventListener("click", function () {
      navMenu.classList.toggle("open");

      if (navMenu.classList.contains("open")) {
        menuButton.setAttribute("aria-expanded", "true");
      } else {
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Update the driving safety checklist when a box is selected.
  const checkboxes = document.querySelectorAll(".safety-check");
  const progressText = document.getElementById("check-progress");
  const progressBar = document.getElementById("check-progress-bar");
  const checkMessage = document.getElementById("check-message");

  function updateChecklist() {
    const checkedCount = document.querySelectorAll(".safety-check:checked").length;
    const totalCount = checkboxes.length;

    if (progressText && progressBar) {
      progressText.textContent = checkedCount + " of " + totalCount + " items checked";
      progressBar.style.width = (checkedCount / totalCount * 100) + "%";
    }

    if (checkMessage) {
      if (checkedCount === totalCount) {
        checkMessage.textContent = "All checklist items are complete.";
      } else {
        checkMessage.textContent = "Complete the checklist.";
      }
    }
  }

  checkboxes.forEach(function (box) {
    box.addEventListener("change", updateChecklist);
  });

  // Check the quiz answers and show the score.
  const quizForm = document.getElementById("quiz-form");

  if (quizForm) {
    const answers = {
      q1: "b",
      q2: "a",
      q3: "a",
      q4: "c",
      q5: "b"
    };

    const errorMessage = document.getElementById("quiz-error");
    const resultBox = document.getElementById("quiz-result");

    quizForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let score = 0;
      let allAnswered = true;

      for (let question in answers) {
        const selected = quizForm.querySelector('input[name="' + question + '"]:checked');

        if (selected === null) {
          allAnswered = false;
        } else if (selected.value === answers[question]) {
          score++;
        }
      }

      // Form validation: do not show a score if an answer is missing.
      if (allAnswered === false) {
        errorMessage.textContent = "Please answer all the questions first.";
        resultBox.hidden = true;
        return;
      }

      errorMessage.textContent = "";

      let message = "You can read the rules and try again.";
      if (score === 5) {
        message = "All answers are correct. Well done!";
      } else if (score >= 3) {
        message = "Good attempt. Read the topics once more.";
      }

      resultBox.innerHTML = "<h2>Your score: " + score + " out of 5</h2><p>" + message + "</p>";
      resultBox.hidden = false;
    });

    quizForm.addEventListener("reset", function () {
      errorMessage.textContent = "";
      resultBox.hidden = true;
    });
  }
});
