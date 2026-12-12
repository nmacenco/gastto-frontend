import {expect, test} from "@playwright/test";

test("shows the planned production deletion terms on the privacy page", async ({page}) => {
  await page.goto("/privacy-policy");

  await expect(page.getByRole("heading", {level: 1, name: "Política de Privacidad"})).toBeVisible();
  await expect(page.getByText(/La eliminación de cuenta está habilitada en producción/)).toBeVisible();
  await expect(page.getByText(/El borrado no elimina ni modifica tu hoja de cálculo/)).toBeVisible();
  await expect(page.getByText(/Aiven aloja Redis en producción/)).toBeVisible();
  await expect(page.getByRole("link", {name: "Contactar a Gastto en Telegram"})).toHaveAttribute("href", "https://t.me/gastto_bot");
});
