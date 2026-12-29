import { contact, priceNumber, type Content } from "./shared";

// English copy for the whole page. Mirrors th.ts section by section.

export const en: Content = {
  lang: "en",
  meta: {
    title: "Thai Rice Gift Set | Cosmos & Harmony × Khao Thammachad",
    description:
      "A Thai rice gift set: Hom Mali 105 brown rice from Chiang Rai, soaps made with four rice varieties, black glutinous rice hand cream and body oil, wrapped in reusable cloth.",
  },
  header: { partner: "Khao Thammachad", line: "Chat on LINE", switchTo: "ไทย", switchHref: "/", switchLabel: "เปลี่ยนเป็นภาษาไทย" },
  hero: {
    hand: "Grains of Goodness",
    title: "From a grain of rice, a gift that nourishes life",
    lead: [
      "There is more to a grain of rice than meets the eye.",
      "It is the food that sustains us, wisdom handed down through generations, and what grows when people and nature look after each other.",
    ],
    more: "Cosmos & Harmony and Khao Thammachad have come together to share the goodness of Thai rice in a gift set for taking care of yourself, inside and out, and for sending good wishes to the people you love.",
    tagline: "Nourish the body. Care for the skin. Celebrate life.",
    line: `Chat on LINE ${contact.lineId}`,
    corporate: "Ask about corporate gifts",
    alt: "Gift box wrapped in cream and brown striped cloth with a red-orange Cosmos & Harmony band",
  },
  highlights: [
    {
      title: "Nourish inside and out",
      body: "Hom Mali brown rice for the table and skincare made with several Thai rice varieties. A new way to get to know rice, by taste, scent, and touch.",
      alt: "Bottle of black glutinous rice body oil on a bed of rice grains",
    },
    {
      title: "Goodness from the roots",
      body: "The rice comes from Khao Thammachad in Chiang Rai, a community of rice people who look after the life of the paddy and the wellbeing of farmers and everyone involved along the way.",
      alt: "Drawing of farmers harvesting rice",
    },
    {
      title: "Thoughtfully wrapped",
      body: "Each box is wrapped in cloth that can be used again. It is a simple, beautiful way to give with the environment in mind.",
      alt: "Knot in the striped cloth around the gift box",
    },
  ],
  roots: {
    title: "Good rice begins with good roots",
    paragraphs: [
      "Good rice doesn’t begin at the mill. It begins in the field.",
      "Khao Thammachad, in Chiang Rai, is a group of farmers, millers, and rice producers who share one intention: to bring people good rice while caring for every life involved in growing it.",
      "They pay attention to the whole paddy, from the soil, the water, and its smallest creatures to the health and livelihood of the farmers. They also encourage a shift away from farm chemicals toward methods that are kinder to nature.",
      "The quality of a grain of rice never comes from one thing alone. It comes from many lives depending on, and supporting, one another.",
      "Choosing Khao Thammachad rice for this gift is our way of supporting rice growing that cares for the people who eat it, the people who grow it, and the land itself.",
    ],
    steps: [
      { name: "Plowing", body: "Turning the soil, ready for seedlings" },
      { name: "Transplanting", body: "Setting seedlings into the paddy by hand" },
      { name: "Harvest", body: "Cutting the ripe rice" },
      { name: "Threshing", body: "Beating the grain loose from the straw" },
    ],
    stepAlt: "Drawing of rice farmers",
    credit: "Drawings of traditional rice farming, from Cosmos & Harmony",
  },
  beyond: {
    title: "Beyond the grain",
    paragraphs: [
      "Rice does more than fill us up. Across Asia, it has long been part of daily life and of traditional skincare.",
      "Behind the simplicity of a grain is a wealth of varieties and colors, along with natural oils, vitamins, and antioxidants.",
      "Cosmos & Harmony brings these qualities into everyday skincare, using rice in many forms: rice extract, rice bran oil, rice bran wax, and ground rice.",
      "What we know so well from the dinner table becomes a way to care for ourselves, through the scent, color, and feel of Thai rice.",
    ],
    tagline: "Rooted in Thai wisdom. Reimagined for everyday care.",
    alt: "Dark purple-black grains of black glutinous rice",
  },
  inside: {
    title: "What’s inside",
    alt: "Open Thai Rice Gift Set box showing brown rice, soaps, hand cream, and body oil",
    setName: "Thai Rice Gift Set",
    price: `${priceNumber} baht per set`,
    priceNote: "Message us on LINE to order and check availability.",
    products: [
      {
        name: "Hom Mali 105 Brown Rice",
        size: "500 g",
        body: "From Khao Thammachad in Chiang Rai, grown with care for the quality of the grain, the life of the paddy, and the people who farm it. The bran layer is kept on, so its goodness stays in every meal.",
        alt: "Golden brown box of Khao Thammachad rice",
      },
      {
        name: "Thai Rice Soap Collection",
        size: "4 bars, 4 rice varieties",
        body: "Discover the variety of Thai rice through grain-shaped soaps for everyday cleansing and care. Each one reflects the color and character of its rice: jasmine, Munpu red, riceberry, and black glutinous.",
        alt: "Open box of four rice-grain-shaped soaps in four colors",
      },
      {
        name: "Black Glutinous Rice Butter Hand Cream",
        size: "30 ml",
        body: "Rice bran wax, rice bran oil, and rice extract help replenish and hold in moisture, leaving hands soft and smooth. Made for hands that get dry from everyday tasks.",
        alt: "Box and tube of black glutinous rice hand cream",
      },
      {
        name: "Black Glutinous Rice Aromatic Body Oil",
        size: "100 ml",
        body: "Turn moisturizing into a moment for yourself, with natural oils and black glutinous rice extract. The scent is herbal and floral, with lavender, geranium, and nutmeg.",
        alt: "Bottle of golden body oil with a black label",
      },
    ],
    rices: ["Jasmine rice", "Munpu red rice", "Riceberry", "Black glutinous rice"],
  },
  wrap: {
    title: "A gift that keeps on giving",
    paragraphs: [
      "We believe the care in a gift is in how it is wrapped and handed over, as well as in what the box holds.",
      "That is why this set comes wrapped in cloth made to be used again: to wrap something else, to lay under things on a table, or for whatever the person who receives it can imagine.",
      "The joy of giving doesn’t have to end when the box is opened. It can always carry on in a new form.",
    ],
    alt: "Gift cloth tied in a knot over the red band",
  },
  card: {
    title: "The card in the box",
    intro: "A story and good wishes on the front. On the back, where each thing in the set comes from.",
    frontLabel: "Front",
    backLabel: "Back",
    read: "Read the text larger",
    front: {
      title: "From a grain of rice, a gift that nourishes life",
      paragraphs: [
        "It takes many lives to make one grain of rice: the soil, the water, the sun, and the two hands of the person who grows it.",
        "Rice is food for the body, wisdom passed down through generations, and a natural ingredient with much to offer the skin.",
        "This gift brings together Hom Mali brown rice from Khao Thammachad in Chiang Rai and Thai rice skincare from Cosmos & Harmony, to share the goodness of rice through taste, scent, and touch.",
        "May this small gift carry our good wishes. May each day nourish you in body and heart, may you grow beautifully, and may you find happiness in the simple things around you.",
      ],
      wish: "May your life be nourished with love, abundance, and everyday joy.",
    },
    back: {
      heading: "Goodness Inside & Out",
      sub: "The goodness of rice, for taking care of life inside and out",
      within: {
        name: "Hom Mali 105 Brown Rice",
        size: "500 g",
        body: "From Khao Thammachad in Chiang Rai, a group of rice people who care about the life of the paddy, the wellbeing of farmers, and the quality of the rice that reaches you.",
      },
      soap: {
        name: "Thai Rice Soap Collection",
        body: "Soaps made with four Thai rice varieties",
        rices: [{ name: "Jasmine Rice" }, { name: "Munpu Red Rice" }, { name: "Riceberry" }, { name: "Black Glutinous Rice" }],
      },
      care: [
        {
          name: "Rice Butter Hand Cream",
          size: "30 ml",
          body: "Black glutinous rice hand cream with rice bran wax, rice bran oil, and rice extract, for soft, moisturized hands.",
        },
        {
          name: "Black Glutinous Rice Aromatic Body Oil",
          size: "100 ml",
          body: "A body oil scented with essential oils, to make everyday moisturizing a little more enjoyable.",
        },
      ],
      wrapped: "Remember to give your gift cloth a new life. Care can be passed on more than once.",
      discover: "Discover the stories behind your gift.",
      share: "Share the goodness. Celebrate life.",
    },
  },
  faq: {
    title: "Questions people ask",
    items: [
      {
        q: "How do I order, and how much is it?",
        a: `Each set is ${priceNumber} baht. Message ${contact.lineId} on LINE with the number of sets you’d like, and our team will explain how to order in the chat.`,
      },
      {
        q: "Can I order for my company?",
        a: "Yes. Message or call us with the number of sets, the date you need them, and a rough budget per set, and we can talk through the details from there.",
      },
      {
        q: "What can I do with the cloth?",
        a: "Wrap your next gift or a lunch box in it, or lay it on a table under your things. The rest is up to you.",
      },
      {
        q: "What if the person I’m giving it to has sensitive skin?",
        a: "Always check the ingredients on the label before use. If you know what they’re allergic to, ask us on LINE for the ingredient lists before you order.",
      },
    ],
  },
  closing: {
    title: "Share the goodness. Celebrate life.",
    paragraphs: [
      "Send your good wishes with something simple and meaningful: a gift that looks after the person receiving it, shares the goodness of Thai rice, supports producers who care for nature, and helps us notice what is special in ordinary things.",
      "For New Year, for saying thank you, for someone important to you, or for your company’s clients and team.",
    ],
    order: "Order the gift set",
    corporate: "Ask about sets for your company",
  },
  contact: {
    title: "Contact us",
    phone: "Phone",
    website: "Website",
    corporateTitle: "Corporate gifts",
    corporateBody: "Tell us on LINE how many sets you need, the date, and a rough budget per set. Or call us to talk it through.",
    corporateLine: "Chat on LINE",
    corporateCall: `Call ${contact.phone}`,
  },
};
