/**
 * One-time pass: add the new "Dinner" venue tag to Denver Gems (restaurants)
 * that are a real option for an evening meal, so the Spots → Meals → Dinner
 * filter can exclude breakfast/brunch-only spots, cafes, bakeries, dessert
 * shops, markets, food trucks and drinks-first bars.
 *
 * Drafted from tags (has a dinner-type cuisine, not just Brunch/Dessert/
 * Sandwiches) plus a description sweep, then every ambiguous gem — anything
 * also tagged Brunch & Breakfast, Cafe, Coffee, Grocery & Market, a bar with
 * light food, or a food truck — was reviewed by hand. This ID list is the
 * audit trail, not a regex auto-apply.
 *
 * Deliberately left untagged (uncertain; tag by hand in the editor if they
 * do dinner): Olive & Finch, Leven Supply, Odie B's, Pint's Pub, The Carriage
 * House, Denver Central Market, Mango House, Little Finch, Odell's Bagel.
 *
 * Additive and idempotent: gems that already carry "Dinner" are skipped;
 * no other tags are touched.
 *
 * Usage:
 *   npx tsx --env-file=.env scripts/add-dinner-tag.ts            # dry run (default)
 *   npx tsx --env-file=.env scripts/add-dinner-tag.ts --apply    # writes changes
 */
import "dotenv/config";
import { eq } from "drizzle-orm";
import { db } from "../server/db";
import { restaurants } from "@shared/schema";

const APPLY = process.argv.includes("--apply");

