
const createProducts = (category, items, images, startId) => {
  if (!Array.isArray(items)) {
    console.error(`Products for ${category} must be an array.`);
    return [];
  }

  return items.map((item, index) => {
    if (!Array.isArray(item) || item.length < 3) {
      console.error(
        `Invalid product in ${category} at position ${index}:`,
        item
      );
      return null;
    }

    return {
      id: startId + index,
      name: item[0],
      category: category,
      price: item[1],
      image: images[index % images.length],
      description: item[2]
    };
  }).filter(Boolean);
};

// ===============================
// CAKE IMAGE LINKS
// ===============================

const cakeImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxgjZAhf8S3_guPFYeoiFLAQxNJKlNFYchOJiYkL2IKA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWm6aGVtceWNwsOm0PWpdejd2T8iclhVIOrTD1SGHIGg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS57InpZjMvOagduFjK7-T0uBqzAp_UkRQ03KyaGSXyGw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqKn4rZ94BlaDMrwghSfDmfbDPFDhO7UzwWxCvWe_-Kw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS79AJ34d6xQoMWxJl3JGUKdiq6JS4D21rg3wVA3WOJHw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh_MhjNBIUNA8_X-0TOibDzrfpilAczClVhRq-WYZHew&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN2F-OBPcO20OGyj4icLm3S7cXofWqRXoMcwJ5U9QYrQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXhljzCz0_9_sKmUiXLHUjm54AoMGm2-3ESyPiMi61tQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdn7rEpGy9KpQBPIvPqllLwhCqX_ZLVu9zrKhaDyAU7w&s"
];

// ===============================
// DOUGHNUT IMAGE LINKS
// ===============================

const doughnutImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2nTDjrf09rdwOYW41Kkbtmh9k9ohQloMBpLMVRzgttg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQEdjZ9QjuAJY_8CPIF4e36uoyViFWzA_Y3DK06dD20w&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI6whuyy-KivmhxqhYii6rSLR2IhaD2HBHhcI5EQGM_Q&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJMWWwMGul10MvOrmoTwuzquiF1sMfEbRGdMMgPnvlqA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrEGEmcMLAPryLWu_Vw51U2ild73Kf8aZ6_DpMXQpDGA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwwAnIcTgz7N3eNAKlKaX2XheR0bFqqyKYhreEi3DC_g&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuMQTzd_yM4QHiIYcwzly7D7Qz9FitNLQ0t3nI10dC9g&s=10"
];

// ===============================
// CHOCOLATE IMAGE LINKS
// ===============================

const chocolateImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKPa3KWQOWBc6XkC8eaXmOc8L_b0g5I3JsZhubdKN4ww&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnwDwrzs_vtmza81f01f3pGKozuwjEAnENai844xRCuw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxXXj3irQw1cNl_nFVKBDC5rn1qrgmWL6oVwXm4gEsIA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-TDOcJzLwXOAWsUK-IWoJUMwNaH2C9DGGJ2r3T19i-w&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT238oKCfgQ5AW8-iO37aSIFALzqe79b0UTOGZ6vzk9QA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoQUROQZGzMW7wr-zhELQfb3GPot500x29gp6tP5-6Qw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF-POoY_esSBF316vgKLmVyBEOMv90DCa0YG3Uzq06UQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR97ulbB7dp9FHaMpSZGLWLy9HjfOM2rwJXx411X1AYCg&s=10"
];

// ===============================
// ICE CREAM IMAGE LINKS
// ===============================

const iceCreamImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi0tVGjefBDJ1JrkBmWPTdpigQnyV4xEtCbnzqI1-3Uw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfynkNG3qWAl7OE4XN00_GAtNqSDo7rzJiNUlzTaYKEA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoMXVgqTlieUycmCkyNuF28rMDkr057Zr6CesNmM5cjA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUrlp6PUoU8Fk_71lKh2Zikf_Pv0wEfMpuEx8Z6s3Nug&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-CU7qcsT-Xak_ZqfRGWHn3r36w4WDabNixYziwdidwA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiB0KaJt4nGjSAS10nknja-KiurmRlRLSimuJlA7Jzhg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8dS4h1BKWCCoJEZmn_NZ2-FuRHtX9PjjhoGhO9wms8w&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYZ1qH763N4gsk3vaPWQpWs1VFANbEkO4uP3ZEGM3tUg&s=10"
];

// ===============================
// TRADITIONAL SWEET IMAGE LINKS
// ===============================

const sweetImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0WFgDJFt382tEWPFEqlLh5X6zZscp-R_CLJjBTrW1mA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_shDIwiF7-8DNY0s_ObAGs5o4iy8Q4itm7PYqSFRN4A&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzHl846rrtCYTvLsg4dB8CCVeqE5Sqo1TWtw-nqh-fWQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPGWyhSieCMT5OLF8cCAYudC4lIuMjQaJjmXzKWmkAvQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe6x_B2bBmVVqxH2CnQgxk7GL_OtZ0fkfEcZtFFNGQQA&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7r1h186yqfTHvLc92Gkr-gMtJJEGgWKG1QlurWrfdPg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCdq_vPs3bRif995r-8WBFWRhX_dmu5FJbUEKXOhzabQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFiNiScqYEVYbtw9MXU2Op1kPorY3IthtuXS3dKXkYUw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbHusHOfoQ7sxjc9WcXzbRJKm2MWlJzI1oNMuuySXSkQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg59covZw0MxCbzQWiR9TGUvgKuED8vqo8EN8A2O67Eg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6tqJ9ANerqooRK3rH-HXadqLL7Lx9ZB7hzBcnCZuTwg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXaHZwYbzL6ktsFOX4OTZeZ9RrR0s3CyS7bW_huFjYbg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj-fC_3Z46FQvqhv_1_QNIYnFdJqmfXX_bE5Y8VSpFBQ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR633aFztVM2eDLLRYtpUuR1oSHb1s6irMo-A7dZFyvqA&s=10"
];

