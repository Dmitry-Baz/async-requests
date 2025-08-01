const itemsContainer = document.getElementById('items');
const loader = document.getElementById('loader');

// Функция для создания элемента валюты
function createCurrencyElement(charCode, value) {
  const item = document.createElement('div');
  item.className = 'item';
  
  const codeElement = document.createElement('div');
  codeElement.className = 'item__code';
  codeElement.textContent = charCode;
  
  const valueElement = document.createElement('div');
  valueElement.className = 'item__value';
  valueElement.textContent = value;
  
  const currencyElement = document.createElement('div');
  currencyElement.className = 'item__currency';
  currencyElement.textContent = 'руб.';
  
  item.append(codeElement, valueElement, currencyElement);
  return item;
}

// Функция для обработки успешного ответа
function handleSuccess(response) {
  // Очищаем контейнер
  itemsContainer.innerHTML = '';
  
  // Получаем объект с валютами
  const valutes = response.response.Valute;
  
  // Создаем элементы для каждой валюты
  for (const currencyCode in valutes) {
    const currency = valutes[currencyCode];
    const currencyElement = createCurrencyElement(currency.CharCode, currency.Value);
    itemsContainer.appendChild(currencyElement);
  }
  
  // Скрываем загрузчик
  loader.classList.remove('loader_active');
}

// Функция для обработки ошибок
function handleError() {
  alert('Произошла ошибка при загрузке курсов валют');
  loader.classList.remove('loader_active');
}

// Создаем и отправляем запрос
const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
xhr.responseType = 'json';

xhr.onload = function() {
  if (xhr.status === 200) {
    handleSuccess(xhr.response);
  } else {
    handleError();
  }
};

xhr.onerror = handleError;

// Показываем загрузчик перед отправкой запроса
loader.classList.add('loader_active');
xhr.send();

