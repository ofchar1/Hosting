// Script untuk Undangan Pernikahan

document.addEventListener('DOMContentLoaded', function() {
    const rsvpForm = document.getElementById('rsvp-form');

    rsvpForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const guests = document.getElementById('guests').value;
        const message = document.getElementById('message').value;

        // Simulasi pengiriman data (dalam aplikasi nyata, kirim ke server)
        alert(`Terima kasih, ${name}! RSVP Anda telah diterima untuk ${guests} tamu. Kami akan menghubungi Anda di ${email}.`);

        // Reset form
        rsvpForm.reset();
    });

    // Smooth scrolling untuk navigasi
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    console.log("Undangan Pernikahan siap!");
});
