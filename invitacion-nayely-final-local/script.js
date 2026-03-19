document.addEventListener('DOMContentLoaded', function () {
    // Removed the random movement functionality - button NO no longer escapes
    
    // Calendar implementation
    const calendarContainer = document.getElementById('calendar-container');
    if (calendarContainer) {
        const flatpickrCss = document.createElement('link');
        flatpickrCss.rel = 'stylesheet';
        flatpickrCss.href = 'https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css';
        document.head.appendChild(flatpickrCss);

        const flatpickrLocale = document.createElement('script');
        flatpickrLocale.src = 'https://cdn.jsdelivr.net/npm/flatpickr/dist/l10n/es.js';

        const flatpickrJs = document.createElement('script');
        flatpickrJs.src = 'https://cdn.jsdelivr.net/npm/flatpickr';

        flatpickrJs.onload = function () {
            flatpickrLocale.onload = function () {
                // Permitir seleccionar todos los días, incluyendo domingos
                calendarContainer._flatpickr = flatpickr(calendarContainer, {
                    inline: true,
                    enableTime: true,
                    dateFormat: "Y-m-d H:i",
                    minDate: "today",
                    locale: "es",
                    onDayCreate: function (dObj, dStr, fp, dayElem) {
                        // Opcional: destacar domingos visualmente pero permitir seleccionar
                        if (dayElem.dateObj.getDay() === 0) {
                            dayElem.title = "Domingo";
                            dayElem.style.backgroundColor = '#ffe0e0';
                        }
                    }
                });
            };
            document.body.appendChild(flatpickrLocale);
        };

        document.body.appendChild(flatpickrJs);
    }

    // Heart animation and WhatsApp sending for SI page
    const wish1Input = document.getElementById('wish1');
    const wish2Input = document.getElementById('wish2');
    const heartIcon = document.getElementById('heart-icon');
    const sendWhatsappBtn = document.getElementById('send-whatsapp');

    function updateHeart() {
        const wish1Filled = wish1Input.value.trim() !== '';
        const wish2Filled = wish2Input.value.trim() !== '';

        let progress = 0;
        if (wish1Filled) progress += 0.5;
        if (wish2Filled) progress += 0.5;

        if (progress === 0) {
            heartIcon.textContent = "🤍";
            heartIcon.classList.remove("latido");
        } else if (progress === 0.5) {
            heartIcon.textContent = "💖";
            heartIcon.classList.remove("latido");
        } else if (progress === 1) {
            heartIcon.textContent = "❤️";
            heartIcon.classList.add("latido");
            setTimeout(() => heartIcon.classList.remove("latido"), 600);
        }

        let scale = 1 + progress * 0.8;
        heartIcon.style.transform = `scale(${scale})`;
        heartIcon.style.transition = 'transform 0.3s ease';
    }

    if (wish1Input && wish2Input && heartIcon && sendWhatsappBtn) {
        wish1Input.addEventListener('input', updateHeart);
        wish2Input.addEventListener('input', updateHeart);
        updateHeart();

        sendWhatsappBtn.addEventListener('click', function (event) {
            event.preventDefault();

            // 🎉 Lanza confeti
            confetti({
                particleCount: 150,
                spread: 80,
                origin: { y: 0.6 }
            });

            const wish1 = wish1Input.value.trim();
            const wish2 = wish2Input.value.trim();
            const selectedDate = calendarContainer._flatpickr?.selectedDates[0];
            const formattedDate = selectedDate
                ? selectedDate.toLocaleString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: 'numeric'
                })
                : 'No se seleccionó fecha';

            let message = `¡Nayely dijo que SÍ! 🎉\n\nFernando quiere estos dos deseos y una fecha para ti:\n\n`;
            message += `Deseo 1: ${wish1}\n`;
            message += `Deseo 2: ${wish2}\n`;
            message += `Fecha y Hora Sugerida: ${formattedDate}\n\n`;
            message += `¡Espero que te guste!`;

            const whatsappUrl = `https://wa.me/51967372554?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    // WhatsApp sending for NO page
    const sendWhatsappNoBtn = document.getElementById('send-whatsapp-no');
    if (sendWhatsappNoBtn) {
        sendWhatsappNoBtn.addEventListener('click', function (event) {
            event.preventDefault();

            const message = `Hola Fernando, recibí tu invitación. Gracias por ser sincero conmigo. Espero que estés bien y que encontres la felicidad que mereces. 💙`;

            const whatsappUrl = `https://wa.me/51967372554?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});
