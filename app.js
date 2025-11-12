// Service Worker'ı kaydet
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(function(registration) {
        console.log('Service Worker başarıyla kaydedildi:', registration);
    }).catch(function(error) {
        console.log('Service Worker kaydı başarısız:', error);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const b12Card = document.getElementById('b12-reminder');
    const dVitaminCard = document.getElementById('d-vitamin-reminder');
    const permissionButton = document.getElementById('notification-permission');

    // Bildirim izni isteme butonu
    permissionButton.addEventListener('click', () => {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                alert('Bildirimlere izin verildi!');
                permissionButton.style.display = 'none';
                checkReminders(); // İzin verildikten sonra kontrol et
            } else {
                alert('Bildirimler olmadan hatırlatma yapamayız :(');
            }
        });
    });

    function showNotification(vitaminName, bodyText) {
        if (Notification.permission === 'granted') {
            navigator.serviceWorker.ready.then(registration => {
                registration.showNotification(vitaminName, {
                    body: bodyText,
                    icon: 'images/icon-192.png', // Bir ikon dosyası ekleyebilirsin
                    vibrate: [200, 100, 200], // Titreşim deseni
                });
            });
        }
    }

    function checkReminders() {
        const now = new Date().getTime();
        const oneDay = 24 * 60 * 60 * 1000;

        // B12 Kontrolü (2 günde bir)
        const lastB12 = localStorage.getItem('lastB12');
        if (!lastB12 || (now - lastB12 > 2 * oneDay)) {
            b12Card.textContent = "B12 vitaminini içme zamanı!";
            showNotification('Vitamin Zamanı!', 'Bugün B12 vitaminini içmeyi unutma!');
            // Not: Bildirim gösterildikten sonra tarihi güncellemek daha doğru olabilir.
            // Şimdilik basit tutuyoruz. Kullanıcı ilacı içtiğinde güncelleyebilir.
            // localStorage.setItem('lastB12', now);
        } else {
            const nextB12 = new Date(parseInt(lastB12) + 2 * oneDay);
            b12Card.textContent = `B12 için sonraki tarih: ${nextB12.toLocaleDateString()}`;
        }

        // D Vitamini Kontrolü (5 günde bir)
        const lastD = localStorage.getItem('lastD');
        if (!lastD || (now - lastD > 5 * oneDay)) {
            dVitaminCard.textContent = "D vitaminini içme zamanı!";
            showNotification('Vitamin Zamanı!', 'Bugün D vitaminini içmeyi unutma!');
            // localStorage.setItem('lastD', now);
        } else {
            const nextD = new Date(parseInt(lastD) + 5 * oneDay);
            dVitaminCard.textContent = `D Vitamini için sonraki tarih: ${nextD.toLocaleDateString()}`;
        }
    }

    // Sayfa yüklendiğinde kontrolleri başlat
    if (Notification.permission === 'granted') {
        permissionButton.style.display = 'none';
        checkReminders();
    } else {
        permissionButton.style.display = 'block';
    }
});

// Örnek: Vitamin içildiğinde tarihi güncellemek için konsoldan çağırabilirsiniz.
// localStorage.setItem('lastB12', new Date().getTime());
// localStorage.setItem('lastD', new Date().getTime());