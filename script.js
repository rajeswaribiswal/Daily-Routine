// Initialize scroll indicator functionality
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for timeline sections
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
  });
});

/**
 * Handles clicks on subject cards to show details.
 * @param {string} subject - The subject code (dsa, dbms, java, python).
 */
function openSubject(subject) {
  const subjects = {
    dsa: {
      title: "Data Structures & Algorithms",
      description: "Deep diving into complex data structures like Graphs, Trees, and Trie. Mastering dynamic programming and advanced sorting algorithms."
    },
    dbms: {
      title: "Database Management Systems",
      description: "Working with SQL and NoSQL databases. Focus on normalization, ACID properties, and query optimization."
    },
    java: {
      title: "Object-Oriented Programming (JAVA)",
      description: "Learning robust Java development, including inheritance, polymorphism, and collections framework."
    },
    python: {
      title: "Automation & Machine Learning (PYTHON)",
      description: "Using Python for scripting, web scraping, and building foundational machine learning models."
    }
  };

  const data = subjects[subject];
  if (data) {
    alert(`${data.title}\n\n${data.description}`);
  }
}

/**
 * Checks the routine quiz answers provided by the user.
 */
function checkAnswers() {
  const answers = {
    q1: "wake",
    q2: "brush",
    q3: "gets",
    q4: "eats",
    q5: "pack"
  };

  let score = 0;
  let total = Object.keys(answers).length;
  let feedback = "";

  for (let i = 1; i <= total; i++) {
    const userInput = document.getElementById(`q${i}`).value.toLowerCase().trim();
    if (userInput === answers[`q${i}`]) {
      score++;
      document.getElementById(`q${i}`).style.borderColor = "green";
    } else {
      document.getElementById(`q${i}`).style.borderColor = "red";
    }
  }

  const resultElement = document.getElementById('quiz-result');
  if (score === total) {
    resultElement.innerText = "Excellent! All answers are correct. 🌟";
    resultElement.style.color = "green";
  } else {
    resultElement.innerText = `You got ${score} out of ${total} correct. Keep practicing!`;
    resultElement.style.color = "var(--primary-color)";
  }
}