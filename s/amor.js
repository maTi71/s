const heart = document.querySelector('.heart');

heart.addEventListener('click', () => {
  heart.style.animation = 'vibrar 0.3s linear 2';
  setTimeout(() => {
    heart.style.animation = 'latido 1s infinite';
  }, 600);
});

const style = document.createElement('style');
style.textContent = `
@keyframes vibrar {
  0% { transform: translateX(0) scaleX(-1); }
  25% { transform: translateX(-5px) scaleX(-1); }
  50% { transform: translateX(5px) scaleX(-1); }
  75% { transform: translateX(-5px) scaleX(-1); }
  100% { transform: translateX(0) scaleX(-1); }
}`;

const botones = document.querySelectorAll('button');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    alert("Sabía que ibas a decir que sí, te amo 💘");
  });
});

document.head.appendChild(style);
