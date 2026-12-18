const contactForm = document.querySelector('#contact-form');
const requiredFields = contactForm.querySelectorAll('[required]');
const submitButton = contactForm.querySelector('button[type="submit"]');
const successDialog = document.querySelector('#contact-success');
const emptyMessages = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  topic: '문의 분야를 선택해 주세요.',
  message: '문의 내용을 입력해 주세요.'
};

function validateField(field) {
  let message = '';

  if (!field.value.trim()) {
    message = emptyMessages[field.name];
  } else if (field.type === 'email' && field.validity.typeMismatch) {
    message = '이메일 주소 형식을 확인해 주세요.';
  }

  document.getElementById(field.id + '-error').textContent = message;
  field.setAttribute('aria-invalid', String(message !== ''));
}

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  requiredFields.forEach(validateField);

  const firstError = contactForm.querySelector('[aria-invalid="true"]');
  if (firstError) {
    firstError.focus();
    return;
  }

  successDialog.showModal();
});

requiredFields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validateField(field);
  });
});

document.querySelector('#close-success').addEventListener('click', () => successDialog.close());
submitButton.disabled = false;
