const topicButtons = document.querySelectorAll("[data-topic]");
const topics = document.querySelectorAll(".topic");

topicButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        topics.forEach(function (topic) {
            topic.hidden = topic.id !== button.dataset.topic;
        });
        topicButtons.forEach(function (item) {
            const active = item === button;
            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", active);
        });
    });
});

function showResult(id, text) {
    document.getElementById(id).textContent = text;
}

function showMessage(id, text, error = false) {
    const message = document.getElementById(id);
    message.textContent = text;
    message.classList.toggle("error", error);
}

function readNumber(id) {
    const value = document.getElementById(id).value.trim();
    return value === "" ? NaN : Number(value);
}

function formatMoney(value) {
    return value.toLocaleString("ru-RU", { maximumFractionDigits: 2 }) + " ₽";
}

document.getElementById("order-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const status = document.getElementById("order-status").value;
    const userRole = document.getElementById("user-role").value;
    const isShipped = document.getElementById("order-shipped").checked;
    const activeStatus = status === "new" || status === "processing";
    const allowedRole = userRole === "owner" || userRole === "admin";
    const canCancel = activeStatus && allowedRole && (!isShipped || userRole === "admin");

    if (userRole === "guest") {
        showResult("order-result", "У вас нет доступа к этому заказу");
    } else if (status === "completed") {
        showResult("order-result", "Ваш заказ завершен");
    } else {
        showResult(
            "order-result",
            canCancel ? "Отмена заказа разрешена" : "Отмена заказа запрещена",
        );
    }
});

function showMultiples() {
    const numbers = [];
    for (let i = 1; i <= 30; i++) {
        if (i % 3 === 0) {
            numbers.push(i);
        }
    }
    showResult("multiples-result", numbers.join(", "));
}

function calculateCart() {
    let total = 0;
    const steps = [];
    for (let i = 1; i <= 6; i++) {
        total += 250;
        steps.push("Товар № " + i + ": сумма " + formatMoney(total));
    }
    steps.push("Итого: " + formatMoney(total));
    showResult("cart-result", steps.join("\n"));
}

function countParity() {
    let even = 0;
    let odd = 0;
    for (let i = 1; i <= 25; i++) {
        if (i % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }
    showResult("parity-result", "Чётных: " + even + "\nНечётных: " + odd);
}

function handleOrders() {
    const messages = [];
    for (let i = 1; i <= 10; i++) {
        if (i === 8) {
            messages.push("Заказ № 8: обработка остановлена");
            break;
        }
        if (i === 3 || i === 6) {
            messages.push("Заказ № " + i + " отменён");
            continue;
        }
        messages.push("Заказ № " + i + " обработан");
    }
    showResult("orders-result", messages.join("\n"));
}

function checkPin() {
    let result = "Попытки закончились";
    for (let attempt = 1; attempt <= 3; attempt++) {
        const pin = prompt("Введите учебный PIN-код. Попытка " + attempt + " из 3");
        if (pin === null) {
            result = "Ввод отменён";
            break;
        }
        if (pin === "2468") {
            result = "Код верный";
            break;
        }
    }
    showResult("pin-result", result);
}

function checkPrime() {
    const number = 29;
    let isPrime = number > 1;
    for (let i = 2; i * i <= number; i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
    showResult("prime-result", number + (isPrime ? " — простое число" : " — не простое число"));
}

function checkAge(age) {
    if (age < 18) {
        return "Доступ запрещён";
    }
    return "Доступ разрешён";
}

function showAge() {
    const age = readNumber("age-input");
    if (!Number.isInteger(age) || age < 0 || age > 150) {
        showResult("age-result", "Введите целый возраст от 0 до 150.");
        return;
    }
    const examples = [16, 18, 25];
    const lines = ["Ваш возраст " + age + ": " + checkAge(age), "", "Примеры:"];
    examples.forEach(function (example) {
        lines.push(example + ": " + checkAge(example));
    });
    showResult("age-result", lines.join("\n"));
}

function calculateDiscount(price, discount) {
    if (!Number.isFinite(discount) || discount < 0 || discount > 50) {
        return "Некорректная скидка";
    }
    return price - (price * discount) / 100;
}

function showDiscount() {
    const price = readNumber("discount-price");
    const discount = readNumber("discount-percent");
    if (!Number.isFinite(price) || price < 0) {
        showResult("discount-result", "Введите корректную неотрицательную цену.");
        return;
    }
    const result = calculateDiscount(price, discount);
    showResult(
        "discount-result",
        typeof result === "number" ? "После скидки: " + formatMoney(result) : result,
    );
}

function countEven(start, end) {
    let count = 0;
    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            count++;
        }
    }
    return count;
}

