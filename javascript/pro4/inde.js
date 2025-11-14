const body = document.querySelector('body');
    body.addEventListener('click', (e) => {
      console.log(e.clientX, e.clientY);

      const circleElement = document.createElement('div');
      circleElement.classList.add('circle');

      const colors = ['red', 'blue', 'orange', 'green'];
      circleElement.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

      circleElement.style.top = `${e.clientY}px`;
      circleElement.style.left = `${e.clientX}px`;

      body.appendChild(circleElement);
    })