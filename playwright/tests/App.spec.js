const { test, expect } = require("@playwright/test");
const user = require("../user");

test("Успешная авторизация", async ({ page }) => {
    test.setTimeout(90000);

    // Открываем страницу авторизации
    await page.goto("https://netology.ru/?modal=sign_in", {
        waitUntil: "domcontentloaded",
        timeout: 60000
    });

    // Выбираем вход по электронной почте
    await page.locator("text=Другие способы входа").click();
    await page.locator("text=Войти по почте").click();

    // Заполняем форму
    await page.locator('input[name="email"]').fill(user.email);
    await page.locator('input[name="password"]').fill(user.password);

    // Нажимаем кнопку входа
    await page.locator('[data-testid="login-submit-btn"]').click();

    await page.waitForTimeout(3000);

    // Проверяем успешную авторизацию
    await expect(
        page.locator('[role="heading"][aria-level="2"]:has-text("Здравствуйте")')       // Где-то здесь программа неработает
    ).toBeVisible({
        timeout: 30000
    });
});

test("Неуспешная авторизация", async ({ page }) => {
    test.setTimeout(90000);

    // Открываем страницу авторизации
    await page.goto("https://netology.ru/?modal=sign_in", {
        waitUntil: "domcontentloaded",
        timeout: 60000
    });

    // Выбираем вход по электронной почте
    await page.locator("text=Другие способы входа").click();
    await page.locator("text=Войти по почте").click();

    // Вводим email и неправильный пароль
    await page.locator('input[name="email"]').fill(user.email);
    await page.locator('input[name="password"]').fill("123");

    // Нажимаем кнопку входа
    await page.locator('[data-testid="login-submit-btn"]').click();

    // Проверяем сообщение об ошибке
    await expect(
        page.locator('[data-testid="login-error-hint"]')            // Где-то тут программа не работает
    ).toContainText("Вы ввели неправильно логин или пароль.");

});