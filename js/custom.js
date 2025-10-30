/* caau3*/
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('toggleFeatures');
  const box = document.getElementById('features');
  if (!btn || !box) return;


  btn.addEventListener('click', function () {
    box.hidden = !box.hidden;                             
   
  });
});

// CÂU 4 
$(function () {
  var $form = $('#contactForm');
  if (!$form.length) return;

  function setErr($el, $err, msg){
    $err.text(msg || '');
    $el.toggleClass('invalid', !!msg);
  }

  $form.on('submit', function(e){
    e.preventDefault();

    var $name = $('#name');
    var $email = $('#email');
    var $message = $('#message');

    
    $('.error-text').text('');
    $form.find('.invalid').removeClass('invalid');

    var ok = true;

    if (!$name.val().trim()){ setErr($name, $('#err-name'), 'Name không được để trống'); ok = false; }

    var em = $email.val().trim();
    var emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em);
    if (!em){ setErr($email, $('#err-email'), 'Email không được để trống'); ok = false; }
    else if (!emailOk){ setErr($email, $('#err-email'), 'Email phải chứa "@" và có "." tên miền'); ok = false; }

    if (!$message.val().trim()){ setErr($message, $('#err-message'), 'Message không được để trống'); ok = false; }

    if (ok){
      alert('Gửi liên hệ thành công!');
      e.target.reset();
    }
  });


  $('#contactForm input, #contactForm textarea').on('input', function(){
    $(this).removeClass('invalid');
    $('#err-' + this.id).text('');
  });
});