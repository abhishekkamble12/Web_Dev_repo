const quotes = [
  "Honesty is the first chapter in the book of wisdom. – Thomas Jefferson",
  "Be yourself; everyone else is already taken. – Oscar Wilde",
  "In the middle of difficulty lies opportunity. – Albert Einstein",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "Do what you can, with what you have, where you are. – Theodore Roosevelt",
  "Life is really simple, but we insist on making it complicated. – Confucius",
  "The only way to do great work is to love what you do. – Steve Jobs",
  "Happiness is not something ready made. It comes from your own actions. – Dalai Lama",
  "You miss 100% of the shots you don’t take. – Wayne Gretzky",
  "The best way to predict the future is to invent it. – Alan Kay",
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "It does not matter how slowly you go as long as you do not stop. – Confucius",
  "Everything you can imagine is real. – Pablo Picasso",
  "Turn your wounds into wisdom. – Oprah Winfrey",
  "What we think, we become. – Buddha",
  "The journey of a thousand miles begins with one step. – Lao Tzu",
  "Don’t count the days, make the days count. – Muhammad Ali",
  "Act as if what you do makes a difference. It does. – William James",
  "You only live once, but if you do it right, once is enough. – Mae West",
  "Dream big and dare to fail. – Norman Vaughan"
];
const button =document.getElementById('button');
const quote = document.querySelector('h1');
button.addEventListener('click',()=>{
    const index =Math.floor(Math.random() *20);
    quote.textContent=quotes[index];

})