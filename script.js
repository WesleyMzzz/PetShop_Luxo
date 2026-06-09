const phoneInputB = document.getElementById('phoneB');
const dateInputB = document.getElementById('dateB');
const formB = document.getElementById('bookingFormB');
const messageB = document.getElementById('messageB');

function setMinDateB() {
  const today = new Date();
  const isoToday = today.toISOString().split('T')[0];
  dateInputB.min = isoToday;
}

function applyPhoneMaskB(value) {
  const digits = value.replace(/\D/g, '');
  const d1 = digits.slice(0, 2);
  const d2 = digits.slice(2, 7);
  const d3 = digits.slice(7, 11);
  if (!d2) return `(${d1}`;
  if (!d3) return `(${d1}) ${d2}`;
  return `(${d1}) ${d2}-${d3}`;
}

phoneInputB.addEventListener('input', (event) => {
  event.target.value = applyPhoneMaskB(event.target.value);
});

formB.addEventListener('submit', (event) => {
  event.preventDefault();
  const selected = new Date(dateInputB.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selected < today) {
    messageB.textContent = 'A data não pode ser anterior a hoje.';
    messageB.style.color = '#ff9b9b';
    return;
  }

  messageB.textContent = 'Reserva confirmada! Aguarde nosso contato.';
  messageB.style.color = '#b4f5d4';
  formB.reset();
  setMinDateB();
});

setMinDateB();