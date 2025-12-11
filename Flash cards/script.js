const flashcards = [
    { q: "What is Java?", a: "Java is an object-oriented programming language." },
    { q: "What is Python?", a: "Python is an interpreted, high-level programming language." },
    { q: "What is HTML?", a: "HTML stands for HyperText Markup Language." },
    { q: "What is CSS?", a: "CSS is used to style HTML documents." }
  ];
  
  let index = 0;
  
  function showCard() {
    document.getElementById("question").innerText = flashcards[index].q;
    const ans = document.getElementById("answer");
    ans.innerText = flashcards[index].a;
    ans.style.display = "none";
  }
  
  function showAnswer() {
    document.getElementById("answer").style.display = "block";
  }
  
  function nextCard() {
    index = (index + 1) % flashcards.length;
    showCard();
  }
  
  function prevCard() {
    index = (index - 1 + flashcards.length) % flashcards.length;
    showCard();
  }
  
  showCard();
  