function showEven() {
    const start = readNumber("range-start");
    const end = readNumber("range-end");
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end) {
        showResult("even-result", "Введите целые числа. Начало должно быть не больше конца.");
        return;
    }
    if (end - start > 1000000) {
        showResult("even-result", "Для этого примера выберите диапазон до 1 000 000 чисел.");
        return;
    }
    showResult("even-result", "Количество чётных чисел: " + countEven(start, end));
}

function validatePassword(password) {
    let hasDigit = false;
    let hasUppercase = false;
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= "0" && password[i] <= "9") {
            hasDigit = true;
        }
        if (password[i] >= "A" && password[i] <= "Z") {
            hasUppercase = true;
        }
    }
    return password.length >= 8 && hasDigit && hasUppercase;
}

function showPassword() {
    const password = document.getElementById("password-input").value;
    showResult(
        "password-result",
        validatePassword(password)
            ? "true — пароль соответствует условиям"
            : "false — нужно 8 символов, цифра и заглавная латинская буква",
    );
}

function formalGreeting(name) {
    return "Здравствуйте, " + name + "!";
}

function friendlyGreeting(name) {
    return "Привет, " + name + "!";
}

function createMessage(name, callback) {
    return callback(name);
}

function showGreeting() {
    const name = document.getElementById("greeting-name").value.trim();
    if (!name) {
        showResult("greeting-result", "Введите имя.");
        return;
    }
    showResult(
        "greeting-result",
        createMessage(name, formalGreeting) + "\n" + createMessage(name, friendlyGreeting),
    );
}

function applyDiscount(total) {
    return total * 0.85;
}

function addDelivery(total) {
    return total + 350;
}

function processOrder(total, operation) {
    return operation(total);
}

function showOperation() {
    const total = readNumber("operation-total");
    if (!Number.isFinite(total) || total < 0) {
        showResult("operation-result", "Введите корректную неотрицательную стоимость.");
        return;
    }
    const discounted = processOrder(total, applyDiscount);
    const delivered = processOrder(total, addDelivery);
    showResult(
        "operation-result",
        "Со скидкой 15%: " + formatMoney(discounted) + "\nС доставкой: " + formatMoney(delivered),
    );
}

function chooseOperation() {
    function addDelivery(price) {
        return price + 350;
    }

    function applyDiscount(price) {
        return price * 0.9;
    }

    function processOrder(price, deliveryFunc, discountFunc) {
        if (price < 3000) {
            return deliveryFunc(price);
        }
        return discountFunc(price);
    }

    const input = prompt("Введите стоимость заказа в рублях:", "3000");
    if (input === null) {
        showResult("choice-result", "Ввод отменён");
        return;
    }
    const price = Number(input.trim().replace(",", "."));
    if (!input.trim() || !Number.isFinite(price) || price < 0) {
        showResult("choice-result", "Введите корректную неотрицательную стоимость.");
        return;
    }
    const result = processOrder(price, addDelivery, applyDiscount);
    const operation = price < 3000 ? "Добавлена доставка 350 ₽" : "Применена скидка 10%";
    showResult("choice-result", operation + "\nИтого: " + formatMoney(result));
}

function processArrays() {
    const orders = [450, 1200, 850, 3000, 1750, 600, 4200];
    const largeOrders = orders.filter(function (total) {
        return total >= 1000;
    });
    const discountedOrders = largeOrders.map(function (total) {
        return total * 0.9;
    });
    const firstLargeOrder = orders.find(function (total) {
        return total > 2500;
    });
    const firstCheapIndex = orders.findIndex(function (total) {
        return total < 700;
    });
    const removeIndex = orders.findIndex(function (total) {
        return total === 850;
    });
    if (removeIndex !== -1) {
        orders.splice(removeIndex, 1);
    }
    const lines = [
        "1. От 1000 ₽: " + largeOrders.join(", "),
        "2. Со скидкой 10%: " + discountedOrders.join(", "),
        "3. Первый дороже 2500 ₽: " + firstLargeOrder,
        "4. Индекс первого дешевле 700 ₽: " + firstCheapIndex + " (индексы начинаются с 0)",
        "5. Удалён заказ на 850 ₽. Его индекс: " + removeIndex,
        "6. Оставшиеся заказы:",
    ];
    orders.forEach(function (total, index) {
        lines.push("Заказ №" + (index + 1) + ": " + total + " руб.");
    });
    showResult("arrays-result", lines.join("\n"));
}

