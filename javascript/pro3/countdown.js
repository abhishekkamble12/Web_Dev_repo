const olympicDate = new Date(2028, 6, 14); // July 14, 2028
const currentDate = new Date();

const timeDiff = olympicDate.getTime() - currentDate.getTime(); // in milliseconds

const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

console.log(`Time until Olympics: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`);