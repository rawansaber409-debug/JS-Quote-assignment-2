var quoteText = document.getElementById("quoteText");
var authorText = document.getElementById("authorText");
var addQuote = document.getElementById("addQuote");
var arrayQuote = [
  {
    quote: "“Be yourself; everyone else is already taken.”",
    author: "― Oscar Wilde"
  },
  {
    quote: "“So many books, so little time.”",
    author: "― Frank Zappa"
  },
  {
    quote: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    author: "― Albert Einstein"
  },
  {
    quote: "“A room without books is like a body without a soul.”",
    author: "― Marcus Tullius Cicero"
  },
  {
    quote: "“You know you're in love when you can't fall asleep because reality is finally better than your dreams.”",
    author: "― Dr. Seuss"
  },
];
// random quote
addQuote.addEventListener("click" , function(){
  var index = Math.trunc(Math.random () * arrayQuote.length);
  console.log(index)
  quoteText.innerHTML = arrayQuote[index].quote;
  authorText.innerHTML = arrayQuote[index].author;
});