const exercises = {
    multiples: showMultiples,
    cart: calculateCart,
    parity: countParity,
    orders: handleOrders,
    pin: checkPin,
    prime: checkPrime,
    age: showAge,
    discount: showDiscount,
    even: showEven,
    password: showPassword,
    greeting: showGreeting,
    operation: showOperation,
    choice: chooseOperation,
    arrays: processArrays,
};

document.querySelectorAll("[data-run]").forEach(function (button) {
    button.addEventListener("click", exercises[button.dataset.run]);
});

let tasks = [];
let editingTask = -1;
let foundTask = -1;
const taskInput = document.getElementById("task-input");

function createButton(text, className, handler) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.className = className;
    button.addEventListener("click", handler);
    return button;
}

function resetTaskEditing() {
    editingTask = -1;
    taskInput.value = "";
    document.getElementById("task-submit").textContent = "Добавить";
    document.getElementById("task-cancel").hidden = true;
}

function renderTasks() {
    const list = document.getElementById("task-list");
    list.replaceChildren();
    document.getElementById("tasks-count").textContent = "Всего: " + tasks.length;
    if (tasks.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty-state";
        empty.textContent = "Пока ничего не запланировано. Добавьте первую задачу.";
        list.append(empty);
    }
    tasks.forEach(function (task, index) {
        const item = document.createElement("li");
        item.className = "task-row";
        item.classList.toggle("found", index === foundTask);
        const number = document.createElement("small");
        number.className = "task-index";
        number.textContent = String(index + 1).padStart(2, "0");
        const title = document.createElement("span");
        title.textContent = task;
        const edit = createButton("Изменить", "button secondary", function () {
            editingTask = index;
            taskInput.value = task;
            document.getElementById("task-submit").textContent = "Сохранить";
            document.getElementById("task-cancel").hidden = false;
            showMessage("task-message", "Измените название в поле выше.");
            taskInput.focus();
        });
        const remove = createButton("Удалить", "button secondary", function () {
            tasks.splice(index, 1);
            foundTask = -1;
            resetTaskEditing();
            renderTasks();
            showMessage("task-message", "Задача удалена.");
        });
        item.append(number, title, edit, remove);
        list.append(item);
    });
}

document.getElementById("task-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const text = taskInput.value.trim();
    if (!text) {
        showMessage("task-message", "Введите название задачи.", true);
        return;
    }
    const duplicate = tasks.includes(text) && tasks.indexOf(text) !== editingTask;
    if (duplicate) {
        showMessage("task-message", "Такая задача уже есть в списке.", true);
        return;
    }
    if (editingTask === -1) {
        tasks.push(text);
        showMessage("task-message", "Задача добавлена.");
    } else {
        tasks[editingTask] = text;
        showMessage("task-message", "Задача изменена.");
    }
    foundTask = -1;
    resetTaskEditing();
    renderTasks();
    taskInput.focus();
});

document.getElementById("task-search").addEventListener("click", function () {
    const text = taskInput.value.trim();
    foundTask = tasks.indexOf(text);
    renderTasks();
    if (!text) {
        showMessage("task-message", "Введите полное название задачи для поиска.", true);
    } else if (foundTask === -1) {
        showMessage("task-message", "Задача не найдена.", true);
    } else {
        showMessage("task-message", "Задача найдена под номером " + (foundTask + 1) + ".");
    }
});

document.getElementById("task-cancel").addEventListener("click", function () {
    resetTaskEditing();
    showMessage("task-message", "Редактирование отменено.");
});

let books = [
    { id: 1, title: "Мастер и Маргарита", author: "Михаил Булгаков", year: 1967, available: true },
    {
        id: 2,
        title: "Преступление и наказание",
        author: "Фёдор Достоевский",
        year: 1866,
        available: false,
    },
    { id: 3, title: "Евгений Онегин", author: "Александр Пушкин", year: 1833, available: true },
];
let nextBookId = 4;
let availableOnly = false;
let bookQuery = "";
const currentYear = new Date().getFullYear();
document.getElementById("book-year").max = currentYear;

