import { test, expect } from '@playwright/test';

import { Environment } from '../models/environment';
import entornosData from '../data/environments.json';

const entornos: Environment[] = entornosData;

test('Gatsby: obtener las versiones de los entornos', async ({ page }) => {

    for (const entorno of entornos) {
        const fileDeployVersion = "/deploy-version.txt";
        const fileSitemap = "/sitemap.xml";
        await page.goto(`${entorno.url}${fileDeployVersion}`);
        const version = await page.locator('pre').textContent();
        const version2 = version.trim();
        console.log(`Entorno: ${entorno.entorno}  País: ${entorno.pais} Gatsby Version: ` + version2);
    };

});