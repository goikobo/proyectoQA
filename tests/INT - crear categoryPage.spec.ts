import { test, expect } from '@playwright/test';

test('QA Drupal - login', async ({ page }) => {
    //await page.goto('https://www.stg.ok-cloud.net/user/login/alternative');
    await page.goto('https://www.pt.qa.ok-cloud.net/user/login/alternative');

    await page.getByRole('textbox', { name: 'Username *' }).fill('devadmin');
    await page.getByRole('textbox', { name: 'Username *' }).press('Tab');
    await page.getByRole('textbox', { name: 'Password *' }).click();
    await page.getByRole('textbox', { name: 'Password *' }).fill('OKsom0sM4ch0ke!');
    await page.getByRole('button', { name: 'Log in' }).click();

    // crear una categoryPage nueva
    await page.getByRole('link', { name: 'Contenido Multichannel' }).click();
    await page.getByLabel('Primary tabs').getByRole('link', { name: 'Content' }).click();
    await page.getByRole('link', { name: '+Add content' }).click();
    await page.getByRole('link', { name: 'Category Page' }).click();
    await page.goto('https://www.pt.qa.ok-cloud.net/node/add/category_page');

    // Rellenar los datos básicos de la categoryPage
    await page.getByRole('textbox', { name: 'Page title *' }).fill('qc-pub-23015');
    await page.getByRole('textbox', { name: 'CMS ID *' }).fill('qc-pub-23015');
    await page.getByRole('button', { name: 'Topbar configuration' }).press('Tab');
    await page.getByRole('textbox', { name: 'Page Name *' }).click();
    await page.getByRole('textbox', { name: 'Page Name *' }).fill('qc-pub-23015');
    await page.getByLabel('Service type').selectOption('home');

    // añadir un MbMessage
    await page.getByRole('button', { name: 'Page Components' }).click();
    await page.getByRole('button', { name: 'Add Paragraph' }).click();
    await page.getByRole('textbox', { name: 'Search' }).click();
    await page.getByRole('textbox', { name: 'Search' }).fill('mess');
    await page.getByRole('img', { name: 'MbMessage' }).click();
    await page.getByRole('paragraph').click();
    await page.getByRole('cell', { name: 'Rich Text Editor, Editing' }).click();
    await page.getByText('Lorem ipsum dolor sit amet,').click();
    await page.getByText('Dos').nth(1).click();

    // añadir un MbProductHeader
    await page.getByRole('button', { name: 'Add Paragraph' }).click();
    await page.getByRole('img', { name: 'MbProductHeader', exact: true }).click();
    await page.locator('#edit-field-ok-components-1-top-type--XfUptcrBaB0').getByText('MbProductHeader').dblclick();
    await page.getByText('Skip to main content Toolbar').press('ControlOrMeta+c');
    await page.getByLabel('Size', { exact: true }).selectOption('1');
    await page.getByRole('button', { name: 'Breadcrumb' }).click();
    await page.getByRole('button', { name: 'Add Breadcrumb (NEW)' }).click();
    await page.getByRole('cell', { name: 'Breadcrumb (NEW) Collapse' }).getByLabel('Style').selectOption('light');
    await page.getByRole('textbox', { name: 'Links (value 1)' }).click();
    await page.getByRole('textbox', { name: 'Links (value 1)' }).fill('con');
    await page.getByText('Contacta con nosotros MB |').click();
    await page.getByText('Contacta con nosotros MB |').click();
    await page.getByText('Contacta con nosotros MB | Contacto', { exact: true }).click();
    await page.locator('#edit-field-ok-components-1-subform-field-ok-styles--h7CDfO2hMY4').selectOption('light');
    await page.getByRole('checkbox', { name: 'Show container text' }).check();
    await page.getByRole('textbox', { name: 'Title *', exact: true }).click();
    await page.getByRole('textbox', { name: 'Title *', exact: true }).fill('MbProductHeader Title');
    await page.getByRole('cell', { name: 'MbProductHeader Collapse' }).getByLabel('Rich Text Editor, Editing').click();
    await page.getByRole('cell', { name: 'MbProductHeader Collapse' }).getByLabel('Rich Text Editor, Editing').fill('MbProductHeader Subtitle');
    await page.getByRole('button', { name: 'Background' }).click();
    await page.getByRole('radio', { name: 'white-' }).check();

    // Manejo de imágenes (Desktop, Tablet, Mobile)
    await page.locator('#edit-field-ok-components-1-subform-field-image-large-entity-browser-entity-browser-open-modal--1htJN3JehGw').click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).setInputFiles('BHOBMX_Desktop.png');
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Select entities' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Use selected' }).click();

    await page.locator('#edit-field-ok-components-1-subform-field-image-medium-entity-browser-entity-browser-open-modal--EcVy8ii7GHo').click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).setInputFiles('BHOBMX_Tablet.png');
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Select entities' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Use selected' }).click();

    await page.locator('#edit-field-ok-components-1-subform-field-image-2x-entity-browser-entity-browser-open-modal--3Onn2mix_JM').click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).setInputFiles('BHOBMX_Mobile.png');
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Select entities' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Use selected' }).click();

    await page.getByRole('button', { name: 'Placeholder image' }).click();
    await page.locator('#edit-field-ok-components-1-subform-field-ok-image-entity-browser-entity-browser-open-modal--HOoMrJXTUHg').click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('link', { name: 'Select file' }).setInputFiles('mushrooms.png');
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Select entities' }).click();
    await page.locator('iframe[name="entity_browser_iframe_browse_files_modal"]').contentFrame().getByRole('button', { name: 'Use selected' }).click();

    // añadir CTA login
    await page.getByRole('button', { name: 'CTA' }).click();
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-add-more-browse--YH556cJVHIO').click();
    await page.getByRole('group', { name: 'Button' }).click();
    await page.getByRole('textbox', { name: 'URL *' }).click();
    await page.getByRole('textbox', { name: 'URL *' }).fill('<login>');
    await page.getByRole('textbox', { name: 'URL *' }).press('Tab');
    await page.getByRole('textbox', { name: 'Link text *' }).fill('Ir a login');

    // añadir CTA front
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-add-more-browse--DnmvYM142VY').click();
    await page.getByRole('img', { name: 'Button' }).click();
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-1-subform-field-ok-button-style--t_wWRjZe_U').selectOption('secondary');
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-1-subform-field-url-0-uri---9PCzHyQp8E').click();
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-1-subform-field-url-0-uri---9PCzHyQp8E').fill('<front>');
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-1-subform-field-url-0-uri---9PCzHyQp8E').press('Tab');
    await page.locator('#edit-field-ok-components-1-subform-field-ok-ctas-1-subform-field-url-0-title--gj32RNCy3jc').fill('Ir al front');
    await page.getByRole('checkbox', { name: 'Show App Marketplace links' }).check();
    await page.locator('#gin-sticky-edit-save-edit').click();
    await page.goto('https://www.pt.qa.ok-cloud.net/node/5953/edit');

});