// ===============================
// ALL PRODUCTS
// ===============================

const products = [
  // 10 CAKES
  ...createProducts("Cakes", [
    ["Butterscotch Cake", 499, "Delicious butterscotch cake"],
    ["Chocolate Cake", 399, "Rich and creamy chocolate cake"],
    ["Vanilla Weeding Cake", 549, "Soft vanilla cake with cream"],
    ["Chocolate Truffle Cake", 599, "Rich chocolate truffle cake"],
    ["Cute Minion Figure Cake", 449, "Fresh flavoured cake"],
    ["Teddy Moonlight Cake", 499, "Delicious creamy cake"],
    ["Strawberry Cake", 399, "Fresh strawberry flavoured cake"],
    ["Red Velvet Cake", 549, "Soft red velvet cake with cream cheese frosting"],
    ["Tropical Fruit N Almond Cake", 499, "Rich in almond flavoured cake"],
    ["Cute Butterscotch Cake", 649, "Delicious butterscotch cake"]
  ], cakeImages, 1),

  // 10 DOUGHNUTS
  ...createProducts("Doughnuts", [
    ["Chocolate Doughnut", 99, "Chocolate glazed doughnut"],
    ["Strawberry Doughnut", 120, "Sweet strawberry glazed doughnut"],
    ["Chocolate Sprinkle Doughnut", 70, "Soft doughnut covered with Chocolate"],
    ["Sugar Doughnut", 80, "Soft doughnut covered with sugar"],
    ["Glazed Doughnut", 130, "Classic sweet glazed doughnut"],
    ["Vanilla Doughnut", 90, "Vanilla cream filled doughnut"],
    ["Blueberry Doughnut", 140, "Blueberry flavoured doughnut"],
    ["Chocolate Caramel Doughnut", 120, "Doughnut with Chocolate topping"],
    ["Sprinkle Strawberry Doughnut", 100, "Colourful sprinkle Strawberry topped doughnut"],
    ["Chocolate Cream Filled Doughnut", 130, "Soft doughnut filled with Chocolate cream"]
  ], doughnutImages, 11),

  // 10 CHOCOLATES
  ...createProducts("Chocolates", [
    ["Cadbury Dairy Milk Silk", 299, "Milk Silk Chocolate Bar, 250 g"],
    ["Dark Chocolate", 199, "Delicious rich dark chocolate"],
    ["Chocolate Box", 179, "Assorted premium chocolates"],
    ["Ferrero Rocher", 189, "Premium Chocolates"],
    ["Chocolate Truffles", 349, "Rich handmade chocolate truffles"],
    ["Melody Chocolates", 249, "Melody Chocolate, enjoy with small"],
    ["Nestle Caramel Chocolate", 229, "Smooth chocolate with caramel filling"],
    ["Amul Dark Chocolate", 199, "Dark chocolate goes up to 99% cacao"],
    ["Cadbury Dairy Milk Silk", 279, "Milk Silk Chocolate Bar"],
    ["Caramel Crispy Chocolate Bar", 149, "Smooth chocolate with caramel filling Crunchy chocolate bar"]
  ], chocolateImages, 21),

  // 10 ICE CREAMS
  ...createProducts("Ice Cream", [
    ["Vanilla Ice Cream", 120, "Creamy vanilla ice cream"],
    ["Oreo ice cream", 140, "Cookies and Cream Ice Cream is rich, creamy, and loaded with Oreo chunks"],
    ["Red velvet ice cream", 150, "The most beautiful red and white swirled red velvet cake ice cream"],
    ["Mango Popsicle Ice Cream", 130, "Sweet mango flavoured ice cream"],
    ["Butterscotch Ice Cream", 150, "Crunchy butterscotch ice cream"],
    ["Black Currant Ice Cream", 160, "Delicious black currant ice cream"],
    ["Pista Kulfi Ice Cream", 170, "Creamy pistachio ice cream"],
    ["Raspberry ice cream ", 180, "Raspberry ice cream  with raspberrys"],
    ["Caramel Ice Cream", 160, "Sweet caramel flavoured ice cream"],
    ["Oreo ice cream", 100, "Cookies and Cream Ice Cream is rich"]
  ], iceCreamImages, 31),

  // 15 TRADITIONAL SWEETS
  ...createProducts("Traditional Sweets", [
    ["Rasgulla", 150, "Delicious Bengali rasgulla"],
    ["Soan Papdi", 180, "Flaky and sweet soan papdi"],
    ["Ladoo", 350, "Delicious traditional ladoo"],
    ["Ghevar", 120, "Crispy and juicy ghevar"],
    ["Pala kova", 200, "Savor the rich and authentic taste of our traditional Milk Kova"],
    ["Gulab Jamun", 180, "Soft and sweet gulab jamun"],
    ["Mysore Pak", 160, "Traditional ghee-rich Mysore Pak"],
    ["Rasmalai", 220, "Soft paneer dumplings in creamy milk"],
    ["Peda", 190, "Traditional sweet milk peda"],
    ["Kaju Roll", 320, "Delicious cashew-filled sweet rolls"],
    ["Kala jamun", 200, "A darker, slightly firmer cousin of gulab jamun—made from khoya "],
    ["Ariselu", 180, "Made from rice flour and melted jaggery"],
    ["Ras malai ", 220, "Chilled South Asian dessert made of soft, spongy chenna "],
    ["Jalebi", 300, "Crispy and juicy jalebi"],
    ["Rasgulla", 120, "Delicious Bengali rasgulla"]
  ], sweetImages, 41)
];

export default products;
