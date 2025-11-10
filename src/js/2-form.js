const formData = {
  email: '',
  message: '',
};
const form = document.querySelector('.feedback-form');
const email = form.elements.email;
const message = form.elements.message;

document.addEventListener('DOMContentLoaded', restoreFormFields);
form.addEventListener('input', handleFormInputs);
form.addEventListener('submit', e => {
  e.preventDefault();
  handleFormSubmit();
});

function restoreFormFields() {
  const data = loadFromLS('feedback-form-state');
  if (!data) {
    return;
  }
  formData.email = email.value = data.email;
  formData.message = message.value = data.message;
}

function handleFormInputs() {
  formData.email = email.value.trim();
  formData.message = message.value.trim();
  saveToLS('feedback-form-state', formData);
}

function handleFormSubmit() {
  if (formData.email.trim() === '' || formData.message.trim() === '') {
    alert('Fill please all fields');
  } else {
    console.log(formData);
    formData.email = '';
    formData.message = '';
    form.reset();
    localStorage.removeItem('feedback-form-state');
  }
}

function saveToLS(key, value) {
  const json = JSON.stringify(value);
  localStorage.setItem(key, json);
}

function loadFromLS(key) {
  const json = localStorage.getItem(key);
  try {
    const value = JSON.parse(json);
    return value;
  } catch {
    return json;
  }
}
