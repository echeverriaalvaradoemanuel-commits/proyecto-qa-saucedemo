// Pruebas automatizadas de SauceDemo.
// Cada prueba lleva el mismo ID del caso manual (matriz de Excel).
// Cada prueba abre su propia sesión (Playwright crea un navegador limpio por prueba).
const { test, expect } = require('@playwright/test');

const CLAVE = 'secret_sauce'; // clave pública de prueba que muestra la misma página

async function iniciarSesion(page, usuario) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(usuario);
  await page.getByPlaceholder('Password').fill(CLAVE);
  await page.getByRole('button', { name: 'Login' }).click();
}

// Lee los precios de la lista y los convierte en números
async function leerPrecios(page) {
  const textos = await page.getByTestId('inventory-item-price').allInnerTexts();
  return textos.map((t) => Number(t.replace('$', '')));
}

test('CP-01 Inicio de sesión con usuario válido', async ({ page }) => {
  await iniciarSesion(page, 'standard_user');
  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByTestId('title')).toHaveText('Products');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});

test('CP-02 Inicio de sesión con usuario bloqueado', async ({ page }) => {
  await iniciarSesion(page, 'locked_out_user');
  await expect(page.getByTestId('error')).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.'
  );
  await expect(page).not.toHaveURL(/inventory\.html/);
});

test('CP-03 Inicio de sesión con campos vacíos', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');
  await expect(page).not.toHaveURL(/inventory\.html/);
});

test('CP-04 Ordenar productos por precio de menor a mayor', async ({ page }) => {
  await iniciarSesion(page, 'standard_user');
  await page.getByTestId('product-sort-container').selectOption('lohi');
  const precios = await leerPrecios(page);
  const ordenados = [...precios].sort((a, b) => a - b);
  expect(precios).toEqual(ordenados);
  expect(precios[0]).toBe(7.99);
  expect(precios[precios.length - 1]).toBe(49.99);
});

test('CP-05 Ordenar por precio con problem_user', async ({ page }) => {
  await iniciarSesion(page, 'problem_user');
  await page.getByTestId('product-sort-container').selectOption('lohi');
  const precios = await leerPrecios(page);
  const ordenados = [...precios].sort((a, b) => a - b);
  // Resultado esperado: la lista queda ordenada igual que con standard_user
  expect(precios).toEqual(ordenados);
});

test('CP-07 Carrito con valores límite 0, 1 y 6 productos', async ({ page }) => {
  await iniciarSesion(page, 'standard_user');
  const contador = page.getByTestId('shopping-cart-badge');
  const botonesAgregar = page.getByRole('button', { name: 'Add to cart' });

  // Límite 0: sin productos no aparece el contador
  await expect(contador).toHaveCount(0);

  // Límite 1: se agrega el primer producto
  await botonesAgregar.first().click();
  await expect(contador).toHaveText('1');

  // Límite 6 (máximo): se agregan los otros cinco
  while ((await botonesAgregar.count()) > 0) {
    await botonesAgregar.first().click();
  }
  await expect(contador).toHaveText('6');

  // Vuelta a 0: se quitan todos y el contador desaparece
  const botonesQuitar = page.getByRole('button', { name: 'Remove' });
  while ((await botonesQuitar.count()) > 0) {
    await botonesQuitar.first().click();
  }
  await expect(contador).toHaveCount(0);
});

test('CP-09 Datos del comprador con problem_user', async ({ page }) => {
  await iniciarSesion(page, 'problem_user');
  await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Ana');
  await page.getByPlaceholder('Last Name').fill('Prueba');
  await page.getByPlaceholder('Zip/Postal Code').fill('110111');
  // Resultado esperado: cada campo conserva lo que se escribió
  await expect(page.getByPlaceholder('First Name')).toHaveValue('Ana');
  await expect(page.getByPlaceholder('Last Name')).toHaveValue('Prueba');
});

test('CP-10 Compra completa y cierre de sesión', async ({ page }) => {
  await iniciarSesion(page, 'standard_user');
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Ana');
  await page.getByPlaceholder('Last Name').fill('Prueba');
  await page.getByPlaceholder('Zip/Postal Code').fill('110111');
  await page.getByRole('button', { name: 'Continue' }).click();

  // El total debe ser la suma del subtotal y el impuesto
  const subtotal = Number((await page.getByTestId('subtotal-label').innerText()).split('$')[1]);
  const impuesto = Number((await page.getByTestId('tax-label').innerText()).split('$')[1]);
  const total = Number((await page.getByTestId('total-label').innerText()).split('$')[1]);
  expect(subtotal).toBe(29.99);
  expect(total).toBeCloseTo(subtotal + impuesto, 2);

  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');

  // Cierre de sesión
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.getByTestId('logout-sidebar-link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});
