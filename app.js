document.querySelector(".menu-toggle").addEventListener("click", () => {
  document.querySelector(".menu").classList.toggle("show");
});

document.getElementById('formContato').addEventListener('submit', function(e) {
  e.preventDefault();

  const seuNumero = "5585994280150"; 
  const nome = document.getElementById('nome').value;
  const tel = document.getElementById('telefone').value;
  const email = document.getElementById('email').value;
  const msg = document.getElementById('mensagem').value;
  const texto = `Olá! Meu nome é ${nome}.
Telefone/WhatsApp: ${tel}
E-mail: ${email}
Mensagem: ${msg}`;
  const url = `https://wa.me/${seuNumero}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');

});

document.getElementById('formContato').addEventListener('submit', function(e) {
  e.preventDefault();

  const seuNumero = "558599428-0150"; 
  const nome = document.getElementById('nome').value;
  const tel = document.getElementById('telefone').value;
  const email = document.getElementById('email').value;
  const msg = document.getElementById('mensagem').value;
  const texto = `Olá! Meu nome é ${nome}.
Telefone/WhatsApp: ${tel}
E-mail: ${email}
Mensagem: ${msg}`;
  const url = `https://wa.me/${seuNumero}?text=${encodeURIComponent(texto)}`;
  window.open(url, '_blank');
});

