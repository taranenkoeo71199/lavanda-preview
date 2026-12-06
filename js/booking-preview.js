
const service = document.querySelector('#service');
const requested = new URLSearchParams(location.search).get('service');
if ([...service.options].some(option => option.value === requested)) {
  service.value = requested;
}
const date = document.querySelector('#date');
date.min = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit',
}).format();