function renderBooks() {
    const list = document.getElementById("book-list");
    list.replaceChildren();
    let visibleBooks = books;
    if (availableOnly) {
        visibleBooks = books.filter(function (book) {
            return book.available;
        });
    }
    if (bookQuery) {
        const foundBook = visibleBooks.find(function (book) {
            return book.title.toLowerCase().includes(bookQuery.toLowerCase());
        });
        visibleBooks = foundBook ? [foundBook] : [];
    }
    visibleBooks.forEach(function (book) {
        const row = document.createElement("article");
        row.className = "book-row";
        const details = document.createElement("div");
        details.className = "book-details";
        const title = document.createElement("h3");
        title.className = "book-title";
        title.textContent = book.title;
        const author = document.createElement("p");
        author.className = "book-author";
        author.textContent = book.author;
        const meta = document.createElement("div");
        meta.className = "book-meta";
        const year = document.createElement("span");
        year.className = "book-year";
        year.textContent = book.year + " г.";
        const status = document.createElement("span");
        status.className = book.available ? "badge" : "badge issued";
        status.textContent = book.available ? "В наличии" : "Выдана";
        meta.append(year, status);
        details.append(title, author, meta);
        const actions = document.createElement("div");
        actions.className = "book-actions";
        const toggle = createButton(
            book.available ? "Выдать" : "Вернуть",
            "book-action",
            function () {
                book.available = !book.available;
                showMessage(
                    "book-message",
                    book.available ? "Книга возвращена на полку." : "Книга выдана читателю.",
                );
                renderBooks();
            },
        );
        toggle.setAttribute("aria-label", (book.available ? "Выдать: " : "Вернуть: ") + book.title);
        const remove = createButton("Удалить", "delete-button", function () {
            const index = books.findIndex(function (item) {
                return item.id === book.id;
            });
            if (index !== -1) {
                books.splice(index, 1);
            }
            showMessage("book-message", "Книга удалена из коллекции.");
            renderBooks();
        });
        remove.setAttribute("aria-label", "Удалить книгу: " + book.title);
        actions.append(toggle, remove);
        row.append(details, actions);
        list.append(row);
    });
    const availableCount = books.filter(function (book) {
        return book.available;
    }).length;
    showResult("books-total", books.length);
    showResult("books-available", availableCount);
    showResult("books-issued", books.length - availableCount);
    showResult("books-count", "Показано: " + visibleBooks.length);
    let message = "";
    if (visibleBooks.length === 0) {
        if (bookQuery) {
            message = "Книга не найдена. Измените запрос или сбросьте фильтры.";
        } else if (availableOnly && books.length > 0) {
            message = "Все книги сейчас выданы читателям.";
        } else {
            message = "На полке пока пусто. Добавьте первую книгу.";
        }
    }
    showResult("book-list-message", message);
    document.getElementById("all-books").classList.toggle("active", !availableOnly);
    document.getElementById("all-books").setAttribute("aria-pressed", !availableOnly);
    document.getElementById("available-books").classList.toggle("active", availableOnly);
    document.getElementById("available-books").setAttribute("aria-pressed", availableOnly);
}

document.getElementById("book-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const title = document.getElementById("book-title").value.trim();
    const author = document.getElementById("book-author").value.trim();
    const year = readNumber("book-year");
    if (!title || !author) {
        showMessage("book-message", "Заполните название и автора.", true);
        return;
    }
    if (!Number.isInteger(year) || year < 1 || year > currentYear) {
        showMessage("book-message", "Введите целый год от 1 до " + currentYear + ".", true);
        return;
    }
    books.push({ id: nextBookId, title: title, author: author, year: year, available: true });
    nextBookId++;
    event.target.reset();
    resetBookFilters();
    showMessage("book-message", "Книга добавлена. Приятного чтения!");
});

document.getElementById("book-search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    bookQuery = document.getElementById("book-search").value.trim();
    renderBooks();
});

document.getElementById("book-search").addEventListener("input", function () {
    if (!this.value.trim()) {
        bookQuery = "";
        renderBooks();
    }
});

document.getElementById("all-books").addEventListener("click", function () {
    availableOnly = false;
    renderBooks();
});

document.getElementById("available-books").addEventListener("click", function () {
    availableOnly = true;
    renderBooks();
});

function resetBookFilters() {
    availableOnly = false;
    bookQuery = "";
    document.getElementById("book-search").value = "";
    renderBooks();
}

document.getElementById("reset-books").addEventListener("click", resetBookFilters);

renderTasks();
renderBooks();
