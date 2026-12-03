/* ===== Restaurant Adventure – grammar metadata =====
 * How each approved menu item is said in an ordering sentence.
 * Display names, prices, IDs and images stay in menu-items.js (unchanged).
 *
 *   one:  the phrase for ONE item     → "I'd like ___, please."
 *   many: the phrase after a number   → "I'd like two ___, please."
 *   type: why the item works this way
 *     count  – countable: a / an + plural          (a steak → two steaks)
 *     mass   – uncountable: some + serving word    (some rice → two bowls of rice)
 *     plural – always plural: some + serving word  (some French fries → two orders of French fries)
 *     dish   – dish name used without an article  (curry and rice → two orders of curry and rice)
 *     soup   – no article for one bowl (textbook)  (mushroom soup → two mushroom soups)
 *     drink  – glass / cup serving words           (a glass of milk → two glasses of milk)
 *     set    – set meals are countable             (a steak set → two steak sets)
 *
 * Irregular plurals are written out in full (cutlet curries, egg sandwiches,
 * glasses, okonomiyaki), so nothing depends on simply adding "s".
 */
window.RA = window.RA || {};

RA.GRAMMAR = {
  /* ---------- Main dishes (35) ---------- */
  "main-01": { type: "count",  one: "a steak",                    many: "steaks" },
  "main-02": { type: "count",  one: "a hamburg steak",            many: "hamburg steaks" },
  "main-03": { type: "mass",   one: "some grilled chicken",       many: "orders of grilled chicken" },
  "main-04": { type: "mass",   one: "some fried chicken",         many: "orders of fried chicken" },
  "main-05": { type: "count",  one: "a pork cutlet",              many: "pork cutlets" },
  "main-06": { type: "mass",   one: "some fried shrimp",          many: "orders of fried shrimp" },
  "main-07": { type: "mass",   one: "some grilled salmon",        many: "orders of grilled salmon" },
  "main-08": { type: "mass",   one: "some grilled mackerel",      many: "orders of grilled mackerel" },
  "main-09": { type: "dish",   one: "fish and chips",             many: "orders of fish and chips" },
  "main-10": { type: "dish",   one: "curry and rice",             many: "orders of curry and rice" },
  "main-11": { type: "count",  one: "a cutlet curry",             many: "cutlet curries" },
  "main-12": { type: "dish",   one: "omelet rice",                many: "plates of omelet rice" },
  "main-13": { type: "mass",   one: "some fried rice",            many: "plates of fried rice" },
  "main-14": { type: "count",  one: "a beef bowl",                many: "beef bowls" },
  "main-15": { type: "count",  one: "a chicken and egg bowl",     many: "chicken and egg bowls" },
  "main-16": { type: "mass",   one: "some tempura",               many: "orders of tempura" },
  "main-17": { type: "mass",   one: "some sushi",                 many: "orders of sushi" },
  "main-18": { type: "mass",   one: "a bowl of ramen",            many: "bowls of ramen" },
  "main-19": { type: "mass",   one: "a bowl of udon",             many: "bowls of udon" },
  "main-20": { type: "mass",   one: "a bowl of soba",             many: "bowls of soba" },
  "main-21": { type: "plural", one: "some fried noodles",         many: "plates of fried noodles" },
  "main-22": { type: "mass",   one: "some spaghetti",             many: "plates of spaghetti" },
  "main-23": { type: "mass",   one: "some carbonara",             many: "plates of carbonara" },
  "main-24": { type: "mass",   one: "some lasagna",               many: "orders of lasagna" },
  "main-25": { type: "count",  one: "a seafood doria",            many: "seafood dorias" },
  "main-26": { type: "count",  one: "a gratin",                   many: "gratins" },
  "main-27": { type: "mass",   one: "some teriyaki chicken",      many: "orders of teriyaki chicken" },
  "main-28": { type: "count",  one: "an okonomiyaki",             many: "okonomiyaki" },
  "main-29": { type: "mass",   one: "some sweet and sour pork",   many: "orders of sweet and sour pork" },
  "main-30": { type: "mass",   one: "some roast beef",            many: "orders of roast beef" },
  "main-31": { type: "count",  one: "a cheese hamburg steak",     many: "cheese hamburg steaks" },
  "main-32": { type: "mass",   one: "some ginger pork",           many: "orders of ginger pork" },
  "main-33": { type: "mass",   one: "some chicken nanban",        many: "orders of chicken nanban" },
  "main-34": { type: "mass",   one: "some seafood pilaf",         many: "plates of seafood pilaf" },
  "main-35": { type: "count",  one: "a pork steak",               many: "pork steaks" },

  /* ---------- Fast food (15) ---------- */
  "fast-food-01": { type: "count",  one: "a hamburger",               many: "hamburgers" },
  "fast-food-02": { type: "count",  one: "a cheeseburger",            many: "cheeseburgers" },
  "fast-food-03": { type: "count",  one: "a double cheeseburger",     many: "double cheeseburgers" },
  "fast-food-04": { type: "count",  one: "a chicken burger",          many: "chicken burgers" },
  "fast-food-05": { type: "count",  one: "a fish burger",             many: "fish burgers" },
  "fast-food-06": { type: "count",  one: "a teriyaki burger",         many: "teriyaki burgers" },
  "fast-food-07": { type: "count",  one: "a hot dog",                 many: "hot dogs" },
  "fast-food-08": { type: "count",  one: "a corn dog",                many: "corn dogs" },
  "fast-food-09": { type: "plural", one: "some chicken nuggets",      many: "orders of chicken nuggets" },
  "fast-food-10": { type: "count",  one: "a cheese pizza",            many: "cheese pizzas" },
  "fast-food-11": { type: "count",  one: "a pepperoni pizza",         many: "pepperoni pizzas" },
  "fast-food-12": { type: "count",  one: "a seafood pizza",           many: "seafood pizzas" },
  "fast-food-13": { type: "count",  one: "an egg sandwich",           many: "egg sandwiches" },
  "fast-food-14": { type: "count",  one: "a ham and cheese sandwich", many: "ham and cheese sandwiches" },
  "fast-food-15": { type: "count",  one: "a chicken wrap",            many: "chicken wraps" },

  /* ---------- Side dishes (12) ---------- */
  "sides-01": { type: "count",  one: "a green salad",           many: "green salads" },
  "sides-02": { type: "count",  one: "a Caesar salad",          many: "Caesar salads" },
  "sides-03": { type: "mass",   one: "some potato salad",       many: "orders of potato salad" },
  "sides-04": { type: "plural", one: "some French fries",       many: "orders of French fries" },
  "sides-05": { type: "plural", one: "some onion rings",        many: "orders of onion rings" },
  "sides-06": { type: "mass",   one: "some rice",               many: "bowls of rice" },
  "sides-07": { type: "mass",   one: "some bread",              many: "orders of bread" },
  "sides-08": { type: "mass",   one: "some garlic bread",       many: "orders of garlic bread" },
  "sides-09": { type: "plural", one: "some mashed potatoes",    many: "orders of mashed potatoes" },
  "sides-10": { type: "plural", one: "some grilled vegetables", many: "orders of grilled vegetables" },
  "sides-11": { type: "plural", one: "some dumplings",          many: "plates of dumplings" },
  "sides-12": { type: "plural", one: "some spring rolls",       many: "orders of spring rolls" },

  /* ---------- Soups (8) ---------- */
  "soups-01": { type: "soup", one: "corn soup",      many: "corn soups" },
  "soups-02": { type: "soup", one: "mushroom soup",  many: "mushroom soups" },
  "soups-03": { type: "soup", one: "tomato soup",    many: "tomato soups" },
  "soups-04": { type: "soup", one: "vegetable soup", many: "vegetable soups" },
  "soups-05": { type: "soup", one: "chicken soup",   many: "chicken soups" },
  "soups-06": { type: "soup", one: "miso soup",      many: "bowls of miso soup" },
  "soups-07": { type: "soup", one: "clam chowder",   many: "bowls of clam chowder" },
  "soups-08": { type: "soup", one: "onion soup",     many: "onion soups" },

  /* ---------- Drinks (15) ---------- */
  "drinks-01": { type: "drink", one: "a glass of water",          many: "glasses of water" },
  "drinks-02": { type: "drink", one: "a glass of orange juice",   many: "glasses of orange juice" },
  "drinks-03": { type: "drink", one: "a glass of apple juice",    many: "glasses of apple juice" },
  "drinks-04": { type: "drink", one: "a glass of grape juice",    many: "glasses of grape juice" },
  "drinks-05": { type: "drink", one: "a glass of pineapple juice", many: "glasses of pineapple juice" },
  "drinks-06": { type: "drink", one: "a glass of cola",           many: "glasses of cola" },
  "drinks-07": { type: "drink", one: "a glass of melon soda",     many: "glasses of melon soda" },
  "drinks-08": { type: "drink", one: "a glass of lemonade",       many: "glasses of lemonade" },
  "drinks-09": { type: "drink", one: "a glass of ginger ale",     many: "glasses of ginger ale" },
  "drinks-10": { type: "drink", one: "a glass of milk",           many: "glasses of milk" },
  "drinks-11": { type: "drink", one: "a cup of hot chocolate",    many: "cups of hot chocolate" },
  "drinks-12": { type: "drink", one: "a cup of green tea",        many: "cups of green tea" },
  "drinks-13": { type: "drink", one: "a glass of iced tea",       many: "glasses of iced tea" },
  "drinks-14": { type: "drink", one: "a cup of coffee",           many: "cups of coffee" },
  "drinks-15": { type: "count", one: "a strawberry milkshake",    many: "strawberry milkshakes" },

  /* ---------- Desserts (15) ---------- */
  "desserts-01": { type: "mass",   one: "some vanilla ice cream",     many: "bowls of vanilla ice cream" },
  "desserts-02": { type: "mass",   one: "some chocolate ice cream",   many: "bowls of chocolate ice cream" },
  "desserts-03": { type: "mass",   one: "some strawberry ice cream",  many: "bowls of strawberry ice cream" },
  "desserts-04": { type: "mass",   one: "some green tea ice cream",   many: "bowls of green tea ice cream" },
  "desserts-05": { type: "mass",   one: "a piece of chocolate cake",  many: "pieces of chocolate cake" },
  "desserts-06": { type: "mass",   one: "a piece of strawberry cake", many: "pieces of strawberry cake" },
  "desserts-07": { type: "mass",   one: "a piece of cheesecake",      many: "pieces of cheesecake" },
  "desserts-08": { type: "plural", one: "some pancakes",              many: "orders of pancakes" },
  "desserts-09": { type: "plural", one: "some waffles",               many: "orders of waffles" },
  "desserts-10": { type: "count",  one: "a strawberry parfait",       many: "strawberry parfaits" },
  "desserts-11": { type: "count",  one: "a chocolate parfait",        many: "chocolate parfaits" },
  "desserts-12": { type: "count",  one: "a fruit parfait",            many: "fruit parfaits" },
  "desserts-13": { type: "mass",   one: "a cup of pudding",           many: "cups of pudding" },
  "desserts-14": { type: "count",  one: "a fruit salad",              many: "fruit salads" },
  "desserts-15": { type: "count",  one: "a donut",                    many: "donuts" },

  /* ---------- Set meals (10) ---------- */
  "sets-01": { type: "set", one: "a steak set",         many: "steak sets" },
  "sets-02": { type: "set", one: "a hamburg steak set", many: "hamburg steak sets" },
  "sets-03": { type: "set", one: "a fried chicken set", many: "fried chicken sets" },
  "sets-04": { type: "set", one: "a pork cutlet set",   many: "pork cutlet sets" },
  "sets-05": { type: "set", one: "a hamburger set",     many: "hamburger sets" },
  "sets-06": { type: "set", one: "a pizza set",         many: "pizza sets" },
  "sets-07": { type: "set", one: "a spaghetti set",     many: "spaghetti sets" },
  "sets-08": { type: "set", one: "a curry set",         many: "curry sets" },
  "sets-09": { type: "set", one: "a breakfast set",     many: "breakfast sets" },
  "sets-10": { type: "set", one: "a kids' meal",        many: "kids' meals" }
};
