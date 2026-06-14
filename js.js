document.addEventListener("DOMContentLoaded", function() {
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function() {
            navMenu.classList.toggle("active");
        });
    }
    const contactForm = document.getElementById("contactForm");
    const formResponse = document.getElementById("formResponse");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {

            const name = document.getElementById("name").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || message === "") {
                formResponse.style.color = "red";
                formResponse.textContent = "Lütfen Ad-Soyad ve Mesaj alanlarını boş bırakmayınız!";
            } else {
                formResponse.style.color = "green";
                formResponse.textContent = "Teşekkürler Sayın " + name + ", mesajınız başarıyla (simüle olarak) alındı.";
                contactForm.reset(); 
            }
        });
    }
});