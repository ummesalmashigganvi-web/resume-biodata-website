$(function () {
  $('#year').text(new Date().getFullYear());
  $('.menu-toggle').on('click', function () {
    $('.nav').toggleClass('open');
  });
  $('#printPage').on('click', function () {
    window.print();
  });
  $('#contactForm').on('submit', function (event) {
    event.preventDefault();
    $('#formNote').text('Thanks! This is a front-end demo. Connect Formspree, Netlify Forms or a backend to receive messages.');
    this.reset();
  });
});