const ADD_DINNER: number[] = [
  1, // A5 Steakhouse
  170, // Adelita's
  108, // Adobo
  104, // Adrift
  2, // African Grill and Bar
  3, // Alma Fonda Fina
  127, // Aloy Modern Thai
  4, // Alteño
  91, // Angelo's
  5, // Annette
  231, // Ash & Agave
  6, // Ash'Kara
  254, // Atelier by Radex
  220, // Avanti
  7, // Baekga
  8, // Bar Dough
  111, // Barcelona Wine Bar
  9, // Barolo Grill
  92, // Bastien's
  10, // BearLeek
  11, // Beckon
  173, // Bigsby's Folly
  180, // Bistro Barbès
  255, // Bistro Vendôme
  12, // Blackbelly Market
  14, // Boombots Pasta Shop
  299, // Bosphorus
  15, // Boychick
  249, // Brasserie Brixton
  98, // Broadway 10
  17, // BRUTØ
  281, // Cafe Jordano
  18, // Carmine's Italian Restaurant
  19, // Carne
  190, // Cart Driver - LoHi
  142, // Cart Driver - RiNo
  270, // Casa Juani
  97, // Catfish King
  152, // Champagne Tiger
  278, // Chef Zorba’s
  248, // Chez Maggie
  230, // Chicken Riot
  234, // ChoLon
  20, // Chopstix Fusion
  21, // Cimera
  138, // City O' City
  22, // Colorado Sake Co. Tasting Room
  297, // Com Nha Kitchen & Bar
  23, // Coperta
  280, // Coriander Flavors of India
  209, // Corrine
  24, // Corsica Wine Bar
  90, // Cuba Cuba
  25, // Cucina Bella
  284, // Dae Gee
  126, // Daughter Thai Kitchen & Bar
  262, // Dear Emilia
  178, // DiMio Pasta
  283, // Domo
  27, // Dough Counter
  147, // Duo
  26, // Dân Dã
  128, // El Five
  106, // El Taco De Mexico
  286, // Evoke 1923
  265, // Fino
  272, // Fire Restaurant & Lounge
  28, // Fish N Beer
  307, // Florence Supper Club
  29, // Fortune Nong Jia Le
  31, // Frasca Food & Wine
  256, // GB Fish & Chips
  107, // Ginger Pig
  226, // Gladys
  131, // Glo Noodle House
  93, // Guard and Grace
  32, // Gusto
  259, // Heretik
  33, // Hey Kiddo
  34, // Hop Alley
  194, // Hops and Pie
  36, // Izakaya Den
  38, // Jovavina's Broken Italian
  39, // Kawa Ni
  40, // Kike's Red Tacos
  41, // Kizaki
  276, // Konjo Ethiopian Food
  42, // Kumoya
  43, // La Chiva
  44, // La Diabla Pozole y Mezcal
  45, // La Foret
  303, // La Vie En Rose
  250, // Le Bibloquet
  252, // Le French
  116, // Linger
  296, // Little Arthur’s at Out of the Barrel Taproom
  315, // Little Kitsune
  184, // Lo Stella Ristorante
  285, // Los Dos Potrillos
  47, // Luchador Taco & More
  48, // Lucina Eatery
  261, // Madeline
  50, // major tom
  51, // MAKfam
  52, // Malinche Audio Bar
  224, // Mama Joe's Biscuits & BBQ
  191, // Marbella Wine Bar
  288, // Marco’s Coal Fired
  53, // Margot
  96, // Ma’s Kitchen
  129, // Mercantile
  55, // Mezcaleria Alma
  260, // Milpero
  274, // Miya Moon
  225, // Molino Chido
  56, // Molotov Kitschen + Cocktails
  316, // Monarch
  313, // Mother Other
  57, // Mr Oso
  130, // Nana’s Dim Sum & Dumplings
  308, // Noodles by Nina
  59, // Nozomi
  60, // O Lien Kitchen
  298, // Ochag Bar & Grill
  269, // Olivia Pasta
  223, // Osterio Alberico
  179, // Ototo
  227, // Pema
  314, // Petit Chelou
  293, // Pho & Bar
  63, // Pig and Tiger
  64, // Point Easy
  174, // Potager
  153, // Quality Italian
  177, // Queen of Sheba
  183, // range Restaurant
  311, // Re Tre
  208, // Red Square
  65, // Restaurant Olivia
  247, // Rioja
  99, // Riot BBQ
  301, // Risica
  124, // Room for Milly
  117, // Root Down
  66, // Rougarou
  306, // Rōmyō
  67, // Safta
  167, // Señor Bear
  105, // Smōk Barbecue
  300, // Soda Club
  69, // Somebody People
  139, // Spice Room
  70, // Spuntino
  155, // Star Kitchen
  72, // Sushi by Scratch
  103, // sắp sửa
  290, // Tacos El Comelon
  73, // TAG Burger Bar
  74, // Tavernetta
  75, // Temaki Den
  257, // The Abbey Tavern
  76, // The Bindery
  258, // The British Bulldog
  273, // The Cherry Cricket
  172, // The Cooper Lounge
  166, // The Ethiopian Restaurant
  310, // The Plimoth
  277, // The Post
  154, // The Post Chicken & Beer
  85, // The Wolf's Tailor
  182, // there...
  77, // Tikka Grill
  312, // Toad Kitchen
  143, // Tocabe, An American Indian Eatery
  78, // Tofu Story
  291, // Tommy’s Thai
  187, // Torta Grill
  79, // Traveling Mercies
  95, // Trybal African Speakeasy
  80, // Uchi
  263, // Uchika
  81, // Ukiyo
  149, // Ultreia
  89, // Uncle
  145, // Urban Burma
  268, // Vaultaire
  82, // Venice Ristorante
  141, // Vital Root
  289, // Welton Street Cafe
  114, // Wildflower
  84, // Wok Spicy
  86, // Woody's Wings N Things
  193, // Work and Class
  87, // Xiquita Restaurante y Bar
  146, // Yemen Grill
  88, // Yuan Wonton
];

async function main() {
  let changed = 0;
  for (const id of ADD_DINNER) {
    const [r] = await db.select().from(restaurants).where(eq(restaurants.id, id));
    if (!r) { console.log(`  #${id} not found — skipped`); continue; }
    const tags = r.cuisine ?? [];
    if (tags.includes("Dinner")) continue;
    changed++;
    console.log(`  ${APPLY ? "tagging" : "would tag"} #${id} ${r.name.trim()}`);
    if (APPLY) await db.update(restaurants).set({ cuisine: [...tags, "Dinner"] }).where(eq(restaurants.id, id));
  }
  console.log(`${APPLY ? "Tagged" : "Would tag"} ${changed} of ${ADD_DINNER.length} gems.${APPLY ? "" : " (dry run — pass --apply to write)"}`);
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
