/* ==== 担当C ==== */
/* お問合せフォーム（静的版）：必須チェック・メール一致チェック → thanks.html へ遷移。
   WordPress化の際は Contact Form 7 の検証に置き換えるため、このブロックごと削除してください。 */
(function () {
  'use strict';
  var form = document.getElementById('cform');
  if (!form) return;
  var mailRe = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;
  var setErr = function (el, msg) {
    var p = el.nextElementSibling;
    while (p && !p.classList.contains('cform__err')) p = p.nextElementSibling;
    el.classList.toggle('is-error', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (p) { p.textContent = msg || ''; p.hidden = !msg; }
  };
  var check = function (el) {
    var v = el.value.trim(), msg = '';
    if (!v) msg = el.id === 'f-email2' ? '確認用のメールアドレスを入力してください。' : '必須項目です。入力してください。';
    else if (el.type === 'email' && !mailRe.test(v)) msg = 'メールアドレスの形式が正しくありません（半角英数字）。';
    else if (el.id === 'f-email2' && v !== document.getElementById('f-email').value.trim()) msg = 'メールアドレスが一致しません。';
    setErr(el, msg);
    return !msg;
  };
  var fields = form.querySelectorAll('input[required], textarea[required]');
  fields.forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value) check(el); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    fields.forEach(function (el) { if (!check(el) && !first) first = el; });
    if (first) { first.focus(); return; }
    location.href = 'thanks.html';
  });
})();
/* ==== /担当C ==== */
