// Creacion de un script de prueba automatizada con Selenium WebDriver en JavaScript

// Importar las librerías necesarias
const { Builder, Browser, By } = require("selenium-webdriver");

(async function helloSelenium() {
  //Iniciar la sesión
  let driver = await new Builder().forBrowser(Browser.CHROME).build();

  //Realizar acciones en el navegador
  await driver.get("https://www.selenium.dev/selenium/web/web-form.html");

  //Solicitar información del navegador
  let title = await driver.getTitle();

  //Establecer una estrategia de espera
  await driver.manage().setTimeouts({ implicit: 500 });

  //Encuentra un elemento
  let textBox = await driver.findElement(By.name("my-text"));
  let submitButton = await driver.findElement(By.css("button"));

  //Tomar acción sobre el elemento
  await textBox.sendKeys("Selenium");
  await submitButton.click();

  //Solicitar información del elemento
  let message = await driver.findElement(By.id("message"));
  let value = await message.getText();

  //Finalizar la sesión
  await driver.quit();
})();
