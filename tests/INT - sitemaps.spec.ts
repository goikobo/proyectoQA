import { test } from '@playwright/test';
import { Environment } from '../models/environment';
import entornosData from '../data/environments.json';

import fs from 'fs';
import path from 'path';

// --- Configuración y Constantes ---
const RUTA_EVIDENCIAS = "evidencias/";

const entornos: Environment[] = entornosData;

// --- Funciones Auxiliares ---

/** Extrae y limpia la versión del deploy */
async function getDeployVersion(page, baseUrl) {
    await page.goto(`${baseUrl}/deploy-version.txt`);
    const content = await page.locator('pre').textContent();
    return content.trim(); // Reemplaza el regex complejo por un simple trim
}

/** Busca duplicados en el contenido XML */
function findDuplicateLinks(xmlContent) {
    const locRegex = /<loc>(.*?)<\/loc>/g;
    const matches = xmlContent.match(locRegex) || [];
    const links = matches.map(val => val.replace(/<\/?loc>/g, ''));

    const seen = new Set();
    const duplicates = links.filter(link => {
        if (seen.has(link)) return true;
        seen.add(link);
        return false;
    });

    return { total: links.length, duplicates };
}

// --- Test Principal ---

test.only('Gatsby: auditoría de sitemaps y generación de archivos', async ({ page }) => {
    // Asegurar que la carpeta de evidencias existe
    if (!fs.existsSync(RUTA_EVIDENCIAS)) fs.mkdirSync(RUTA_EVIDENCIAS);

    for (const config of GATSBY_URLS) {
        const { url, fSitemap, pais } = config;

        try {
            console.log(`\n--- Procesando: ${pais} ---`);

            // 1. Obtener Versión
            const version = await getDeployVersion(page, url);
            const baseFileName = `${pais}_DepVer_${version}_sitemap`;
            const sitemapUrl = `${url}/${fSitemap}`;

            // 2. Procesar XML
            const response = await page.request.get(sitemapUrl);
            if (!response.ok()) throw new Error(`Error HTTP: ${response.status()}`);

            const xmlPuro = await response.text();
            const { total, duplicates } = findDuplicateLinks(xmlPuro);

            console.log(`${pais} - Enlaces encontrados: ${total}`);

            if (duplicates.length > 0) {
                console.warn(`⚠️ Duplicados en ${pais}:`, duplicates);
            } else {
                console.log(`✅ ${pais} - Sin duplicados.`);
            }

            // 3. Guardar Archivos
            fs.writeFileSync(path.join(RUTA_EVIDENCIAS, `${baseFileName}.xml`), xmlPuro);

            await page.goto(sitemapUrl);
            await page.pdf({ path: path.join(RUTA_EVIDENCIAS, `${baseFileName}.pdf`) });

            console.log(`✨ Archivos generados para ${pais}`);

        } catch (error) {
            console.error(`❌ Error procesando ${pais}:`, error.message);
        }
    }
});