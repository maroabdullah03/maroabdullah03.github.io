

document.addEventListener('DOMContentLoaded', function() {
    
    const sayHelloBtn = document.getElementById('say-hello-btn');

   
    if (sayHelloBtn) {
        sayHelloBtn.addEventListener('click', function() {
           
            alert('شكراً لزيارة موقعي! أتمنى لك يوماً سعيداً.');
        });
    }

    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('تم الانتقال إلى قسم: ' + this.innerText);
        });
    });
});