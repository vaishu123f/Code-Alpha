const quotes = [
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" }
  ];
  
  function newQuote() {
    const random = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = `"${quotes[random].text}"`;
    document.getElementById("author").innerText = `– ${quotes[random].author}`;
  }
  
  newQuote(); // show one on load
  