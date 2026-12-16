// Télécharge les photos d'origine (pleine résolution) de l'ancien site Wix
// et les range dans le dossier « a-trier » de chaque projet.
// Usage, depuis la racine du dépôt : node scripts/recuperer-photos-wix.mjs
// Les photos de « a-trier » ne sont pas publiées tant qu'elles ne sont pas
// déclarées dans le index.md du projet (avec un texte alt).
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const W = 'https://static.wixstatic.com/media/';

// [projet, nom du fichier, identifiant Wix] ; nom = catégorie + nom d'origine
const photos = [
  // Appartement de type haussmannien (/projet-1) : photos pas encore sur le nouveau site
  ['appartement-haussmannien', 'apres-20230310-121555', '3afee2_743def146c9f46c28fe2384c8d83f24a~mv2.jpg'],
  ['appartement-haussmannien', 'apres-20230310-121655', '3afee2_4dabc620183b49359c052187aa141275~mv2.jpg'],
  ['appartement-haussmannien', 'apres-20230310-123023', '3afee2_09b3031facfb47d982a9ce2cf75089a1~mv2.jpg'],
  ['appartement-haussmannien', 'croquis-cuisine-nb', '3afee2_7b8816ea6ae54db89aeb4c2adb869248~mv2.jpg'],
  ['appartement-haussmannien', 'avant-dscn0022', '4d5c18_bdbe051db894435ba206b2b3b0986fe1~mv2.jpg'],
  ['appartement-haussmannien', 'avant-dscn0025', '3afee2_67275e78a3814ac193bc5a0cb82a30af~mv2.jpg'],
  ['appartement-haussmannien', 'avant-dscn0016', '3afee2_bea62e6894624aa18da183c356e52bde~mv2.jpg'],

  // Ancien office notarial
  ['ancien-office-notarial', 'apres-img-1868', '3afee2_57b76dea0af243b5acdfdd4fbbf07ae6~mv2.jpg'],
  ['ancien-office-notarial', 'apres-img-1864', '3afee2_6db24dd57d1b44b98b0ad69abfe2ec1f~mv2.jpg'],
  ['ancien-office-notarial', 'apres-img-1862', '3afee2_c6a1ddd45255456898647145401c51d5~mv2.jpg'],
  ['ancien-office-notarial', 'apres-img-1871', '3afee2_22c94f0e49174b8ebf5023301e672618~mv2.jpg'],
  ['ancien-office-notarial', 'apres-img-1150', '3afee2_280142c0179d417b8d663f707b237ad1~mv2.jpg'],
  ['ancien-office-notarial', 'apres-img-1115', '3afee2_3fe259e825c34cd188e9798f0f040098~mv2.jpg'],
  ['ancien-office-notarial', 'avant-img-0311', '3afee2_8fdafa56c94a4ef78923c8ccb06e8af1~mv2.jpg'],
  ['ancien-office-notarial', 'avant-img-0298', '3afee2_f17472e119c240f6a43dc71e268fa759~mv2.jpg'],
  ['ancien-office-notarial', 'avant-img-0324', '3afee2_375318aabd5f41a2977314758db7d84f~mv2.jpg'],
  ['ancien-office-notarial', 'avant-img-0327', '3afee2_f823a8caea8246118b9501a585d7dd64~mv2.jpg'],

  // Maison des années 70 (/projet-2)
  ['maison-annees-70', 'croquis-2', '3afee2_ac7b32dc83024d00853945fe7ed0dd30~mv2.jpg'],
  ['maison-annees-70', 'apres-1', '3afee2_89b7267d0840434a8535838336547a9f~mv2.jpg'],
  ['maison-annees-70', 'croquis-1', '3afee2_18f91bcd84f04f969f40093ee5aaf5f3~mv2.jpg'],
  ['maison-annees-70', 'apres-3', '3afee2_7e6a3ecd90e8472b9a072ba4d65ef111~mv2.jpg'],
  ['maison-annees-70', 'avant-dscn0054', '3afee2_d20e8c384f4f430e874d12c2463dd842~mv2.jpg'],
  ['maison-annees-70', 'avant-dscn0058', '3afee2_fd151181935d416babaac11c139a7009~mv2.jpg'],

  // Réaménagement d'un appartement (esquisse)
  ['reamenagement-appartement', 'esquisse-2', '3afee2_289c4c67230647ce9e3be77095ebe3bd~mv2.jpg'],
  ['reamenagement-appartement', 'apres-img-6436', '3afee2_987ef27caa49499bac523eb9fff51080~mv2.jpg'],
  ['reamenagement-appartement', 'apres-img-6435', '3afee2_4bbebfa9043c44928d545f36d7c5eecd~mv2.jpg'],
  ['reamenagement-appartement', 'avant-etat-des-lieux', '3afee2_2232aa8591264a5686fe9e3343dda449~mv2.jpg'],

  // Division d'un appartement
  ['division-appartement', 'projet-1', '3afee2_0d3712702ed04403a4e7d73ef20f3737~mv2.jpg'],
  ['division-appartement', 'projet-2', '3afee2_3464a7c5468c4fdbb88918d5ecdd21c0~mv2.jpg'],
  ['division-appartement', 'projet-3', '3afee2_7067f11ed8564b9c98beadce22628f07~mv2.jpg'],
  ['division-appartement', 'projet-4', '3afee2_4038959a254745d8824e35541b50ffb8~mv2.jpg'],
  ['division-appartement', 'projet-5', '3afee2_1eec5263354f4fc48f941c5ed393a5d3~mv2.jpg'],
  ['division-appartement', 'projet-6', '3afee2_23f889be627e4a798312ebead780e8c8~mv2.jpg'],
  ['division-appartement', 'avant-1', '3afee2_4c44fbf8f5224a579f9dcc6d98f27c04~mv2.jpg'],

  // Mobilier sur mesure
  ['mobilier-sur-mesure', 'bureaux-1', '3afee2_019d1c6083f1470aa6aa9d8d58fe1c1c~mv2.jpg'],
  ['mobilier-sur-mesure', 'bureaux-5', '3afee2_0150dbbafcd14b08b28534dab44df010~mv2.jpg'],
  ['mobilier-sur-mesure', 'bureaux-3', '3afee2_172a02f7cb4e4809800ae858c126d9ee~mv2.jpg'],
  ['mobilier-sur-mesure', 'table-basse-beton-3', '3afee2_2acccd3b3ee94812a82270f06aa9d676~mv2.jpg'],
  ['mobilier-sur-mesure', 'table-basse-beton-1', '3afee2_a5fc45b060454f39a752587556cd1137~mv2.jpg'],
  ['mobilier-sur-mesure', 'table-basse-beton-2', '3afee2_3df460fc77db4d1c87ac904925e02b00~mv2.jpg'],
  ['mobilier-sur-mesure', 'bureau-acier-5', '3afee2_ed21c0f072dc45029ca634aa5e7a84f5~mv2.jpg'],
  ['mobilier-sur-mesure', 'bureau-acier-2', '3afee2_62c3c93731cc452f93c7c9f8cf94a223~mv2.jpg'],
  ['mobilier-sur-mesure', 'bureau-acier-6', '3afee2_377e5b5cc1e8429193b486fe1597bfdd~mv2.jpg'],
];

let ok = 0;
for (const [projet, nom, id] of photos) {
  const dossier = `src/content/projets/${projet}/a-trier`;
  const fichier = `${dossier}/${nom}.jpg`;
  if (existsSync(fichier)) {
    ok++;
    continue;
  }
  mkdirSync(dossier, { recursive: true });
  try {
    const r = await fetch(W + id);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    writeFileSync(fichier, Buffer.from(await r.arrayBuffer()));
    ok++;
    console.log('✓', fichier);
  } catch (e) {
    console.error('✗', fichier, e.message);
  }
}
console.log(`${ok}/${photos.length} photos présentes.`);
