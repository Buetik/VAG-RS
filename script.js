// Яндекс карта
ymaps.ready(init);
function init(){
  var myMap = new ymaps.Map("map", {
      center: [59.946301, 30.432850], // координаты Партизанская 15 к1, СПб
      zoom: 16
  });
  var myPlacemark = new ymaps.Placemark([59.946301, 30.432850], {
      hintContent: 'VAG Автосервис RS',
      balloonContent: 'Санкт-Петербург, Партизанская улица, 15к1с2'
  });
  myMap.geoObjects.add(myPlacemark);
}

// Карусель отзывов
let testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

function showNextTestimonial(){
  testimonials[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
}

setInterval(showNextTestimonial, 4000); // смена каждые 4 секунды

// Форма отправки в Telegram
const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e){
  e.preventDefault();
  const name = form.name.value;
  const phone = form.phone.value;
  const message = form.message.value;

  const token = 'ВАШ_TELEGRAM_BOT_TOKEN';
  const chat_id = 'ВАШ_CHAT_ID';
  const text = `Новое сообщение с сайта:\nИмя: ${name}\nТелефон: ${phone}\nСообщение: ${message}`;

  fetch(`https://api.telegram.org/bot${token}/sendMessage?chat_id=${chat_id}&text=${encodeURIComponent(text)}`)
    .then(response => {
      if(response.ok){
        document.getElementById('formResult').innerText = 'Сообщение отправлено!';
        form.reset();
      } else {
        document.getElementById('formResult').innerText = 'Ошибка при отправке.';
      }
    })
    .catch(err => {
      document.getElementById('formResult').innerText = 'Ошибка при отправке.';
    });
});
