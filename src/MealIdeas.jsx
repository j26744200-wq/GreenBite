import { useMemo, useState } from 'react';
import './MealIdeas.css';

const mealIdeas = [
  {
    id: 1,
    name: 'Oatmeal with Banana',
    category: 'Breakfast',
    time: 10,
    emoji: '🥣',
    description: 'A simple breakfast made with oats and banana.',
    ingredients: ['Oats', 'Milk or water', 'Banana'],
    instructions: [
      'Cook the oats in milk or water.',
      'Slice the banana.',
      'Add the banana to the cooked oats and serve.',
    ],
  },
  {
    id: 2,
    name: 'Vegetable Poha',
    category: 'Breakfast',
    time: 20,
    emoji: '🍚',
    description: 'A light Indian breakfast with flattened rice and vegetables.',
    ingredients: ['Poha', 'Onion', 'Peas', 'Carrot', 'Oil', 'Lemon'],
    instructions: [
      'Rinse the poha gently and drain it.',
      'Cook the onion and vegetables in a little oil.',
      'Add the poha and mix until heated.',
      'Finish with lemon juice.',
    ],
  },
  {
    id: 3,
    name: 'Sprouts Salad',
    category: 'Breakfast',
    time: 10,
    emoji: '🥗',
    description: 'A refreshing salad made with cooked sprouts and vegetables.',
    ingredients: ['Cooked sprouts', 'Tomato', 'Cucumber', 'Lemon'],
    instructions: [
      'Make sure the sprouts are thoroughly cooked and cooled.',
      'Chop the vegetables.',
      'Combine everything and add lemon juice.',
    ],
  },
  {
    id: 4,
    name: 'Vegetable Khichdi',
    category: 'Lunch',
    time: 30,
    emoji: '🍲',
    description: 'A comforting one-pot meal of rice, lentils, and vegetables.',
    ingredients: ['Rice', 'Moong dal', 'Carrot', 'Peas', 'Water', 'Spices'],
    instructions: [
      'Rinse the rice and dal.',
      'Add them to a pot with vegetables, water, and spices.',
      'Cook until the rice, lentils, and vegetables are soft.',
    ],
  },
  {
    id: 5,
    name: 'Chickpea Salad',
    category: 'Lunch',
    time: 15,
    emoji: '🥙',
    description: 'A filling salad with chickpeas and fresh vegetables.',
    ingredients: ['Cooked chickpeas', 'Cucumber', 'Tomato', 'Onion', 'Lemon'],
    instructions: [
      'Drain and rinse the cooked chickpeas.',
      'Chop the vegetables.',
      'Mix everything together with lemon juice.',
    ],
  },
  {
    id: 6,
    name: 'Paneer Vegetable Wrap',
    category: 'Lunch',
    time: 20,
    emoji: '🌯',
    description: 'Paneer and vegetables wrapped in a flatbread.',
    ingredients: ['Paneer', 'Roti', 'Capsicum', 'Onion', 'Spices'],
    instructions: [
      'Cut the paneer and vegetables into small pieces.',
      'Cook them together with your preferred spices.',
      'Place the filling inside a roti and roll it.',
    ],
  },
  {
    id: 7,
    name: 'Dal Chawal',
    category: 'Dinner',
    time: 30,
    emoji: '🍛',
    description: 'A comforting Indian meal of seasoned lentils served with steamed rice.',
    ingredients: ['Lentils', 'Rice', 'Water', 'Spices', 'Salt', 'Ghee'],
    instructions: [
      'Wash the lentils and cook them with water until soft.',
      'Add salt and spices, then simmer the dal until flavorful.',
      'Wash the rice and cook it in water until fluffy.',
      'Serve the hot dal with steamed rice.',
    ],
  },
  {
    id: 8,
    name: 'Vegetable Stir-Fry',
    category: 'Dinner',
    time: 20,
    emoji: '🥦',
    description: 'A quick meal of cooked vegetables with rice or noodles.',
    ingredients: ['Broccoli', 'Carrot', 'Capsicum', 'Oil', 'Seasoning'],
    instructions: [
      'Wash and chop the vegetables.',
      'Cook them in a pan until tender but still firm.',
      'Season and serve with rice or noodles.',
    ],
  },
  {
    id: 9,
    name: 'Paneer Bhurji',
    category: 'Dinner',
    time: 20,
    emoji: '🍛',
    description: 'Crumbled paneer cooked with onion, tomato, and spices.',
    ingredients: ['Paneer', 'Onion', 'Tomato', 'Spices', 'Oil'],
    instructions: [
      'Crumble the paneer.',
      'Cook onion and tomato with spices.',
      'Add the paneer and cook for several minutes.',
      'Serve with roti or rice.',
    ],
  },
  {
    id: 10,
    name: 'Fruit and Yogurt Bowl',
    category: 'Snack',
    time: 5,
    emoji: '🍓',
    description: 'Yogurt served with fresh fruit.',
    ingredients: ['Plain yogurt', 'Apple', 'Banana', 'Seasonal fruit'],
    instructions: [
      'Wash and cut the fruit.',
      'Place the yogurt in a bowl.',
      'Add the fruit and serve.',
    ],
  },
  {
    id: 11,
    name: 'Roasted Chickpeas',
    category: 'Snack',
    time: 30,
    emoji: '🟤',
    description: 'Crunchy chickpeas seasoned and roasted in the oven.',
    ingredients: ['Cooked chickpeas', 'Oil', 'Seasoning'],
    instructions: [
      'Drain the cooked chickpeas and pat them dry.',
      'Toss with a small amount of oil and seasoning.',
      'Roast until crisp, checking regularly.',
    ],
  },
  {
    id: 12,
    name: 'Besan Chilla',
    category: 'Breakfast',
    time: 15,
    emoji: '🥞',
    description: 'Savory gram-flour pancakes made with vegetables and spices.',
    ingredients: [
      'Besan', 'Onion', 'Tomato', 'Green Chilli',
      'Coriander Leaves', 'Turmeric', 'Salt', 'Water', 'Oil',
    ],
    instructions: [
      'Add besan, turmeric, salt, and water to a bowl.',
      'Mix well to make a smooth batter without lumps.',
      'Add chopped onion, tomato, green chilli, and coriander leaves.',
      'Heat a pan and lightly grease it with oil.',
      'Pour the batter onto the pan and spread it into a thin circle.',
      'Cook until the bottom is golden, then flip and cook the other side.',
      'Serve hot with green chutney or tomato ketchup.',
    ],
  },
    {
    id: 13,
    name: 'Idli with Sambar',
    category: 'Breakfast',
    time: 25,
    emoji: '🥣',
    description: 'Soft idlis served with vegetable sambar and coconut chutney.',
    ingredients: ['Idli batter', 'Sambar', 'Coconut chutney'],
    instructions: [
      'Pour the idli batter into greased idli moulds.',
      'Steam until the idlis are cooked.',
      'Prepare or heat the vegetable sambar.',
      'Serve the idlis with sambar and coconut chutney.',
    ],
  },
  {
    id: 14,
    name: 'Masala Dosa',
    category: 'Breakfast',
    time: 25,
    emoji: '🌯',
    description: 'Crispy dosa filled with a spiced potato mixture.',
    ingredients: ['Dosa batter', 'Potato', 'Onion', 'Mustard seeds', 'Curry leaves'],
    instructions: [
      'Boil and mash the potatoes.',
      'Cook onion, mustard seeds, and curry leaves in a pan.',
      'Add the potatoes and mix well.',
      'Spread dosa batter on a hot pan.',
      'Add the potato filling and fold the dosa.',
    ],
  },
  {
    id: 15,
    name: 'Rava Upma',
    category: 'Breakfast',
    time: 20,
    emoji: '🍲',
    description: 'A warm semolina dish cooked with vegetables and spices.',
    ingredients: ['Semolina', 'Onion', 'Carrot', 'Peas', 'Curry leaves'],
    instructions: [
      'Dry roast the semolina in a pan.',
      'Cook onion and vegetables with curry leaves.',
      'Add water and bring it to a boil.',
      'Slowly add semolina while stirring.',
      'Cook until soft and serve.',
    ],
  },
  {
    id: 16,
    name: 'Aloo Paratha',
    category: 'Breakfast',
    time: 30,
    emoji: '🥔',
    description: 'Whole-wheat flatbread filled with spiced mashed potatoes.',
    ingredients: ['Whole-wheat flour', 'Potato', 'Coriander', 'Spices', 'Curd'],
    instructions: [
      'Prepare a dough using whole-wheat flour and water.',
      'Boil and mash the potatoes with spices and coriander.',
      'Fill a portion of dough with the potato mixture.',
      'Roll gently into a paratha.',
      'Cook on a hot pan until both sides are cooked.',
    ],
  },
  {
    id: 17,
    name: 'Methi Thepla',
    category: 'Breakfast',
    time: 25,
    emoji: '🍃',
    description: 'Gujarati flatbread prepared with fresh fenugreek leaves.',
    ingredients: ['Whole-wheat flour', 'Methi leaves', 'Curd', 'Spices'],
    instructions: [
      'Wash and finely chop the methi leaves.',
      'Mix flour, methi, curd, and spices.',
      'Prepare a soft dough.',
      'Roll into thin flatbreads.',
      'Cook on a hot pan until done.',
    ],
  },
  {
    id: 18,
    name: 'Moong Dal Chilla',
    category: 'Breakfast',
    time: 20,
    emoji: '🥞',
    description: 'A savoury pancake made from ground moong dal.',
    ingredients: ['Moong dal', 'Ginger', 'Green chilli', 'Coriander', 'Paneer'],
    instructions: [
      'Soak moong dal until softened.',
      'Grind it with ginger and a little water.',
      'Mix in chopped chilli and coriander.',
      'Spread the batter on a hot pan.',
      'Cook both sides and serve.',
    ],
  },
  {
    id: 19,
    name: 'Dhokla',
    category: 'Breakfast',
    time: 30,
    emoji: '🟨',
    description: 'A soft Gujarati steamed snack made with gram flour.',
    ingredients: ['Besan', 'Curd', 'Lemon juice', 'Mustard seeds', 'Curry leaves'],
    instructions: [
      'Mix besan, curd, lemon juice, and water into a smooth batter.',
      'Add the raising agent just before steaming.',
      'Steam the batter until cooked.',
      'Prepare a tempering with mustard seeds and curry leaves.',
      'Pour the tempering over the dhokla and serve.',
    ],
  },
  {
    id: 20,
    name: 'Vegetable Sandwich',
    category: 'Breakfast',
    time: 15,
    emoji: '🥪',
    description: 'A sandwich filled with fresh vegetables and chutney.',
    ingredients: ['Bread', 'Cucumber', 'Tomato', 'Capsicum', 'Butter'],
    instructions: [
      'Wash and slice the vegetables.',
      'Spread butter or chutney on the bread.',
      'Add the vegetable slices.',
      'Close the sandwich and serve.',
    ],
  },
  {
    id: 21,
    name: 'Paneer Sandwich',
    category: 'Breakfast',
    time: 15,
    emoji: '🥪',
    description: 'A sandwich filled with seasoned paneer and vegetables.',
    ingredients: ['Bread', 'Paneer', 'Onion', 'Capsicum', 'Chutney'],
    instructions: [
      'Crumble or grate the paneer.',
      'Mix with chopped onion, capsicum, and seasoning.',
      'Spread chutney on the bread.',
      'Add the paneer mixture and toast if desired.',
    ],
  },
  {
    id: 22,
    name: 'Sabudana Khichdi',
    category: 'Breakfast',
    time: 25,
    emoji: '🍲',
    description: 'A popular dish made with tapioca pearls and peanuts.',
    ingredients: ['Sabudana', 'Potato', 'Peanuts', 'Cumin', 'Coriander'],
    instructions: [
      'Rinse and soak the sabudana until softened.',
      'Cook cumin and potato in a pan.',
      'Add sabudana and crushed peanuts.',
      'Stir gently until the pearls turn translucent.',
      'Garnish with coriander and serve.',
    ],
  },
  {
    id: 23,
    name: 'Vegetable Uttapam',
    category: 'Breakfast',
    time: 20,
    emoji: '🥗',
    description: 'A soft savoury pancake topped with chopped vegetables.',
    ingredients: ['Dosa batter', 'Onion', 'Tomato', 'Capsicum', 'Coriander'],
    instructions: [
      'Pour dosa batter onto a lightly greased pan.',
      'Add chopped onion, tomato, capsicum, and coriander.',
      'Cook on a low to medium heat.',
      'Flip carefully and cook the other side.',
    ],
  },
  {
    id: 24,
    name: 'Pesarattu',
    category: 'Breakfast',
    time: 25,
    emoji: '🌿',
    description: 'An Andhra-style pancake made from whole green moong.',
    ingredients: ['Whole green moong', 'Ginger', 'Green chilli', 'Onion'],
    instructions: [
      'Soak whole green moong until softened.',
      'Grind with ginger and green chilli to make a batter.',
      'Spread the batter on a hot pan.',
      'Add chopped onion and cook both sides.',
    ],
  },
    {
    id: 25,
    name: 'Vegetable Paratha',
    category: 'Breakfast',
    time: 25,
    emoji: '🌯',
    description: 'Whole-wheat flatbread filled with a colourful vegetable mixture.',
    ingredients: ['Whole-wheat flour', 'Carrot', 'Cabbage', 'Capsicum', 'Spices'],
    instructions: [
      'Prepare a soft dough using whole-wheat flour.',
      'Finely chop the vegetables and mix with spices.',
      'Fill the dough with the vegetable mixture.',
      'Roll gently and cook on a hot pan.',
    ],
  },
  {
    id: 26,
    name: 'Corn Cheese Toast',
    category: 'Breakfast',
    time: 15,
    emoji: '🍞',
    description: 'Toasted bread topped with sweet corn and melted cheese.',
    ingredients: ['Bread', 'Sweet corn', 'Cheese', 'Capsicum', 'Black pepper'],
    instructions: [
      'Mix sweet corn, chopped capsicum, cheese, and black pepper.',
      'Spread the mixture over bread slices.',
      'Toast until the bread is crisp and the cheese melts.',
    ],
  },
  {
    id: 27,
    name: 'Banana Pancakes',
    category: 'Breakfast',
    time: 15,
    emoji: '🥞',
    description: 'Soft pancakes made with banana and flour.',
    ingredients: ['Banana', 'Whole-wheat flour', 'Milk', 'Baking powder'],
    instructions: [
      'Mash the banana in a bowl.',
      'Add flour, milk, and baking powder and mix.',
      'Pour small portions onto a lightly greased pan.',
      'Cook both sides until golden.',
    ],
  },
  {
    id: 28,
    name: 'Vegetable Vermicelli Upma',
    category: 'Breakfast',
    time: 20,
    emoji: '🍜',
    description: 'Roasted vermicelli cooked with vegetables and mild spices.',
    ingredients: ['Vermicelli', 'Carrot', 'Peas', 'Onion', 'Curry leaves'],
    instructions: [
      'Roast the vermicelli until lightly golden.',
      'Cook onion and vegetables in a pan.',
      'Add water and bring it to a boil.',
      'Add vermicelli and cook until soft.',
    ],
  },
  {
    id: 29,
    name: 'Ragi Porridge',
    category: 'Breakfast',
    time: 15,
    emoji: '🥣',
    description: 'A smooth porridge prepared with finger millet flour.',
    ingredients: ['Ragi flour', 'Milk or water', 'Jaggery', 'Cardamom'],
    instructions: [
      'Mix ragi flour with a little water to make a smooth paste.',
      'Heat the remaining milk or water.',
      'Add the ragi mixture while stirring.',
      'Cook until thick and add jaggery and cardamom.',
    ],
  },
  {
    id: 30,
    name: 'Apple Cinnamon Oats',
    category: 'Breakfast',
    time: 12,
    emoji: '🍎',
    description: 'Warm oats topped with apple and cinnamon.',
    ingredients: ['Oats', 'Apple', 'Milk', 'Cinnamon', 'Nuts'],
    instructions: [
      'Cook oats with milk until soft.',
      'Chop the apple into small pieces.',
      'Add apple and cinnamon to the oats.',
      'Top with nuts and serve.',
    ],
  },
  {
    id: 31,
    name: 'Vegetable Pulao',
    category: 'Lunch',
    time: 30,
    emoji: '🍚',
    description: 'Fragrant rice cooked with mixed vegetables and spices.',
    ingredients: ['Rice', 'Carrot', 'Beans', 'Peas', 'Whole spices'],
    instructions: [
      'Wash and soak the rice briefly.',
      'Cook the whole spices and vegetables in a pot.',
      'Add rice and the required water.',
      'Cover and cook until the rice is tender.',
    ],
  },
  {
    id: 32,
    name: 'Palak Paneer',
    category: 'Lunch',
    time: 30,
    emoji: '🥬',
    description: 'Paneer cubes served in a smooth spinach gravy.',
    ingredients: ['Spinach', 'Paneer', 'Onion', 'Tomato', 'Ginger', 'Spices'],
    instructions: [
      'Wash and cook the spinach briefly.',
      'Blend the spinach into a smooth puree.',
      'Cook onion, tomato, ginger, and spices.',
      'Add the spinach puree and paneer.',
      'Simmer gently and serve.',
    ],
  },
  {
    id: 33,
    name: 'Rajma Chawal',
    category: 'Lunch',
    time: 40,
    emoji: '🍛',
    description: 'Kidney bean curry served with steamed rice.',
    ingredients: ['Kidney beans', 'Rice', 'Onion', 'Tomato', 'Ginger', 'Spices'],
    instructions: [
      'Soak kidney beans and cook until soft.',
      'Prepare a gravy with onion, tomato, ginger, and spices.',
      'Add the cooked beans and simmer.',
      'Cook rice separately and serve together.',
    ],
  },
  {
    id: 34,
    name: 'Chole Rice',
    category: 'Lunch',
    time: 35,
    emoji: '🍲',
    description: 'Spiced chickpea curry served with rice.',
    ingredients: ['Chickpeas', 'Rice', 'Onion', 'Tomato', 'Chole masala'],
    instructions: [
      'Soak and cook the chickpeas until tender.',
      'Prepare a gravy with onion, tomato, and chole masala.',
      'Add chickpeas and simmer.',
      'Serve with cooked rice.',
    ],
  },
  {
    id: 35,
    name: 'Vegetable Fried Rice',
    category: 'Lunch',
    time: 20,
    emoji: '🥡',
    description: 'Rice tossed with colourful vegetables and seasoning.',
    ingredients: ['Cooked rice', 'Carrot', 'Beans', 'Capsicum', 'Spring onion'],
    instructions: [
      'Chop all the vegetables.',
      'Cook the vegetables in a pan until tender.',
      'Add cooked rice and seasoning.',
      'Toss everything together and serve.',
    ],
  },
  {
    id: 36,
    name: 'Lemon Rice',
    category: 'Lunch',
    time: 15,
    emoji: '🍋',
    description: 'South Indian rice flavoured with lemon and a mild tempering.',
    ingredients: ['Cooked rice', 'Lemon juice', 'Peanuts', 'Mustard seeds', 'Curry leaves'],
    instructions: [
      'Heat oil and add mustard seeds and curry leaves.',
      'Add peanuts and cook briefly.',
      'Add cooked rice and mix gently.',
      'Turn off the heat and add lemon juice.',
    ],
  },
    {
    id: 37,
    name: 'Curd Rice',
    category: 'Lunch',
    time: 15,
    emoji: '🍚',
    description: 'A cooling South Indian rice dish mixed with curd and seasoning.',
    ingredients: ['Cooked rice', 'Curd', 'Milk', 'Mustard seeds', 'Curry leaves', 'Coriander'],
    instructions: [
      'Mash the cooked rice lightly.',
      'Mix with curd and a little milk.',
      'Prepare a tempering with mustard seeds and curry leaves.',
      'Add the tempering and garnish with coriander.',
    ],
  },
  {
    id: 38,
    name: 'Vegetable Biryani',
    category: 'Lunch',
    time: 40,
    emoji: '🍛',
    description: 'Aromatic rice layered with vegetables and fragrant spices.',
    ingredients: ['Basmati rice', 'Carrot', 'Beans', 'Peas', 'Yogurt', 'Biryani spices'],
    instructions: [
      'Wash and partially cook the basmati rice.',
      'Cook the vegetables with yogurt and biryani spices.',
      'Layer the rice over the vegetable mixture.',
      'Cover and cook on low heat until done.',
    ],
  },
  {
    id: 39,
    name: 'Sambar Rice',
    category: 'Lunch',
    time: 30,
    emoji: '🥘',
    description: 'A one-pot South Indian meal made with rice, lentils, and vegetables.',
    ingredients: ['Rice', 'Toor dal', 'Carrot', 'Drumstick', 'Tamarind', 'Sambar powder'],
    instructions: [
      'Cook the rice and toor dal until soft.',
      'Cook the vegetables with tamarind water and sambar powder.',
      'Combine the cooked rice, dal, and vegetables.',
      'Simmer briefly and serve.',
    ],
  },
  {
    id: 40,
    name: 'Aloo Gobi',
    category: 'Lunch',
    time: 25,
    emoji: '🥔',
    description: 'A classic Indian preparation of potato and cauliflower.',
    ingredients: ['Potato', 'Cauliflower', 'Tomato', 'Turmeric', 'Cumin', 'Spices'],
    instructions: [
      'Cut the potato and cauliflower into pieces.',
      'Heat oil and add cumin and spices.',
      'Add the vegetables and tomato.',
      'Cover and cook until tender, stirring occasionally.',
    ],
  },
  {
    id: 41,
    name: 'Bhindi Masala',
    category: 'Lunch',
    time: 25,
    emoji: '🥬',
    description: 'Okra cooked with onion, tomato, and Indian spices.',
    ingredients: ['Bhindi', 'Onion', 'Tomato', 'Cumin', 'Coriander powder'],
    instructions: [
      'Wash and completely dry the bhindi.',
      'Cut into small pieces.',
      'Cook onion and tomato with spices.',
      'Add bhindi and cook until tender.',
    ],
  },
  {
    id: 42,
    name: 'Kadhi Chawal',
    category: 'Lunch',
    time: 30,
    emoji: '🍚',
    description: 'A yogurt and gram-flour curry served with steamed rice.',
    ingredients: ['Curd', 'Besan', 'Turmeric', 'Cumin', 'Curry leaves', 'Rice'],
    instructions: [
      'Whisk curd, besan, turmeric, and water together.',
      'Cook the mixture on low heat while stirring.',
      'Prepare a tempering with cumin and curry leaves.',
      'Add the tempering and serve with rice.',
    ],
  },
  {
    id: 43,
    name: 'Matar Paneer',
    category: 'Lunch',
    time: 30,
    emoji: '🧀',
    description: 'Paneer and green peas cooked in a tomato-based gravy.',
    ingredients: ['Paneer', 'Green peas', 'Tomato', 'Onion', 'Ginger', 'Spices'],
    instructions: [
      'Prepare a gravy using onion, tomato, ginger, and spices.',
      'Add green peas and cook until tender.',
      'Add paneer cubes.',
      'Simmer gently and serve.',
    ],
  },
  {
    id: 44,
    name: 'Vegetable Hakka Noodles',
    category: 'Lunch',
    time: 20,
    emoji: '🍜',
    description: 'Noodles tossed with crunchy vegetables and seasoning.',
    ingredients: ['Noodles', 'Cabbage', 'Carrot', 'Capsicum', 'Spring onion', 'Soy sauce'],
    instructions: [
      'Cook the noodles according to the package instructions.',
      'Chop the vegetables into thin strips.',
      'Cook the vegetables briefly in a pan.',
      'Add noodles and seasoning, then toss together.',
    ],
  },
  {
    id: 45,
    name: 'Stuffed Capsicum',
    category: 'Lunch',
    time: 30,
    emoji: '🫑',
    description: 'Bell peppers filled with a spiced potato and vegetable mixture.',
    ingredients: ['Capsicum', 'Potato', 'Peas', 'Onion', 'Spices'],
    instructions: [
      'Prepare a filling using mashed potato, peas, onion, and spices.',
      'Remove the seeds from the capsicum.',
      'Fill each capsicum with the mixture.',
      'Cook covered in a pan until the capsicum softens.',
    ],
  },
  {
    id: 46,
    name: 'Masala Khichdi',
    category: 'Lunch',
    time: 30,
    emoji: '🍲',
    description: 'A comforting rice and lentil dish with vegetables and spices.',
    ingredients: ['Rice', 'Moong dal', 'Carrot', 'Peas', 'Tomato', 'Spices'],
    instructions: [
      'Wash rice and moong dal.',
      'Cook spices and vegetables in a pot.',
      'Add rice, dal, and water.',
      'Cook until everything becomes soft.',
    ],
  },
  {
    id: 47,
    name: 'Vegetable Manchurian',
    category: 'Lunch',
    time: 35,
    emoji: '🥢',
    description: 'Vegetable balls served in a savoury Indo-Chinese sauce.',
    ingredients: ['Cabbage', 'Carrot', 'Capsicum', 'Cornflour', 'Soy sauce', 'Ginger'],
    instructions: [
      'Grate the vegetables and mix with a little flour.',
      'Shape into small balls and bake or cook until firm.',
      'Prepare a sauce using ginger, soy sauce, and seasoning.',
      'Add the vegetable balls and coat with the sauce.',
    ],
  },
  {
    id: 48,
    name: 'Spinach Corn Curry',
    category: 'Lunch',
    time: 25,
    emoji: '🌽',
    description: 'Sweet corn cooked in a creamy spinach gravy.',
    ingredients: ['Spinach', 'Sweet corn', 'Onion', 'Tomato', 'Ginger', 'Spices'],
    instructions: [
      'Cook the spinach briefly and blend into a puree.',
      'Cook onion, tomato, ginger, and spices.',
      'Add the spinach puree and sweet corn.',
      'Simmer until the curry is ready.',
    ],
  },
    {
    id: 49,
    name: 'Mushroom Masala',
    category: 'Lunch',
    time: 30,
    emoji: '🍄',
    description: 'Mushrooms cooked in a flavourful onion and tomato gravy.',
    ingredients: ['Mushrooms', 'Onion', 'Tomato', 'Ginger', 'Garlic', 'Spices'],
    instructions: [
      'Wash and slice the mushrooms.',
      'Cook onion, ginger, and garlic in a pan.',
      'Add tomato and spices to prepare the gravy.',
      'Add mushrooms and cook until tender.',
    ],
  },
  {
    id: 50,
    name: 'Vegetable Korma',
    category: 'Lunch',
    time: 35,
    emoji: '🥘',
    description: 'Mixed vegetables cooked in a mild, creamy sauce.',
    ingredients: ['Carrot', 'Beans', 'Peas', 'Potato', 'Curd', 'Cashews', 'Spices'],
    instructions: [
      'Chop the vegetables into small pieces.',
      'Cook the vegetables until nearly tender.',
      'Prepare a smooth sauce using curd, cashews, and spices.',
      'Combine the sauce and vegetables and simmer.',
    ],
  },
  {
    id: 51,
    name: 'Baingan Bharta',
    category: 'Lunch',
    time: 35,
    emoji: '🍆',
    description: 'Mashed roasted eggplant cooked with onion and tomato.',
    ingredients: ['Eggplant', 'Onion', 'Tomato', 'Garlic', 'Green chilli', 'Spices'],
    instructions: [
      'Cook the eggplant until soft.',
      'Allow it to cool and remove the skin.',
      'Mash the eggplant.',
      'Cook onion, tomato, garlic, and spices.',
      'Add the mashed eggplant and mix well.',
    ],
  },
  {
    id: 52,
    name: 'Lauki Kofta Curry',
    category: 'Lunch',
    time: 40,
    emoji: '🍲',
    description: 'Bottle gourd dumplings served in a spiced tomato gravy.',
    ingredients: ['Bottle gourd', 'Besan', 'Onion', 'Tomato', 'Ginger', 'Spices'],
    instructions: [
      'Grate the bottle gourd and combine with besan and spices.',
      'Shape into small dumplings and bake or cook until firm.',
      'Prepare a gravy using onion, tomato, ginger, and spices.',
      'Add the dumplings shortly before serving.',
    ],
  },
  {
    id: 53,
    name: 'Vegetable Dal',
    category: 'Lunch',
    time: 30,
    emoji: '🥣',
    description: 'Lentils cooked with vegetables and mild Indian spices.',
    ingredients: ['Toor dal', 'Carrot', 'Tomato', 'Spinach', 'Turmeric', 'Cumin'],
    instructions: [
      'Wash and cook the toor dal until soft.',
      'Cook the vegetables with turmeric.',
      'Add the cooked dal and mix.',
      'Prepare a cumin tempering and add it to the dal.',
    ],
  },
  {
    id: 54,
    name: 'Paneer Tikka Wrap',
    category: 'Lunch',
    time: 25,
    emoji: '🌯',
    description: 'A flatbread wrap filled with spiced paneer and vegetables.',
    ingredients: ['Paneer', 'Whole-wheat roti', 'Curd', 'Capsicum', 'Onion', 'Spices'],
    instructions: [
      'Mix curd and spices to prepare a marinade.',
      'Coat paneer and vegetables with the marinade.',
      'Cook the filling in a pan until done.',
      'Place inside a roti and roll into a wrap.',
    ],
  },
  {
    id: 55,
    name: 'Corn Pulao',
    category: 'Lunch',
    time: 25,
    emoji: '🌽',
    description: 'Flavourful rice cooked with sweet corn and aromatic spices.',
    ingredients: ['Basmati rice', 'Sweet corn', 'Onion', 'Cumin', 'Garam masala'],
    instructions: [
      'Wash and soak the rice briefly.',
      'Cook onion, cumin, and spices in a pot.',
      'Add sweet corn and rice.',
      'Add water and cook until the rice is tender.',
    ],
  },
  {
    id: 56,
    name: 'Mushroom Fried Rice',
    category: 'Lunch',
    time: 20,
    emoji: '🍄',
    description: 'Cooked rice tossed with mushrooms and fresh vegetables.',
    ingredients: ['Cooked rice', 'Mushrooms', 'Carrot', 'Spring onion', 'Soy sauce'],
    instructions: [
      'Clean and slice the mushrooms.',
      'Cook mushrooms and chopped vegetables in a pan.',
      'Add cooked rice and soy sauce.',
      'Toss together and garnish with spring onion.',
    ],
  },
  {
    id: 57,
    name: 'Chana Dal Fry',
    category: 'Lunch',
    time: 35,
    emoji: '🍛',
    description: 'Chana dal cooked with tomato, onion, and spices.',
    ingredients: ['Chana dal', 'Onion', 'Tomato', 'Ginger', 'Cumin', 'Turmeric'],
    instructions: [
      'Wash and cook chana dal until tender.',
      'Cook onion, ginger, and tomato with spices.',
      'Add the cooked dal and mix.',
      'Simmer until the flavours combine.',
    ],
  },
  {
    id: 58,
    name: 'Vegetable Raita Bowl',
    category: 'Lunch',
    time: 10,
    emoji: '🥗',
    description: 'A refreshing yogurt bowl with chopped vegetables and herbs.',
    ingredients: ['Curd', 'Cucumber', 'Carrot', 'Tomato', 'Coriander', 'Roasted cumin'],
    instructions: [
      'Whisk the curd until smooth.',
      'Wash and finely chop the vegetables.',
      'Mix the vegetables into the curd.',
      'Add roasted cumin and coriander.',
    ],
  },
  {
    id: 59,
    name: 'Sweet Potato Chaat',
    category: 'Snack',
    time: 20,
    emoji: '🍠',
    description: 'Soft sweet potato pieces tossed with tangy spices and lemon.',
    ingredients: ['Sweet potato', 'Lemon', 'Chaat masala', 'Coriander', 'Cumin'],
    instructions: [
      'Wash and cook the sweet potatoes until tender.',
      'Peel and cut them into cubes.',
      'Add lemon juice and chaat masala.',
      'Garnish with coriander and serve.',
    ],
  },
  {
    id: 60,
    name: 'Masala Corn',
    category: 'Snack',
    time: 10,
    emoji: '🌽',
    description: 'Sweet corn mixed with lemon juice and mild spices.',
    ingredients: ['Sweet corn', 'Butter', 'Lemon', 'Chaat masala', 'Coriander'],
    instructions: [
      'Cook the sweet corn until tender.',
      'Add butter, lemon juice, and chaat masala.',
      'Mix well and garnish with coriander.',
    ],
  },
    {
    id: 61,
    name: 'Baked Vegetable Cutlets',
    category: 'Snack',
    time: 30,
    emoji: '🥔',
    description: 'Crispy vegetable patties prepared with mashed potatoes and mixed vegetables.',
    ingredients: ['Potato', 'Carrot', 'Peas', 'Breadcrumbs', 'Spices'],
    instructions: [
      'Boil and mash the potatoes.',
      'Mix with cooked vegetables, breadcrumbs, and spices.',
      'Shape into small patties.',
      'Bake until golden, turning once.',
    ],
  },
  {
    id: 62,
    name: 'Hara Bhara Kebab',
    category: 'Snack',
    time: 30,
    emoji: '🥬',
    description: 'A spinach and green pea snack with a crisp outside.',
    ingredients: ['Spinach', 'Green peas', 'Potato', 'Besan', 'Ginger', 'Spices'],
    instructions: [
      'Cook spinach and peas, then drain thoroughly.',
      'Mash with potato, besan, ginger, and spices.',
      'Shape into small patties.',
      'Cook on a lightly greased pan until golden.',
    ],
  },
  {
    id: 63,
    name: 'Paneer Tikka',
    category: 'Snack',
    time: 25,
    emoji: '🧀',
    description: 'Paneer cubes marinated with yogurt and spices.',
    ingredients: ['Paneer', 'Curd', 'Capsicum', 'Onion', 'Tikka masala'],
    instructions: [
      'Mix curd with tikka masala.',
      'Coat paneer and vegetables with the marinade.',
      'Arrange on skewers or a baking tray.',
      'Grill or bake until lightly browned.',
    ],
  },
  {
    id: 64,
    name: 'Vegetable Spring Rolls',
    category: 'Snack',
    time: 30,
    emoji: '🥢',
    description: 'Crispy rolls filled with seasoned vegetables.',
    ingredients: ['Spring roll wrappers', 'Cabbage', 'Carrot', 'Capsicum', 'Soy sauce'],
    instructions: [
      'Finely chop the vegetables.',
      'Cook them briefly with soy sauce.',
      'Place the filling inside each wrapper and roll securely.',
      'Bake or pan-cook until crisp and golden.',
    ],
  },
  {
    id: 65,
    name: 'Baked Samosa',
    category: 'Snack',
    time: 35,
    emoji: '🥟',
    description: 'A baked pastry filled with spiced potatoes and peas.',
    ingredients: ['Whole-wheat flour', 'Potato', 'Peas', 'Cumin', 'Coriander', 'Spices'],
    instructions: [
      'Prepare a dough using flour and water.',
      'Cook mashed potato and peas with spices.',
      'Fill the pastry with the potato mixture and seal.',
      'Bake until golden and cooked through.',
    ],
  },
  {
    id: 66,
    name: 'Cucumber Sandwich Bites',
    category: 'Snack',
    time: 10,
    emoji: '🥒',
    description: 'Small sandwiches with cucumber and a creamy filling.',
    ingredients: ['Bread', 'Cucumber', 'Cream cheese', 'Black pepper', 'Mint'],
    instructions: [
      'Wash and thinly slice the cucumber.',
      'Mix cream cheese with black pepper and chopped mint.',
      'Spread the mixture over bread.',
      'Add cucumber, close the sandwich, and cut into small pieces.',
    ],
  },
  {
    id: 67,
    name: 'Roasted Makhana',
    category: 'Snack',
    time: 10,
    emoji: '🍿',
    description: 'Crunchy fox nuts roasted with mild spices.',
    ingredients: ['Makhana', 'Ghee', 'Black pepper', 'Turmeric', 'Salt'],
    instructions: [
      'Heat a little ghee in a pan.',
      'Add makhana and roast over low heat.',
      'Stir until crisp.',
      'Add seasoning and mix well.',
    ],
  },
  {
    id: 68,
    name: 'Peanut Chaat',
    category: 'Snack',
    time: 10,
    emoji: '🥜',
    description: 'A tangy snack made with peanuts and chopped vegetables.',
    ingredients: ['Boiled peanuts', 'Onion', 'Tomato', 'Lemon', 'Coriander', 'Chaat masala'],
    instructions: [
      'Cook the peanuts until tender and drain them.',
      'Chop onion and tomato.',
      'Combine the peanuts and vegetables.',
      'Add lemon juice, chaat masala, and coriander.',
    ],
  },
  {
    id: 69,
    name: 'Vegetable Momos',
    category: 'Snack',
    time: 35,
    emoji: '🥟',
    description: 'Steamed dumplings filled with finely chopped vegetables.',
    ingredients: ['All-purpose flour', 'Cabbage', 'Carrot', 'Capsicum', 'Ginger'],
    instructions: [
      'Prepare a firm dough using flour and water.',
      'Cook the chopped vegetables with ginger.',
      'Roll small dough circles and add the filling.',
      'Fold and seal the dumplings.',
      'Steam until the wrappers are cooked.',
    ],
  },
  {
    id: 70,
    name: 'Baked Cheese Balls',
    category: 'Snack',
    time: 25,
    emoji: '🧀',
    description: 'Small baked snacks with a soft cheese and potato centre.',
    ingredients: ['Potato', 'Cheese', 'Breadcrumbs', 'Black pepper', 'Oregano'],
    instructions: [
      'Mash the cooked potato.',
      'Mix with grated cheese and seasoning.',
      'Shape into small balls and coat with breadcrumbs.',
      'Bake until lightly golden.',
    ],
  },
  {
    id: 71,
    name: 'Fruit Chaat',
    category: 'Snack',
    time: 10,
    emoji: '🍉',
    description: 'A colourful mixture of fresh fruits with a tangy seasoning.',
    ingredients: ['Apple', 'Banana', 'Papaya', 'Pomegranate', 'Chaat masala', 'Lemon'],
    instructions: [
      'Wash and cut the fruits into bite-sized pieces.',
      'Place them in a large bowl.',
      'Add lemon juice and a little chaat masala.',
      'Mix gently and serve fresh.',
    ],
  },
  {
    id: 72,
    name: 'Bhel Puri',
    category: 'Snack',
    time: 10,
    emoji: '🥗',
    description: 'A crunchy Indian snack made with puffed rice and chutneys.',
    ingredients: ['Puffed rice', 'Onion', 'Tomato', 'Sev', 'Tamarind chutney', 'Green chutney'],
    instructions: [
      'Chop the onion and tomato.',
      'Add puffed rice and vegetables to a bowl.',
      'Mix in tamarind and green chutney.',
      'Top with sev and serve immediately.',
    ],
  },
    {
    id: 73,
    name: 'Dahi Papdi Chaat',
    category: 'Snack',
    time: 15,
    emoji: '🥣',
    description: 'Crispy papdi topped with yogurt, chutneys, and spices.',
    ingredients: ['Papdi', 'Curd', 'Tamarind chutney', 'Green chutney', 'Sev', 'Chaat masala'],
    instructions: [
      'Arrange papdi on a serving plate.',
      'Add whisked curd over the papdi.',
      'Drizzle tamarind and green chutney.',
      'Sprinkle sev and chaat masala before serving.',
    ],
  },
  {
    id: 74,
    name: 'Aloo Tikki',
    category: 'Snack',
    time: 20,
    emoji: '🥔',
    description: 'Golden potato patties flavoured with Indian spices.',
    ingredients: ['Potato', 'Cornflour', 'Coriander', 'Cumin powder', 'Chaat masala'],
    instructions: [
      'Boil and mash the potatoes.',
      'Mix with cornflour, coriander, and spices.',
      'Shape into small flat patties.',
      'Cook on a lightly greased pan until golden on both sides.',
    ],
  },
  {
    id: 75,
    name: 'Corn Chaat',
    category: 'Snack',
    time: 10,
    emoji: '🌽',
    description: 'Sweet corn mixed with vegetables, lemon, and tangy spices.',
    ingredients: ['Sweet corn', 'Onion', 'Tomato', 'Lemon', 'Chaat masala', 'Coriander'],
    instructions: [
      'Cook the sweet corn until tender.',
      'Chop onion and tomato.',
      'Combine the corn and vegetables.',
      'Add lemon juice, chaat masala, and coriander.',
    ],
  },
  {
    id: 76,
    name: 'Spinach Cheese Toast',
    category: 'Snack',
    time: 15,
    emoji: '🍞',
    description: 'Toasted bread topped with spinach and melted cheese.',
    ingredients: ['Bread', 'Spinach', 'Cheese', 'Garlic', 'Black pepper'],
    instructions: [
      'Wash and chop the spinach.',
      'Cook spinach with garlic and black pepper.',
      'Spread the mixture over bread and add cheese.',
      'Toast until the cheese melts.',
    ],
  },
  {
    id: 77,
    name: 'Masala Papad',
    category: 'Snack',
    time: 10,
    emoji: '🥙',
    description: 'Crispy papad topped with chopped vegetables and spices.',
    ingredients: ['Papad', 'Onion', 'Tomato', 'Coriander', 'Lemon', 'Chaat masala'],
    instructions: [
      'Roast the papad until crisp.',
      'Finely chop onion and tomato.',
      'Mix the vegetables with coriander and lemon juice.',
      'Spread the mixture over the papad and serve immediately.',
    ],
  },
  {
    id: 78,
    name: 'Vegetable Pakora',
    category: 'Snack',
    time: 25,
    emoji: '🥕',
    description: 'Mixed vegetables coated in seasoned gram-flour batter.',
    ingredients: ['Besan', 'Onion', 'Potato', 'Spinach', 'Carom seeds', 'Spices'],
    instructions: [
      'Slice the vegetables into small pieces.',
      'Mix besan with spices and enough water to make a batter.',
      'Coat the vegetables with the batter.',
      'Bake or cook in a pan until fully cooked.',
    ],
  },
  {
    id: 79,
    name: 'Paneer Pakora',
    category: 'Snack',
    time: 20,
    emoji: '🧀',
    description: 'Paneer pieces coated with a spiced gram-flour batter.',
    ingredients: ['Paneer', 'Besan', 'Turmeric', 'Chilli powder', 'Carom seeds'],
    instructions: [
      'Cut paneer into bite-sized pieces.',
      'Prepare a smooth besan batter with spices and water.',
      'Coat the paneer pieces with the batter.',
      'Cook in a pan until the coating is crisp and cooked through.',
    ],
  },
  {
    id: 80,
    name: 'Sweet Potato Fries',
    category: 'Snack',
    time: 25,
    emoji: '🍠',
    description: 'Oven-baked sweet potato strips with mild seasoning.',
    ingredients: ['Sweet potato', 'Olive oil', 'Paprika', 'Black pepper', 'Salt'],
    instructions: [
      'Wash and cut the sweet potato into strips.',
      'Toss with olive oil and seasoning.',
      'Arrange on a baking tray.',
      'Bake until tender and lightly crisp.',
    ],
  },
  {
    id: 81,
    name: 'Carrot Sticks with Hummus',
    category: 'Snack',
    time: 10,
    emoji: '🥕',
    description: 'Fresh carrot sticks served with creamy chickpea hummus.',
    ingredients: ['Carrot', 'Cooked chickpeas', 'Tahini', 'Lemon juice', 'Garlic'],
    instructions: [
      'Wash, peel, and cut the carrots into sticks.',
      'Blend chickpeas, tahini, lemon juice, and garlic.',
      'Add a little water until smooth.',
      'Serve the carrot sticks with hummus.',
    ],
  },
  {
    id: 82,
    name: 'Cucumber Yogurt Dip',
    category: 'Snack',
    time: 10,
    emoji: '🥒',
    description: 'A refreshing yogurt dip with cucumber and herbs.',
    ingredients: ['Curd', 'Cucumber', 'Mint', 'Roasted cumin', 'Black pepper'],
    instructions: [
      'Whisk the curd until smooth.',
      'Grate the cucumber and squeeze out excess water.',
      'Mix cucumber into the curd.',
      'Add mint, cumin, and black pepper.',
    ],
  },
  {
    id: 83,
    name: 'Banana Peanut Butter Toast',
    category: 'Snack',
    time: 5,
    emoji: '🍌',
    description: 'Toast topped with peanut butter and sliced banana.',
    ingredients: ['Whole-wheat bread', 'Banana', 'Peanut butter', 'Cinnamon'],
    instructions: [
      'Toast the bread slices.',
      'Spread peanut butter over the toast.',
      'Arrange banana slices on top.',
      'Sprinkle with cinnamon if desired.',
    ],
  },
  {
    id: 84,
    name: 'Chocolate Oat Bites',
    category: 'Snack',
    time: 15,
    emoji: '🍫',
    description: 'Small no-bake bites made with oats, cocoa, and peanut butter.',
    ingredients: ['Oats', 'Peanut butter', 'Cocoa powder', 'Dates', 'Milk'],
    instructions: [
      'Mash the dates into a paste.',
      'Mix oats, cocoa powder, peanut butter, and dates.',
      'Add a little milk if needed to bind the mixture.',
      'Shape into small bites and chill before serving.',
    ],
  },
    {
    id: 85,
    name: 'Vegetable Paniyaram',
    category: 'Breakfast',
    time: 20,
    emoji: '🥘',
    description: 'Small South Indian rice and lentil dumplings with vegetables.',
    ingredients: ['Idli batter', 'Onion', 'Carrot', 'Capsicum', 'Curry leaves'],
    instructions: [
      'Chop the vegetables finely.',
      'Mix them into the idli batter.',
      'Pour the batter into a lightly greased paniyaram pan.',
      'Cook both sides until golden and cooked through.',
    ],
  },
  {
    id: 86,
    name: 'Ragi Idli',
    category: 'Breakfast',
    time: 25,
    emoji: '🥣',
    description: 'Soft steamed idlis prepared with finger millet flour.',
    ingredients: ['Ragi flour', 'Idli batter', 'Curd', 'Salt'],
    instructions: [
      'Mix ragi flour with idli batter and curd.',
      'Add salt and mix until smooth.',
      'Pour into greased idli moulds.',
      'Steam until cooked and serve with chutney.',
    ],
  },
  {
    id: 87,
    name: 'Vegetable Handvo',
    category: 'Breakfast',
    time: 35,
    emoji: '🍰',
    description: 'A savoury Gujarati baked cake made with lentils, rice, and vegetables.',
    ingredients: ['Handvo flour', 'Curd', 'Bottle gourd', 'Carrot', 'Sesame seeds'],
    instructions: [
      'Mix handvo flour with curd and allow it to rest.',
      'Add grated vegetables and seasoning.',
      'Pour into a greased baking dish.',
      'Add sesame seeds and bake until cooked through.',
    ],
  },
  {
    id: 88,
    name: 'Paneer Bhurji Toast',
    category: 'Breakfast',
    time: 15,
    emoji: '🍞',
    description: 'Toasted bread topped with spiced crumbled paneer.',
    ingredients: ['Paneer', 'Bread', 'Onion', 'Tomato', 'Capsicum', 'Spices'],
    instructions: [
      'Crumble the paneer.',
      'Cook onion, tomato, and capsicum with spices.',
      'Add paneer and mix until heated.',
      'Serve over toasted bread.',
    ],
  },
  {
    id: 89,
    name: 'Vegetable Dalia',
    category: 'Breakfast',
    time: 25,
    emoji: '🥣',
    description: 'A wholesome broken-wheat porridge cooked with vegetables.',
    ingredients: ['Broken wheat', 'Carrot', 'Peas', 'Beans', 'Cumin'],
    instructions: [
      'Rinse the broken wheat.',
      'Cook cumin and chopped vegetables in a pot.',
      'Add broken wheat and water.',
      'Cook until soft and serve warm.',
    ],
  },
  {
    id: 90,
    name: 'Besan Vegetable Toast',
    category: 'Breakfast',
    time: 15,
    emoji: '🥪',
    description: 'Bread coated with gram-flour batter and chopped vegetables.',
    ingredients: ['Bread', 'Besan', 'Onion', 'Tomato', 'Coriander', 'Spices'],
    instructions: [
      'Mix besan with water and spices to make a smooth batter.',
      'Add chopped vegetables and coriander.',
      'Coat the bread lightly with the mixture.',
      'Cook on a greased pan until both sides are golden.',
    ],
  },
  {
    id: 91,
    name: 'Mango Yogurt Bowl',
    category: 'Breakfast',
    time: 5,
    emoji: '🥭',
    description: 'Creamy yogurt topped with fresh mango and crunchy nuts.',
    ingredients: ['Plain yogurt', 'Mango', 'Almonds', 'Pumpkin seeds'],
    instructions: [
      'Place yogurt in a bowl.',
      'Peel and cut the mango into cubes.',
      'Add mango, almonds, and pumpkin seeds.',
      'Serve fresh.',
    ],
  },
  {
    id: 92,
    name: 'Vegetable Cheese Paratha',
    category: 'Breakfast',
    time: 25,
    emoji: '🧀',
    description: 'Whole-wheat flatbread filled with vegetables and cheese.',
    ingredients: ['Whole-wheat flour', 'Carrot', 'Capsicum', 'Cheese', 'Spices'],
    instructions: [
      'Prepare a soft dough using whole-wheat flour.',
      'Mix grated vegetables, cheese, and spices.',
      'Fill the dough with the mixture and roll gently.',
      'Cook on a hot pan until both sides are done.',
    ],
  },
  {
    id: 93,
    name: 'Oats Vegetable Chilla',
    category: 'Breakfast',
    time: 20,
    emoji: '🥞',
    description: 'Savoury pancakes prepared with oats and chopped vegetables.',
    ingredients: ['Oats', 'Besan', 'Onion', 'Carrot', 'Curd', 'Spices'],
    instructions: [
      'Grind the oats into a coarse powder.',
      'Mix with besan, curd, and water.',
      'Add chopped vegetables and spices.',
      'Spread the batter on a pan and cook both sides.',
    ],
  },
  {
    id: 94,
    name: 'Pineapple Coconut Smoothie',
    category: 'Snack',
    time: 5,
    emoji: '🍍',
    description: 'A refreshing smoothie made with pineapple and coconut milk.',
    ingredients: ['Pineapple', 'Coconut milk', 'Banana', 'Ice'],
    instructions: [
      'Cut the pineapple into small pieces.',
      'Add pineapple, banana, and coconut milk to a blender.',
      'Blend until smooth.',
      'Serve chilled.',
    ],
  },
  {
    id: 95,
    name: 'Beetroot Hummus Toast',
    category: 'Snack',
    time: 10,
    emoji: '🍞',
    description: 'Toasted bread topped with colourful beetroot hummus.',
    ingredients: ['Bread', 'Cooked chickpeas', 'Beetroot', 'Tahini', 'Lemon juice'],
    instructions: [
      'Blend cooked chickpeas with beetroot, tahini, and lemon juice.',
      'Add a little water to make a smooth spread.',
      'Toast the bread slices.',
      'Spread the hummus over the toast.',
    ],
  },
  {
    id: 96,
    name: 'Apple Cinnamon Yogurt',
    category: 'Snack',
    time: 5,
    emoji: '🍎',
    description: 'Plain yogurt topped with apple pieces and cinnamon.',
    ingredients: ['Plain yogurt', 'Apple', 'Cinnamon', 'Walnuts'],
    instructions: [
      'Place yogurt in a serving bowl.',
      'Wash and chop the apple.',
      'Add apple pieces and cinnamon.',
      'Top with chopped walnuts.',
    ],
  },
    {
    id: 97,
    name: 'Quinoa Vegetable Salad',
    category: 'Lunch',
    time: 20,
    emoji: '🥗',
    description: 'A colourful salad with quinoa and fresh vegetables.',
    ingredients: ['Quinoa', 'Cucumber', 'Tomato', 'Capsicum', 'Lemon juice'],
    instructions: [
      'Rinse and cook the quinoa.',
      'Allow it to cool.',
      'Chop the vegetables.',
      'Combine everything with lemon juice and serve.',
    ],
  },
  {
    id: 98,
    name: 'Sweet Corn Vegetable Soup',
    category: 'Dinner',
    time: 20,
    emoji: '🍲',
    description: 'A warm soup prepared with sweet corn and vegetables.',
    ingredients: ['Sweet corn', 'Carrot', 'Beans', 'Cornflour', 'Black pepper'],
    instructions: [
      'Cook the sweet corn and vegetables in water.',
      'Mix cornflour with a little water.',
      'Add the cornflour mixture to the soup while stirring.',
      'Simmer until slightly thick and season.',
    ],
  },
  {
    id: 99,
    name: 'Vegetable Stuffed Roti',
    category: 'Lunch',
    time: 25,
    emoji: '🫓',
    description: 'Whole-wheat roti filled with a seasoned vegetable mixture.',
    ingredients: ['Whole-wheat flour', 'Carrot', 'Cabbage', 'Peas', 'Coriander'],
    instructions: [
      'Prepare a soft dough using whole-wheat flour.',
      'Cook the chopped vegetables with seasoning.',
      'Fill the dough with the vegetable mixture.',
      'Roll and cook on a hot pan.',
    ],
  },
  {
    id: 100,
    name: 'Chocolate Banana Smoothie',
    category: 'Snack',
    time: 5,
    emoji: '🍌',
    description: 'A creamy smoothie made with banana, milk, and cocoa.',
    ingredients: ['Banana', 'Milk', 'Cocoa powder', 'Dates'],
    instructions: [
      'Peel and slice the banana.',
      'Add banana, milk, cocoa, and dates to a blender.',
      'Blend until smooth.',
      'Serve immediately.',
    ],
  },
  {
    id: 101,
    name: 'Spinach Paneer Rice Bowl',
    category: 'Lunch',
    time: 25,
    emoji: '🥬',
    description: 'A balanced rice bowl with spinach, paneer, and mild spices.',
    ingredients: ['Cooked rice', 'Paneer', 'Spinach', 'Onion', 'Cumin'],
    instructions: [
      'Cook onion and cumin in a pan.',
      'Add spinach and cook until wilted.',
      'Add paneer cubes and season.',
      'Serve over cooked rice.',
    ],
  },
  {
    id: 102,
    name: 'Chickpea Vegetable Wrap',
    category: 'Lunch',
    time: 15,
    emoji: '🌯',
    description: 'A flatbread wrap filled with chickpeas and crunchy vegetables.',
    ingredients: ['Cooked chickpeas', 'Whole-wheat roti', 'Cucumber', 'Tomato', 'Yogurt'],
    instructions: [
      'Mash some chickpeas lightly with seasoning.',
      'Chop cucumber and tomato.',
      'Spread yogurt over the roti.',
      'Add chickpeas and vegetables, then roll.',
    ],
  },
  {
    id: 103,
    name: 'Pumpkin Coconut Curry',
    category: 'Dinner',
    time: 30,
    emoji: '🎃',
    description: 'Soft pumpkin pieces simmered in a gently spiced coconut sauce.',
    ingredients: ['Pumpkin', 'Coconut milk', 'Onion', 'Ginger', 'Turmeric'],
    instructions: [
      'Peel and cube the pumpkin.',
      'Cook onion and ginger with turmeric.',
      'Add pumpkin and coconut milk.',
      'Simmer until the pumpkin is tender.',
    ],
  },
  {
    id: 104,
    name: 'Broccoli Cheese Pasta',
    category: 'Dinner',
    time: 25,
    emoji: '🥦',
    description: 'Pasta combined with broccoli and a creamy cheese sauce.',
    ingredients: ['Pasta', 'Broccoli', 'Milk', 'Cheese', 'Black pepper'],
    instructions: [
      'Cook the pasta according to the package instructions.',
      'Steam the broccoli until tender.',
      'Prepare a sauce using milk, cheese, and black pepper.',
      'Mix the pasta and broccoli into the sauce.',
    ],
  },
  {
    id: 105,
    name: 'Lentil Vegetable Soup',
    category: 'Dinner',
    time: 30,
    emoji: '🥣',
    description: 'A hearty soup made with lentils and mixed vegetables.',
    ingredients: ['Red lentils', 'Carrot', 'Tomato', 'Onion', 'Vegetable stock'],
    instructions: [
      'Rinse the lentils.',
      'Cook onion, carrot, and tomato in a pot.',
      'Add lentils and vegetable stock.',
      'Simmer until the lentils are soft.',
    ],
  },
  {
    id: 106,
    name: 'Avocado Cucumber Sandwich',
    category: 'Snack',
    time: 10,
    emoji: '🥑',
    description: 'A fresh sandwich with creamy avocado and crisp cucumber.',
    ingredients: ['Whole-wheat bread', 'Avocado', 'Cucumber', 'Lemon', 'Black pepper'],
    instructions: [
      'Mash avocado with lemon juice and black pepper.',
      'Slice the cucumber.',
      'Spread avocado over the bread.',
      'Add cucumber and close the sandwich.',
    ],
  },
  {
    id: 107,
    name: 'Masala Oats',
    category: 'Breakfast',
    time: 15,
    emoji: '🥣',
    description: 'A savoury oat dish cooked with vegetables and Indian spices.',
    ingredients: ['Oats', 'Carrot', 'Peas', 'Onion', 'Tomato', 'Turmeric'],
    instructions: [
      'Cook onion and tomato with turmeric.',
      'Add chopped vegetables and a little water.',
      'Add oats and stir.',
      'Cook until soft and serve warm.',
    ],
  },
  {
    id: 108,
    name: 'Coconut Vegetable Rice',
    category: 'Lunch',
    time: 25,
    emoji: '🥥',
    description: 'Fragrant rice cooked with coconut and mixed vegetables.',
    ingredients: ['Rice', 'Fresh coconut', 'Carrot', 'Beans', 'Curry leaves'],
    instructions: [
      'Cook the rice and set aside.',
      'Cook the vegetables with curry leaves.',
      'Add grated coconut and mix.',
      'Add cooked rice and combine gently.',
    ],
  },
    {
    id: 109,
    name: "Paneer Tikka Rice Bowl",
    category: "Lunch",
    time: "30 min",
    emoji: "🍚",
    description: "A filling rice bowl topped with spiced paneer and fresh vegetables.",
    ingredients: ["Cooked rice", "Paneer cubes", "Capsicum", "Onion", "Curd", "Tikka masala", "Lemon juice"],
    instructions: [
      "Mix curd, tikka masala and lemon juice, then coat the paneer cubes.",
      "Cook the paneer with capsicum and onion in a pan until lightly golden.",
      "Serve the paneer mixture over warm rice."
    ]
  },
  {
    id: 110,
    name: "Vegetable Hakka Noodle Bowl",
    category: "Dinner",
    time: "25 min",
    emoji: "🍜",
    description: "A quick noodle bowl with colourful vegetables and mild seasonings.",
    ingredients: ["Hakka noodles", "Cabbage", "Carrot", "Capsicum", "Spring onion", "Soy sauce", "Black pepper"],
    instructions: [
      "Boil the noodles according to the packet instructions and drain.",
      "Stir-fry the vegetables in a little oil until slightly tender.",
      "Add noodles, soy sauce and pepper, then toss everything together."
    ]
  },
  {
    id: 111,
    name: "Moong Dal Vegetable Soup",
    category: "Dinner",
    time: "30 min",
    emoji: "🥣",
    description: "A comforting soup made with yellow moong dal and vegetables.",
    ingredients: ["Yellow moong dal", "Carrot", "Tomato", "Bottle gourd", "Turmeric", "Cumin", "Coriander leaves"],
    instructions: [
      "Cook the moong dal with chopped vegetables, turmeric and water until soft.",
      "Mash lightly to create a thick soup consistency.",
      "Add a cumin tempering and garnish with coriander leaves."
    ]
  },
  {
    id: 112,
    name: "Corn and Paneer Sandwich",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥪",
    description: "A toasted sandwich filled with sweet corn, crumbled paneer and herbs.",
    ingredients: ["Whole wheat bread", "Sweet corn", "Paneer", "Capsicum", "Black pepper", "Coriander leaves"],
    instructions: [
      "Mix cooked sweet corn, crumbled paneer, capsicum and seasonings.",
      "Spread the filling between two bread slices.",
      "Toast until the bread is crisp and the filling is warm."
    ]
  },
  {
    id: 113,
    name: "Beetroot Vegetable Cutlets",
    category: "Snack",
    time: "30 min",
    emoji: "🥕",
    description: "Colourful beetroot cutlets mixed with potatoes and mild spices.",
    ingredients: ["Beetroot", "Boiled potato", "Carrot", "Bread crumbs", "Garam masala", "Coriander leaves"],
    instructions: [
      "Grate the beetroot and carrot, then mix with mashed potato and spices.",
      "Shape the mixture into small cutlets and coat with bread crumbs.",
      "Shallow-fry or bake until the cutlets are firm and golden."
    ]
  },
  {
    id: 114,
    name: "Mango Coconut Overnight Oats",
    category: "Breakfast",
    time: "10 min + chilling",
    emoji: "🥭",
    description: "Creamy overnight oats with mango and coconut flavours.",
    ingredients: ["Rolled oats", "Milk", "Mango", "Desiccated coconut", "Chia seeds", "Curd"],
    instructions: [
      "Combine oats, milk, curd and chia seeds in a container.",
      "Refrigerate for several hours or overnight.",
      "Top with chopped mango and coconut before serving."
    ]
  },
  {
    id: 115,
    name: "Chickpea Spinach Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍲",
    description: "A hearty curry combining chickpeas with spinach and tomato gravy.",
    ingredients: ["Boiled chickpeas", "Spinach", "Tomato", "Onion", "Ginger", "Cumin", "Coriander powder"],
    instructions: [
      "Cook onion, ginger and tomato with the spices until soft.",
      "Add spinach and cook until wilted.",
      "Stir in chickpeas and simmer until the curry thickens."
    ]
  },
  {
    id: 116,
    name: "Masala Sweet Potato Bowl",
    category: "Snack",
    time: "25 min",
    emoji: "🍠",
    description: "Roasted sweet potato pieces tossed with tangy Indian spices.",
    ingredients: ["Sweet potato", "Lemon juice", "Roasted cumin powder", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Peel and cube the sweet potato.",
      "Roast or cook the cubes until tender and lightly crisp.",
      "Toss with lemon juice, cumin powder and chaat masala."
    ]
  },
  {
    id: 117,
    name: "Vegetable Semolina Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft savoury pancakes made with semolina, curd and chopped vegetables.",
    ingredients: ["Semolina", "Curd", "Carrot", "Onion", "Capsicum", "Cumin seeds", "Coriander leaves"],
    instructions: [
      "Mix semolina and curd with a little water to make a thick batter.",
      "Stir in the chopped vegetables, cumin and coriander.",
      "Cook small pancakes on a lightly greased pan until golden on both sides."
    ]
  },
  {
    id: 118,
    name: "Black Bean Vegetable Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A wholesome wrap filled with black beans and crunchy vegetables.",
    ingredients: ["Whole wheat tortilla", "Cooked black beans", "Lettuce", "Tomato", "Capsicum", "Curd", "Lemon juice"],
    instructions: [
      "Mash the black beans lightly and season with lemon juice.",
      "Spread the beans over the tortilla and add the vegetables.",
      "Add a little curd dressing, roll tightly and serve."
    ]
  },
  {
    id: 119,
    name: "Pumpkin Lentil Soup",
    category: "Dinner",
    time: "30 min",
    emoji: "🎃",
    description: "A smooth and comforting soup made with pumpkin and red lentils.",
    ingredients: ["Pumpkin", "Red lentils", "Onion", "Garlic", "Black pepper", "Cumin", "Vegetable stock"],
    instructions: [
      "Cook chopped pumpkin, lentils, onion and garlic in vegetable stock.",
      "Simmer until the pumpkin and lentils become soft.",
      "Blend until smooth and season with cumin and black pepper."
    ]
  },
  {
    id: 120,
    name: "Apple Cinnamon Peanut Oats",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍎",
    description: "Warm oatmeal topped with apple pieces, cinnamon and peanut butter.",
    ingredients: ["Rolled oats", "Milk", "Apple", "Peanut butter", "Cinnamon powder", "Chopped almonds"],
    instructions: [
      "Cook the oats with milk until creamy.",
      "Add chopped apple and cinnamon, then stir gently.",
      "Serve with peanut butter and chopped almonds on top."
    ]
  },
    {
    id: 121,
    name: "Vegetable Cheese Uttapam",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "A soft, savoury uttapam topped with vegetables and melted cheese.",
    ingredients: ["Dosa batter", "Onion", "Tomato", "Capsicum", "Grated cheese", "Coriander leaves"],
    instructions: [
      "Pour a ladle of dosa batter onto a heated, lightly greased pan.",
      "Add chopped vegetables and grated cheese on top.",
      "Cook on both sides until the base is golden and the cheese melts."
    ]
  },
  {
    id: 122,
    name: "Rajma Vegetable Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A whole wheat wrap filled with spiced kidney beans and fresh vegetables.",
    ingredients: ["Whole wheat tortilla", "Boiled kidney beans", "Onion", "Tomato", "Lettuce", "Curd", "Chaat masala"],
    instructions: [
      "Mash the kidney beans lightly and mix with chaat masala.",
      "Spread the mixture over the tortilla and add chopped vegetables.",
      "Add curd, roll the tortilla and serve."
    ]
  },
  {
    id: 123,
    name: "Carrot Peas Pulao",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "Fragrant rice cooked with carrots, green peas and mild spices.",
    ingredients: ["Basmati rice", "Carrot", "Green peas", "Onion", "Cumin seeds", "Bay leaf", "Garam masala"],
    instructions: [
      "Wash and soak the rice briefly.",
      "Sauté cumin, bay leaf, onion, carrot and peas with mild spices.",
      "Add rice and water, then cook until the grains are tender."
    ]
  },
  {
    id: 124,
    name: "Cucumber Mint Yogurt Bowl",
    category: "Snack",
    time: "10 min",
    emoji: "🥒",
    description: "A refreshing yogurt bowl with cucumber, mint and roasted cumin.",
    ingredients: ["Plain curd", "Cucumber", "Mint leaves", "Roasted cumin powder", "Black salt"],
    instructions: [
      "Whisk the curd until smooth.",
      "Add finely chopped cucumber and mint leaves.",
      "Season with roasted cumin and black salt before serving."
    ]
  },
  {
    id: 125,
    name: "Ragi Banana Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft pancakes made with nutritious ragi flour and mashed banana.",
    ingredients: ["Ragi flour", "Banana", "Milk", "Curd", "Cardamom powder", "Baking powder"],
    instructions: [
      "Mash the banana and mix with ragi flour, milk, curd and baking powder.",
      "Add a pinch of cardamom and mix into a smooth batter.",
      "Cook small pancakes on a lightly greased pan until done on both sides."
    ]
  },
  {
    id: 126,
    name: "Mushroom Peas Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🍄",
    description: "A simple rice dish with mushrooms, green peas and aromatic spices.",
    ingredients: ["Cooked rice", "Mushrooms", "Green peas", "Onion", "Garlic", "Black pepper", "Coriander leaves"],
    instructions: [
      "Sauté onion and garlic until fragrant.",
      "Add sliced mushrooms and peas, then cook until tender.",
      "Mix in cooked rice, season with pepper and garnish with coriander."
    ]
  },
  {
    id: 127,
    name: "Baked Spinach Corn Rolls",
    category: "Snack",
    time: "30 min",
    emoji: "🌯",
    description: "Crispy baked rolls filled with spinach, sweet corn and mild spices.",
    ingredients: ["Whole wheat bread", "Spinach", "Sweet corn", "Grated cheese", "Black pepper", "Mixed herbs"],
    instructions: [
      "Cook chopped spinach and sweet corn with black pepper and herbs.",
      "Place the filling on flattened bread slices and roll them tightly.",
      "Brush lightly with oil and bake until crisp and golden."
    ]
  },
  {
    id: 128,
    name: "Tomato Basil Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "A simple pasta tossed in a fresh tomato and basil sauce.",
    ingredients: ["Pasta", "Tomatoes", "Garlic", "Fresh basil", "Olive oil", "Black pepper", "Grated cheese"],
    instructions: [
      "Boil the pasta according to the packet instructions.",
      "Cook chopped tomatoes and garlic in olive oil until they form a sauce.",
      "Add pasta, basil and pepper, then finish with grated cheese."
    ]
  },
  {
    id: 129,
    name: "Sprouted Moong Chaat Bowl",
    category: "Snack",
    time: "15 min",
    emoji: "🥗",
    description: "A fresh and tangy chaat made with sprouted green gram and vegetables.",
    ingredients: ["Sprouted moong", "Tomato", "Onion", "Cucumber", "Lemon juice", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Steam the sprouts until tender but still slightly firm.",
      "Mix with chopped tomato, onion and cucumber.",
      "Add lemon juice, chaat masala and coriander before serving."
    ]
  },
  {
    id: 130,
    name: "Paneer Vegetable Frankie",
    category: "Lunch",
    time: "25 min",
    emoji: "🌯",
    description: "An Indian-style roll filled with spiced paneer and sautéed vegetables.",
    ingredients: ["Whole wheat roti", "Paneer", "Capsicum", "Onion", "Tomato sauce", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Sauté paneer, capsicum and onion with chaat masala.",
      "Warm the roti and spread a little tomato sauce over it.",
      "Add the paneer filling, roll tightly and serve warm."
    ]
  },
  {
    id: 131,
    name: "Cauliflower Peas Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥦",
    description: "A comforting Indian curry with cauliflower florets and green peas.",
    ingredients: ["Cauliflower", "Green peas", "Tomato", "Onion", "Ginger", "Turmeric", "Coriander powder"],
    instructions: [
      "Sauté onion and ginger, then add tomato and spices.",
      "Add cauliflower florets and green peas with a little water.",
      "Cover and cook until the vegetables are tender."
    ]
  },
  {
    id: 132,
    name: "Dates Almond Energy Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🌰",
    description: "Naturally sweet snack bites made with dates, almonds and oats.",
    ingredients: ["Dates", "Almonds", "Rolled oats", "Peanut butter", "Cardamom powder"],
    instructions: [
      "Blend dates and almonds into a coarse mixture.",
      "Add oats, peanut butter and cardamom, then mix well.",
      "Shape into small balls and refrigerate until firm."
    ]
  },
    {
    id: 133,
    name: "Vegetable Manchow Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🥣",
    description: "A warm and flavourful Indo-Chinese soup with finely chopped vegetables.",
    ingredients: ["Cabbage", "Carrot", "Capsicum", "Spring onion", "Garlic", "Soy sauce", "Cornflour", "Black pepper"],
    instructions: [
      "Sauté garlic and spring onion, then add the chopped vegetables.",
      "Add water, soy sauce and pepper, and bring to a gentle boil.",
      "Stir in cornflour mixed with water and cook until slightly thick."
    ]
  },
  {
    id: 134,
    name: "Aloo Palak Paratha",
    category: "Breakfast",
    time: "30 min",
    emoji: "🫓",
    description: "Whole wheat parathas stuffed with a tasty potato and spinach filling.",
    ingredients: ["Whole wheat flour", "Boiled potato", "Spinach", "Green chilli", "Cumin powder", "Coriander leaves"],
    instructions: [
      "Mash the potato and mix with chopped spinach and seasonings.",
      "Prepare a whole wheat dough and fill small portions with the mixture.",
      "Roll gently and cook on a pan until golden on both sides."
    ]
  },
  {
    id: 135,
    name: "Chickpea Cucumber Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🥗",
    description: "A refreshing salad with chickpeas, cucumber, tomato and lemon dressing.",
    ingredients: ["Boiled chickpeas", "Cucumber", "Tomato", "Onion", "Lemon juice", "Black pepper", "Coriander leaves"],
    instructions: [
      "Rinse and drain the cooked chickpeas.",
      "Chop cucumber, tomato and onion into small pieces.",
      "Combine everything with lemon juice, pepper and coriander."
    ]
  },
  {
    id: 136,
    name: "Creamy Vegetable Dalia",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥣",
    description: "A comforting broken wheat porridge cooked with vegetables and milk.",
    ingredients: ["Broken wheat", "Carrot", "Green peas", "Milk", "Cumin seeds", "Black pepper", "Salt"],
    instructions: [
      "Rinse the broken wheat and cook it with water until partly soft.",
      "Add chopped vegetables and continue cooking until tender.",
      "Stir in milk, season with pepper and cook until creamy."
    ]
  },
  {
    id: 137,
    name: "Tandoori Broccoli Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🥦",
    description: "Broccoli florets coated in a spiced yogurt marinade and roasted.",
    ingredients: ["Broccoli", "Curd", "Ginger-garlic paste", "Tandoori masala", "Lemon juice", "Besan"],
    instructions: [
      "Mix curd, ginger-garlic paste, tandoori masala, lemon juice and besan.",
      "Coat the broccoli florets evenly with the marinade.",
      "Bake or air-fry until tender with lightly crisp edges."
    ]
  },
  {
    id: 138,
    name: "Peanut Vegetable Noodles",
    category: "Dinner",
    time: "25 min",
    emoji: "🍜",
    description: "Noodles tossed with crunchy vegetables and a creamy peanut dressing.",
    ingredients: ["Noodles", "Carrot", "Capsicum", "Cabbage", "Peanut butter", "Soy sauce", "Lemon juice"],
    instructions: [
      "Cook the noodles according to the packet instructions.",
      "Mix peanut butter, soy sauce and lemon juice with a little warm water.",
      "Stir-fry the vegetables, add noodles and toss with the peanut dressing."
    ]
  },
  {
    id: 139,
    name: "Mango Coconut Chia Pudding",
    category: "Breakfast",
    time: "10 min + chilling",
    emoji: "🥭",
    description: "A chilled chia pudding layered with mango and coconut flavours.",
    ingredients: ["Chia seeds", "Milk", "Mango", "Coconut milk", "Desiccated coconut"],
    instructions: [
      "Mix chia seeds with milk and coconut milk.",
      "Refrigerate for several hours until the mixture thickens.",
      "Top with chopped mango and desiccated coconut."
    ]
  },
  {
    id: 140,
    name: "Vegetable Stuffed Sweet Potato",
    category: "Lunch",
    time: "35 min",
    emoji: "🍠",
    description: "Baked sweet potato filled with a savoury mixture of vegetables and beans.",
    ingredients: ["Sweet potato", "Boiled kidney beans", "Corn", "Tomato", "Capsicum", "Curd", "Black pepper"],
    instructions: [
      "Bake or steam the sweet potato until completely tender.",
      "Mix kidney beans, corn, tomato and capsicum with black pepper.",
      "Split the sweet potato and fill it with the vegetable mixture and curd."
    ]
  },
  {
    id: 141,
    name: "Vegetable Coconut Khichdi",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "A mild and creamy khichdi made with rice, lentils and coconut.",
    ingredients: ["Rice", "Moong dal", "Carrot", "Green peas", "Coconut milk", "Turmeric", "Cumin seeds"],
    instructions: [
      "Rinse the rice and moong dal together.",
      "Add vegetables, turmeric and water, then cook until soft.",
      "Stir in coconut milk and cumin tempering before serving."
    ]
  },
  {
    id: 142,
    name: "Corn and Spinach Chilla",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Savoury gram flour pancakes with spinach and sweet corn.",
    ingredients: ["Besan", "Spinach", "Sweet corn", "Onion", "Cumin seeds", "Turmeric", "Coriander leaves"],
    instructions: [
      "Mix besan with water, turmeric and cumin to make a smooth batter.",
      "Add chopped spinach, corn, onion and coriander.",
      "Pour small portions onto a heated pan and cook on both sides."
    ]
  },
  {
    id: 143,
    name: "Roasted Chickpea Salad Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A colourful bowl of roasted chickpeas, fresh vegetables and yogurt dressing.",
    ingredients: ["Boiled chickpeas", "Lettuce", "Cucumber", "Tomato", "Carrot", "Curd", "Lemon juice", "Paprika"],
    instructions: [
      "Season the chickpeas with paprika and roast until lightly crisp.",
      "Arrange lettuce, cucumber, tomato and carrot in a bowl.",
      "Add the chickpeas and drizzle with a curd and lemon dressing."
    ]
  },
  {
    id: 144,
    name: "Cinnamon Pear Oatmeal",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍐",
    description: "Warm and creamy oatmeal topped with sweet pear and cinnamon.",
    ingredients: ["Rolled oats", "Milk", "Pear", "Cinnamon powder", "Chopped walnuts", "Honey"],
    instructions: [
      "Cook the oats with milk until creamy.",
      "Add chopped pear and cinnamon, then cook briefly.",
      "Serve with walnuts and a little honey on top."
    ]
  },
    {
    id: 145,
    name: "Paneer Stuffed Mushroom Caps",
    category: "Snack",
    time: "25 min",
    emoji: "🍄",
    description: "Mushroom caps filled with seasoned paneer and herbs.",
    ingredients: ["Large mushrooms", "Paneer", "Capsicum", "Onion", "Black pepper", "Mixed herbs", "Grated cheese"],
    instructions: [
      "Remove the mushroom stems and clean the caps.",
      "Mix crumbled paneer with chopped capsicum, onion and seasonings.",
      "Fill the mushroom caps, top with cheese and bake until tender."
    ]
  },
  {
    id: 146,
    name: "Vegetable Lemon Quinoa",
    category: "Lunch",
    time: "25 min",
    emoji: "🍋",
    description: "A light quinoa dish with vegetables, lemon and fresh herbs.",
    ingredients: ["Quinoa", "Carrot", "Green peas", "Capsicum", "Lemon juice", "Cumin seeds", "Coriander leaves"],
    instructions: [
      "Rinse quinoa and cook it according to the packet instructions.",
      "Sauté the vegetables with cumin seeds until tender.",
      "Mix in quinoa, lemon juice and coriander leaves."
    ]
  },
  {
    id: 147,
    name: "Creamy Tomato Basil Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🍅",
    description: "A smooth tomato soup flavoured with fresh basil and mild seasoning.",
    ingredients: ["Tomatoes", "Onion", "Garlic", "Fresh basil", "Milk", "Black pepper", "Olive oil"],
    instructions: [
      "Cook tomatoes, onion and garlic until soft.",
      "Blend the mixture until smooth and return it to the pan.",
      "Add milk, basil and pepper, then heat gently before serving."
    ]
  },
  {
    id: 148,
    name: "Banana Oat Breakfast Muffins",
    category: "Breakfast",
    time: "30 min",
    emoji: "🧁",
    description: "Soft homemade muffins made with banana and rolled oats.",
    ingredients: ["Banana", "Rolled oats", "Whole wheat flour", "Milk", "Baking powder", "Cinnamon powder", "Chopped walnuts"],
    instructions: [
      "Mash the banana and mix it with milk and the dry ingredients.",
      "Fold in the chopped walnuts and spoon the batter into muffin cups.",
      "Bake until the muffins are cooked through."
    ]
  },
  {
    id: 149,
    name: "Masala Chickpea Sandwich",
    category: "Lunch",
    time: "15 min",
    emoji: "🥪",
    description: "A filling sandwich with mashed chickpeas and Indian spices.",
    ingredients: ["Whole wheat bread", "Boiled chickpeas", "Onion", "Tomato", "Cucumber", "Chaat masala", "Curd"],
    instructions: [
      "Mash the chickpeas and mix with onion and chaat masala.",
      "Spread the mixture onto bread slices and add tomato and cucumber.",
      "Add a little curd, close the sandwich and toast if desired."
    ]
  },
  {
    id: 150,
    name: "Vegetable Barley Khichdi",
    category: "Dinner",
    time: "35 min",
    emoji: "🥣",
    description: "A comforting one-pot meal made with barley, lentils and vegetables.",
    ingredients: ["Barley", "Moong dal", "Carrot", "Green peas", "Tomato", "Turmeric", "Cumin seeds"],
    instructions: [
      "Rinse barley and moong dal thoroughly.",
      "Add vegetables, turmeric and water, then cook until everything softens.",
      "Prepare a cumin tempering and mix it into the khichdi."
    ]
  },
  {
    id: 151,
    name: "Crispy Baked Zucchini Sticks",
    category: "Snack",
    time: "25 min",
    emoji: "🥒",
    description: "Oven-baked zucchini sticks coated with herbs and breadcrumbs.",
    ingredients: ["Zucchini", "Breadcrumbs", "Grated cheese", "Whole wheat flour", "Black pepper", "Mixed herbs"],
    instructions: [
      "Cut the zucchini into sticks.",
      "Coat lightly with flour and then with breadcrumbs, cheese and herbs.",
      "Bake until golden and tender, turning once during cooking."
    ]
  },
  {
    id: 152,
    name: "Strawberry Banana Yogurt Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍓",
    description: "A creamy breakfast bowl topped with fresh fruit and crunchy seeds.",
    ingredients: ["Plain yogurt", "Strawberries", "Banana", "Rolled oats", "Chia seeds", "Almonds"],
    instructions: [
      "Add yogurt to a serving bowl.",
      "Slice the strawberries and banana.",
      "Arrange the fruit over the yogurt and finish with oats, chia seeds and almonds."
    ]
  },
  {
    id: 153,
    name: "Palak Corn Rice Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "A tasty rice bowl with creamy spinach and sweet corn.",
    ingredients: ["Cooked rice", "Spinach", "Sweet corn", "Onion", "Garlic", "Milk", "Black pepper"],
    instructions: [
      "Cook onion and garlic, then add chopped spinach.",
      "Add sweet corn, milk and black pepper and simmer briefly.",
      "Serve the spinach and corn mixture over warm rice."
    ]
  },
  {
    id: 154,
    name: "Vegetable Rava Idli",
    category: "Breakfast",
    time: "25 min",
    emoji: "🍘",
    description: "Soft steamed semolina idlis with carrots, peas and mild spices.",
    ingredients: ["Semolina", "Curd", "Carrot", "Green peas", "Mustard seeds", "Curry leaves", "Baking soda"],
    instructions: [
      "Mix semolina and curd with a little water and rest briefly.",
      "Add grated carrot, peas and a tempering of mustard seeds and curry leaves.",
      "Add baking soda and steam the batter in idli moulds until cooked."
    ]
  },
  {
    id: 155,
    name: "Black Bean Corn Quesadilla",
    category: "Lunch",
    time: "20 min",
    emoji: "🫓",
    description: "A toasted tortilla filled with black beans, sweet corn and cheese.",
    ingredients: ["Whole wheat tortilla", "Cooked black beans", "Sweet corn", "Capsicum", "Grated cheese", "Cumin powder"],
    instructions: [
      "Mix black beans, corn, capsicum and cumin powder.",
      "Spread the filling and grated cheese over half of each tortilla.",
      "Fold and toast on a pan until crisp and the cheese melts."
    ]
  },
  {
    id: 156,
    name: "Carrot Ginger Lentil Soup",
    category: "Dinner",
    time: "30 min",
    emoji: "🥕",
    description: "A warming soup made with carrots, red lentils and fresh ginger.",
    ingredients: ["Carrot", "Red lentils", "Ginger", "Onion", "Vegetable stock", "Cumin powder", "Black pepper"],
    instructions: [
      "Sauté onion and ginger until fragrant.",
      "Add chopped carrots, red lentils and vegetable stock, then simmer until soft.",
      "Blend until smooth and season with cumin and black pepper."
    ]
  },
    {
    id: 157,
    name: "Paneer Tikka Stuffed Pita",
    category: "Lunch",
    time: "25 min",
    emoji: "🥙",
    description: "A soft pita pocket filled with spiced paneer and crunchy vegetables.",
    ingredients: ["Whole wheat pita", "Paneer", "Capsicum", "Onion", "Curd", "Tikka masala", "Lettuce"],
    instructions: [
      "Mix curd and tikka masala, then coat the paneer cubes.",
      "Cook the paneer with capsicum and onion until lightly golden.",
      "Fill the pita pocket with lettuce and the paneer mixture."
    ]
  },
  {
    id: 158,
    name: "Vegetable Millet Porridge",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥣",
    description: "A warm savoury porridge made with millet and mixed vegetables.",
    ingredients: ["Foxtail millet", "Carrot", "Green peas", "Beans", "Cumin seeds", "Turmeric", "Coriander leaves"],
    instructions: [
      "Rinse the millet and soak it briefly.",
      "Cook it with chopped vegetables, turmeric and water until soft.",
      "Add cumin tempering and garnish with coriander leaves."
    ]
  },
  {
    id: 159,
    name: "Crispy Corn and Potato Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🌽",
    description: "Small golden bites made with sweet corn, mashed potato and herbs.",
    ingredients: ["Sweet corn", "Boiled potato", "Breadcrumbs", "Capsicum", "Black pepper", "Coriander leaves"],
    instructions: [
      "Mash the potato and mix with sweet corn, capsicum and seasonings.",
      "Shape into small bites and coat with breadcrumbs.",
      "Bake or shallow-fry until golden and crisp."
    ]
  },
  {
    id: 160,
    name: "Methi Matar Pulao",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "Fragrant rice cooked with fresh fenugreek leaves and green peas.",
    ingredients: ["Basmati rice", "Fenugreek leaves", "Green peas", "Onion", "Cumin seeds", "Garam masala", "Ginger"],
    instructions: [
      "Wash and soak the rice briefly.",
      "Sauté onion, ginger, fenugreek leaves and peas with the spices.",
      "Add rice and water, then cook until fluffy."
    ]
  },
  {
    id: 161,
    name: "Creamy Broccoli Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🥦",
    description: "A smooth and comforting soup made with broccoli and milk.",
    ingredients: ["Broccoli", "Onion", "Garlic", "Milk", "Vegetable stock", "Black pepper", "Grated cheese"],
    instructions: [
      "Cook broccoli, onion and garlic in vegetable stock until tender.",
      "Blend the mixture until smooth.",
      "Add milk and pepper, heat gently and finish with grated cheese."
    ]
  },
  {
    id: 162,
    name: "Apple Peanut Butter Toast",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍎",
    description: "Crunchy toast topped with peanut butter and fresh apple slices.",
    ingredients: ["Whole wheat bread", "Apple", "Peanut butter", "Cinnamon powder", "Chopped walnuts"],
    instructions: [
      "Toast the bread slices until lightly crisp.",
      "Spread peanut butter evenly over the toast.",
      "Add apple slices, cinnamon and chopped walnuts."
    ]
  },
  {
    id: 163,
    name: "Vegetable Tofu Stir-Fry",
    category: "Dinner",
    time: "20 min",
    emoji: "🥢",
    description: "A quick stir-fry with tofu and colourful vegetables.",
    ingredients: ["Firm tofu", "Broccoli", "Carrot", "Capsicum", "Soy sauce", "Garlic", "Sesame seeds"],
    instructions: [
      "Cut tofu into cubes and lightly brown them in a pan.",
      "Add garlic and vegetables, then stir-fry until tender-crisp.",
      "Add soy sauce and sesame seeds, then toss everything together."
    ]
  },
  {
    id: 164,
    name: "Dahi Aloo Chaat",
    category: "Snack",
    time: "20 min",
    emoji: "🥔",
    description: "A tangy snack of cooked potatoes topped with yogurt and chutneys.",
    ingredients: ["Boiled potato", "Plain curd", "Tamarind chutney", "Green chutney", "Roasted cumin powder", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Cut the boiled potatoes into bite-sized pieces.",
      "Arrange them in a bowl and add whisked curd.",
      "Top with chutneys, cumin powder, chaat masala and coriander."
    ]
  },
  {
    id: 165,
    name: "Mango Coconut Rice Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥭",
    description: "A refreshing rice bowl combining mango, coconut and crunchy vegetables.",
    ingredients: ["Cooked rice", "Ripe mango", "Cucumber", "Carrot", "Fresh coconut", "Lemon juice", "Mint leaves"],
    instructions: [
      "Allow the cooked rice to cool slightly.",
      "Add chopped mango, cucumber, carrot and fresh coconut.",
      "Finish with lemon juice and chopped mint leaves."
    ]
  },
  {
    id: 166,
    name: "Baked Vegetable Pasta",
    category: "Dinner",
    time: "35 min",
    emoji: "🍝",
    description: "Pasta baked with mixed vegetables, tomato sauce and cheese.",
    ingredients: ["Pasta", "Tomato sauce", "Capsicum", "Carrot", "Sweet corn", "Grated cheese", "Mixed herbs"],
    instructions: [
      "Boil the pasta until just tender and drain.",
      "Mix with tomato sauce, chopped vegetables and herbs.",
      "Top with cheese and bake until hot and lightly golden."
    ]
  },
  {
    id: 167,
    name: "Roasted Makhana Yogurt Chaat",
    category: "Snack",
    time: "15 min",
    emoji: "🥣",
    description: "Crunchy roasted makhana served with creamy yogurt and fresh toppings.",
    ingredients: ["Makhana", "Plain curd", "Tomato", "Cucumber", "Roasted cumin powder", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Dry-roast the makhana until crisp.",
      "Whisk the curd and prepare the chopped vegetable toppings.",
      "Combine in a bowl and season with cumin powder and chaat masala."
    ]
  },
  {
    id: 168,
    name: "Coconut Chana Dal Curry",
    category: "Dinner",
    time: "35 min",
    emoji: "🥥",
    description: "A creamy lentil curry flavoured with coconut and mild Indian spices.",
    ingredients: ["Chana dal", "Coconut milk", "Tomato", "Onion", "Ginger", "Turmeric", "Cumin seeds"],
    instructions: [
      "Soak chana dal and cook until tender.",
      "Prepare a base with onion, ginger, tomato and spices.",
      "Add the dal and coconut milk, then simmer until creamy."
    ]
  },
    {
    id: 169,
    name: "Vegetable Cheese Rice Balls",
    category: "Snack",
    time: "25 min",
    emoji: "🍙",
    description: "Crispy rice balls filled with vegetables, herbs and cheese.",
    ingredients: ["Cooked rice", "Carrot", "Capsicum", "Grated cheese", "Breadcrumbs", "Black pepper", "Mixed herbs"],
    instructions: [
      "Mix cooked rice with finely chopped vegetables, cheese and seasonings.",
      "Shape the mixture into small balls and coat with breadcrumbs.",
      "Bake or shallow-fry until golden and crisp."
    ]
  },
  {
    id: 170,
    name: "Spinach Mushroom Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "Creamy pasta with sautéed mushrooms and fresh spinach.",
    ingredients: ["Pasta", "Mushrooms", "Spinach", "Milk", "Garlic", "Black pepper", "Grated cheese"],
    instructions: [
      "Boil the pasta according to the packet instructions.",
      "Sauté garlic and mushrooms, then add spinach until wilted.",
      "Add milk, cheese and cooked pasta, then mix until creamy."
    ]
  },
  {
    id: 171,
    name: "Peas and Paneer Pulao",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "Aromatic rice cooked with paneer cubes and green peas.",
    ingredients: ["Basmati rice", "Paneer", "Green peas", "Onion", "Cumin seeds", "Garam masala", "Mint leaves"],
    instructions: [
      "Wash and soak the rice briefly.",
      "Sauté onion, cumin and peas, then add paneer and garam masala.",
      "Add rice and water, cook until tender and garnish with mint."
    ]
  },
  {
    id: 172,
    name: "Chocolate Banana Oat Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍌",
    description: "A creamy oatmeal bowl with banana and cocoa flavour.",
    ingredients: ["Rolled oats", "Milk", "Banana", "Cocoa powder", "Peanut butter", "Chopped almonds"],
    instructions: [
      "Cook oats with milk until soft and creamy.",
      "Stir in cocoa powder and half the mashed banana.",
      "Top with remaining banana, peanut butter and almonds."
    ]
  },
  {
    id: 173,
    name: "Baked Cauliflower Tikka",
    category: "Snack",
    time: "30 min",
    emoji: "🥦",
    description: "Cauliflower florets roasted in a spiced yogurt marinade.",
    ingredients: ["Cauliflower", "Curd", "Besan", "Ginger-garlic paste", "Tandoori masala", "Lemon juice"],
    instructions: [
      "Mix curd, besan, ginger-garlic paste, masala and lemon juice.",
      "Coat the cauliflower florets evenly with the marinade.",
      "Bake until tender with lightly browned edges."
    ]
  },
  {
    id: 174,
    name: "Cucumber Avocado Toast",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥑",
    description: "Toasted whole wheat bread topped with creamy avocado and cucumber.",
    ingredients: ["Whole wheat bread", "Avocado", "Cucumber", "Lemon juice", "Black pepper", "Sesame seeds"],
    instructions: [
      "Toast the bread slices until crisp.",
      "Mash avocado with lemon juice and black pepper.",
      "Spread over the toast and add cucumber slices and sesame seeds."
    ]
  },
  {
    id: 175,
    name: "Mixed Vegetable Sambar Bowl",
    category: "Lunch",
    time: "35 min",
    emoji: "🥣",
    description: "A traditional South Indian lentil stew with assorted vegetables.",
    ingredients: ["Toor dal", "Drumstick", "Carrot", "Pumpkin", "Tomato", "Sambar powder", "Tamarind"],
    instructions: [
      "Cook the toor dal until soft and mash it lightly.",
      "Boil the vegetables with tomato, tamarind and sambar powder.",
      "Add the cooked dal and simmer until the flavours combine."
    ]
  },
  {
    id: 176,
    name: "Sweet Corn Paneer Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🌽",
    description: "A colourful salad with sweet corn, paneer and fresh vegetables.",
    ingredients: ["Sweet corn", "Paneer", "Cucumber", "Tomato", "Capsicum", "Lemon juice", "Black pepper"],
    instructions: [
      "Cook the sweet corn until tender and allow it to cool.",
      "Combine with paneer cubes and chopped vegetables.",
      "Add lemon juice and black pepper, then toss gently."
    ]
  },
  {
    id: 177,
    name: "Vegetable Cheese Poha",
    category: "Breakfast",
    time: "20 min",
    emoji: "🍲",
    description: "A savoury poha preparation with vegetables and a little cheese.",
    ingredients: ["Poha", "Onion", "Carrot", "Green peas", "Mustard seeds", "Curry leaves", "Grated cheese"],
    instructions: [
      "Rinse the poha briefly and drain.",
      "Sauté mustard seeds, curry leaves, onion and vegetables until tender.",
      "Add poha, mix gently and finish with grated cheese."
    ]
  },
  {
    id: 178,
    name: "Lentil Vegetable Stuffed Peppers",
    category: "Dinner",
    time: "35 min",
    emoji: "🫑",
    description: "Bell peppers filled with seasoned lentils, rice and vegetables.",
    ingredients: ["Capsicum", "Cooked lentils", "Cooked rice", "Tomato", "Onion", "Cumin powder", "Grated cheese"],
    instructions: [
      "Mix cooked lentils and rice with chopped tomato, onion and cumin.",
      "Fill halved capsicums with the mixture.",
      "Top with cheese and bake until the peppers become tender."
    ]
  },
  {
    id: 179,
    name: "Pineapple Cucumber Chaat",
    category: "Snack",
    time: "10 min",
    emoji: "🍍",
    description: "A refreshing sweet and tangy chaat with pineapple and cucumber.",
    ingredients: ["Pineapple", "Cucumber", "Tomato", "Lemon juice", "Chaat masala", "Mint leaves"],
    instructions: [
      "Cut pineapple, cucumber and tomato into small pieces.",
      "Combine them in a serving bowl.",
      "Add lemon juice, chaat masala and chopped mint."
    ]
  },
  {
    id: 180,
    name: "Creamy Coconut Vegetable Noodles",
    category: "Dinner",
    time: "25 min",
    emoji: "🍜",
    description: "Noodles cooked with colourful vegetables in a mild coconut sauce.",
    ingredients: ["Noodles", "Coconut milk", "Carrot", "Broccoli", "Capsicum", "Garlic", "Black pepper"],
    instructions: [
      "Cook the noodles according to the packet instructions.",
      "Sauté garlic and vegetables until slightly tender.",
      "Add coconut milk and noodles, then simmer briefly and season with pepper."
    ]
  },
    {
    id: 181,
    name: "Vegetable Ragi Porridge",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥣",
    description: "A warm savoury porridge made with ragi flour and vegetables.",
    ingredients: ["Ragi flour", "Carrot", "Green peas", "Onion", "Cumin seeds", "Curd", "Coriander leaves"],
    instructions: [
      "Mix ragi flour with water to make a smooth mixture.",
      "Cook the vegetables with cumin and add the ragi mixture gradually.",
      "Stir until thick and cooked, then serve with curd and coriander."
    ]
  },
  {
    id: 182,
    name: "Paneer Vegetable Couscous",
    category: "Lunch",
    time: "20 min",
    emoji: "🥗",
    description: "Fluffy couscous served with sautéed vegetables and paneer.",
    ingredients: ["Couscous", "Paneer", "Carrot", "Capsicum", "Green peas", "Lemon juice", "Black pepper"],
    instructions: [
      "Prepare couscous according to the packet instructions.",
      "Sauté paneer and vegetables with black pepper.",
      "Combine with couscous and finish with lemon juice."
    ]
  },
  {
    id: 183,
    name: "Baked Spinach Cheese Pockets",
    category: "Snack",
    time: "30 min",
    emoji: "🥐",
    description: "Golden baked pastry pockets filled with spinach and cheese.",
    ingredients: ["Whole wheat pastry dough", "Spinach", "Grated cheese", "Onion", "Black pepper", "Mixed herbs"],
    instructions: [
      "Cook spinach and onion until softened, then mix with cheese and herbs.",
      "Place the filling inside small portions of pastry dough and seal the edges.",
      "Bake until the pockets are golden and cooked through."
    ]
  },
  {
    id: 184,
    name: "Banana Coconut Breakfast Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥥",
    description: "A creamy breakfast bowl with banana, coconut and crunchy oats.",
    ingredients: ["Plain yogurt", "Banana", "Rolled oats", "Desiccated coconut", "Chia seeds", "Almonds"],
    instructions: [
      "Add yogurt to a serving bowl.",
      "Slice the banana and arrange it over the yogurt.",
      "Top with oats, coconut, chia seeds and chopped almonds."
    ]
  },
  {
    id: 185,
    name: "Rajma Vegetable Soup",
    category: "Dinner",
    time: "30 min",
    emoji: "🍲",
    description: "A hearty soup made with kidney beans, tomatoes and vegetables.",
    ingredients: ["Boiled kidney beans", "Tomato", "Carrot", "Celery", "Onion", "Garlic", "Black pepper"],
    instructions: [
      "Sauté onion and garlic, then add chopped tomato and vegetables.",
      "Add kidney beans and vegetable stock, then simmer until tender.",
      "Mash a few beans to thicken the soup and season with pepper."
    ]
  },
  {
    id: 186,
    name: "Masala Vegetable Toast",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍞",
    description: "Crispy toast topped with a spiced mixture of vegetables.",
    ingredients: ["Whole wheat bread", "Boiled potato", "Onion", "Tomato", "Capsicum", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Mash the potato and mix with chopped vegetables and chaat masala.",
      "Spread the mixture evenly over the bread slices.",
      "Toast on a pan until crisp and lightly golden."
    ]
  },
  {
    id: 187,
    name: "Mushroom Peas Masala",
    category: "Dinner",
    time: "30 min",
    emoji: "🍄",
    description: "A rich tomato-based curry with mushrooms and green peas.",
    ingredients: ["Mushrooms", "Green peas", "Tomato", "Onion", "Ginger-garlic paste", "Coriander powder", "Garam masala"],
    instructions: [
      "Sauté onion and ginger-garlic paste until fragrant.",
      "Add tomato and spices, then cook until the mixture thickens.",
      "Add mushrooms and peas and simmer until tender."
    ]
  },
  {
    id: 188,
    name: "Berry Chia Yogurt Parfait",
    category: "Breakfast",
    time: "10 min",
    emoji: "🫐",
    description: "A layered yogurt parfait with berries, chia seeds and oats.",
    ingredients: ["Plain yogurt", "Strawberries", "Blueberries", "Chia seeds", "Rolled oats", "Honey"],
    instructions: [
      "Mix chia seeds into the yogurt.",
      "Layer the yogurt mixture with berries and rolled oats in a glass.",
      "Finish with a little honey and serve chilled."
    ]
  },
  {
    id: 189,
    name: "Vegetable Moong Dal Dosa",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥞",
    description: "A savoury dosa made with moong dal and finely chopped vegetables.",
    ingredients: ["Soaked moong dal", "Carrot", "Onion", "Capsicum", "Green chilli", "Cumin seeds", "Coriander leaves"],
    instructions: [
      "Blend soaked moong dal with water to make a smooth batter.",
      "Mix in chopped vegetables, cumin and coriander.",
      "Spread the batter on a heated pan and cook on both sides."
    ]
  },
  {
    id: 190,
    name: "Sweet Potato Coconut Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍠",
    description: "Tender sweet potato pieces simmered in a mild coconut gravy.",
    ingredients: ["Sweet potato", "Coconut milk", "Tomato", "Onion", "Ginger", "Turmeric", "Cumin seeds"],
    instructions: [
      "Sauté onion and ginger with cumin and turmeric.",
      "Add tomato and cubed sweet potato with a little water.",
      "Cook until tender, then stir in coconut milk and simmer gently."
    ]
  },
  {
    id: 191,
    name: "Hummus Vegetable Pita",
    category: "Lunch",
    time: "15 min",
    emoji: "🥙",
    description: "A fresh pita pocket filled with hummus and crunchy vegetables.",
    ingredients: ["Whole wheat pita", "Hummus", "Cucumber", "Tomato", "Carrot", "Lettuce", "Lemon juice"],
    instructions: [
      "Cut the pita bread open to create a pocket.",
      "Spread hummus inside and add sliced vegetables.",
      "Finish with lemon juice and serve."
    ]
  },
  {
    id: 192,
    name: "Roasted Masala Cauliflower Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🥦",
    description: "Roasted cauliflower served with rice and a refreshing yogurt dressing.",
    ingredients: ["Cauliflower", "Cooked rice", "Curd", "Cumin powder", "Paprika", "Lemon juice", "Coriander leaves"],
    instructions: [
      "Coat cauliflower florets with cumin, paprika and a little oil.",
      "Roast until tender and lightly browned.",
      "Serve over rice with lemon yogurt dressing and coriander."
    ]
  },
    {
    id: 193,
    name: "Vegetable Paneer Fried Rice",
    category: "Lunch",
    time: "20 min",
    emoji: "🍚",
    description: "A colourful fried rice with paneer cubes and crunchy vegetables.",
    ingredients: ["Cooked rice", "Paneer", "Carrot", "Capsicum", "Spring onion", "Soy sauce", "Black pepper"],
    instructions: [
      "Lightly sauté paneer cubes until golden.",
      "Add chopped vegetables and cook until slightly tender.",
      "Add cooked rice, soy sauce and pepper, then toss everything together."
    ]
  },
  {
    id: 194,
    name: "Chocolate Peanut Butter Oat Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🍫",
    description: "No-bake snack bites made with oats, peanut butter and cocoa.",
    ingredients: ["Rolled oats", "Peanut butter", "Cocoa powder", "Dates", "Milk", "Chopped almonds"],
    instructions: [
      "Blend dates with peanut butter until combined.",
      "Mix in oats, cocoa powder and a little milk.",
      "Shape into small bites, add almonds and refrigerate until firm."
    ]
  },
  {
    id: 195,
    name: "Vegetable Coconut Appam",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥞",
    description: "Soft-centred appams with a mild coconut flavour and vegetable filling.",
    ingredients: ["Appam batter", "Grated coconut", "Carrot", "Onion", "Green peas", "Curry leaves", "Cumin seeds"],
    instructions: [
      "Prepare a simple vegetable mixture by sautéing the vegetables with cumin and curry leaves.",
      "Heat an appam pan and pour in the batter.",
      "Add a little vegetable mixture and cook until the centre is soft and the edges are cooked."
    ]
  },
  {
    id: 196,
    name: "Lemon Coriander Vegetable Soup",
    category: "Dinner",
    time: "20 min",
    emoji: "🍋",
    description: "A light vegetable soup flavoured with fresh coriander and lemon.",
    ingredients: ["Carrot", "Cabbage", "Capsicum", "Sweet corn", "Coriander leaves", "Lemon juice", "Black pepper"],
    instructions: [
      "Simmer the chopped vegetables in vegetable stock until tender.",
      "Season with black pepper and add chopped coriander.",
      "Turn off the heat and stir in fresh lemon juice."
    ]
  },
  {
    id: 197,
    name: "Methi Paneer Stuffed Sandwich",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥪",
    description: "A toasted sandwich filled with paneer, fenugreek leaves and mild spices.",
    ingredients: ["Whole wheat bread", "Paneer", "Fenugreek leaves", "Onion", "Cumin powder", "Black pepper", "Curd"],
    instructions: [
      "Cook chopped fenugreek leaves and onion until softened.",
      "Mix with crumbled paneer, cumin and pepper.",
      "Spread the filling between bread slices and toast until golden."
    ]
  },
  {
    id: 198,
    name: "Quinoa Chickpea Stuffed Capsicum",
    category: "Dinner",
    time: "35 min",
    emoji: "🫑",
    description: "Bell peppers filled with quinoa, chickpeas and herbs.",
    ingredients: ["Capsicum", "Cooked quinoa", "Boiled chickpeas", "Tomato", "Onion", "Cumin powder", "Grated cheese"],
    instructions: [
      "Mix quinoa and chickpeas with chopped tomato, onion and cumin.",
      "Fill halved capsicums with the mixture.",
      "Top with cheese and bake until the peppers are tender."
    ]
  },
  {
    id: 199,
    name: "Papaya Banana Smoothie Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍌",
    description: "A thick fruit smoothie bowl topped with oats and crunchy seeds.",
    ingredients: ["Papaya", "Banana", "Plain yogurt", "Rolled oats", "Chia seeds", "Pumpkin seeds"],
    instructions: [
      "Blend papaya, banana and yogurt until smooth and thick.",
      "Pour the mixture into a serving bowl.",
      "Top with oats, chia seeds and pumpkin seeds."
    ]
  },
  {
    id: 200,
    name: "Vegetable Soya Chunk Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍲",
    description: "A hearty curry with soya chunks, peas and tomato gravy.",
    ingredients: ["Soya chunks", "Green peas", "Tomato", "Onion", "Ginger-garlic paste", "Turmeric", "Coriander powder"],
    instructions: [
      "Soak soya chunks in hot water, then drain and squeeze gently.",
      "Prepare a gravy using onion, tomato, ginger-garlic paste and spices.",
      "Add soya chunks and peas, then simmer until the curry thickens."
    ]
  },
  {
    id: 201,
    name: "Crispy Baked Potato Wedges",
    category: "Snack",
    time: "30 min",
    emoji: "🥔",
    description: "Oven-baked potato wedges seasoned with herbs and mild spices.",
    ingredients: ["Potatoes", "Olive oil", "Paprika", "Garlic powder", "Black pepper", "Mixed herbs"],
    instructions: [
      "Cut potatoes into wedges and pat them dry.",
      "Toss with olive oil, paprika, garlic powder and herbs.",
      "Bake until golden and tender, turning halfway through."
    ]
  },
  {
    id: 202,
    name: "Vegetable Peanut Rice Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥜",
    description: "A satisfying rice bowl with sautéed vegetables and roasted peanuts.",
    ingredients: ["Cooked rice", "Carrot", "Capsicum", "Green beans", "Roasted peanuts", "Soy sauce", "Lemon juice"],
    instructions: [
      "Sauté the chopped vegetables until tender-crisp.",
      "Add cooked rice and soy sauce, then mix well.",
      "Top with roasted peanuts and a squeeze of lemon juice."
    ]
  },
  {
    id: 203,
    name: "Carrot Beetroot Yogurt Bowl",
    category: "Snack",
    time: "10 min",
    emoji: "🥕",
    description: "A colourful yogurt bowl with grated carrot and beetroot.",
    ingredients: ["Plain curd", "Carrot", "Beetroot", "Roasted cumin powder", "Black salt", "Coriander leaves"],
    instructions: [
      "Whisk the curd until smooth.",
      "Add grated carrot and beetroot.",
      "Season with cumin and black salt, then garnish with coriander."
    ]
  },
  {
    id: 204,
    name: "Spinach Corn Quesadilla",
    category: "Lunch",
    time: "20 min",
    emoji: "🫓",
    description: "A toasted tortilla filled with spinach, sweet corn and melted cheese.",
    ingredients: ["Whole wheat tortilla", "Spinach", "Sweet corn", "Grated cheese", "Garlic", "Black pepper"],
    instructions: [
      "Cook garlic and spinach until softened, then mix in sweet corn.",
      "Spread the filling and grated cheese over half of each tortilla.",
      "Fold and toast until crisp and the cheese melts."
    ]
  },
    {
    id: 205,
    name: "Vegetable Ragi Upma",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥣",
    description: "A savoury upma made with ragi semolina and colourful vegetables.",
    ingredients: ["Ragi semolina", "Carrot", "Green peas", "Onion", "Mustard seeds", "Curry leaves", "Coriander leaves"],
    instructions: [
      "Dry-roast the ragi semolina briefly.",
      "Sauté mustard seeds, curry leaves, onion and vegetables.",
      "Add water and ragi semolina gradually, stirring until cooked."
    ]
  },
  {
    id: 206,
    name: "Creamy Mushroom Rice Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🍄",
    description: "A comforting rice bowl topped with creamy garlic mushrooms.",
    ingredients: ["Cooked rice", "Mushrooms", "Milk", "Garlic", "Onion", "Black pepper", "Grated cheese"],
    instructions: [
      "Sauté garlic, onion and sliced mushrooms until tender.",
      "Add milk and cheese, then stir gently until creamy.",
      "Serve the mushroom mixture over warm rice."
    ]
  },
  {
    id: 207,
    name: "Baked Vegetable Cheese Tots",
    category: "Snack",
    time: "30 min",
    emoji: "🧀",
    description: "Small baked bites made with potato, vegetables and cheese.",
    ingredients: ["Boiled potato", "Carrot", "Green peas", "Grated cheese", "Breadcrumbs", "Black pepper", "Mixed herbs"],
    instructions: [
      "Mash the potato and mix with chopped vegetables and cheese.",
      "Shape into small tots and coat lightly with breadcrumbs.",
      "Bake until golden, turning once during cooking."
    ]
  },
  {
    id: 208,
    name: "Peach Almond Yogurt Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍑",
    description: "A refreshing yogurt bowl with peaches, almonds and crunchy oats.",
    ingredients: ["Plain yogurt", "Peach", "Rolled oats", "Almonds", "Chia seeds", "Honey"],
    instructions: [
      "Add yogurt to a serving bowl.",
      "Slice the peach and arrange it over the yogurt.",
      "Top with oats, almonds, chia seeds and a little honey."
    ]
  },
  {
    id: 209,
    name: "Vegetable Tofu Fried Rice",
    category: "Dinner",
    time: "20 min",
    emoji: "🍚",
    description: "A quick fried rice with tofu cubes and fresh vegetables.",
    ingredients: ["Cooked rice", "Firm tofu", "Carrot", "Capsicum", "Spring onion", "Soy sauce", "Black pepper"],
    instructions: [
      "Cut tofu into cubes and lightly brown in a pan.",
      "Add chopped vegetables and stir-fry until slightly tender.",
      "Mix in cooked rice, soy sauce and pepper, then toss well."
    ]
  },
  {
    id: 210,
    name: "Moong Dal Vegetable Pancakes",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥞",
    description: "Protein-rich savoury pancakes made with moong dal and vegetables.",
    ingredients: ["Soaked moong dal", "Carrot", "Onion", "Capsicum", "Cumin seeds", "Ginger", "Coriander leaves"],
    instructions: [
      "Blend soaked moong dal with ginger and water into a smooth batter.",
      "Mix in chopped vegetables, cumin and coriander.",
      "Cook small pancakes on a lightly greased pan until done on both sides."
    ]
  },
  {
    id: 211,
    name: "Tomato Paneer Curry Bowl",
    category: "Dinner",
    time: "30 min",
    emoji: "🍅",
    description: "Soft paneer cubes served in a mildly spiced tomato gravy.",
    ingredients: ["Paneer", "Tomatoes", "Onion", "Ginger-garlic paste", "Cumin seeds", "Coriander powder", "Fresh cream"],
    instructions: [
      "Sauté onion and ginger-garlic paste until fragrant.",
      "Add tomatoes and spices, then cook until the gravy thickens.",
      "Add paneer and a little cream, then simmer gently."
    ]
  },
  {
    id: 212,
    name: "Watermelon Mint Fruit Bowl",
    category: "Snack",
    time: "10 min",
    emoji: "🍉",
    description: "A refreshing fruit bowl with watermelon, lime and fresh mint.",
    ingredients: ["Watermelon", "Cucumber", "Lime juice", "Mint leaves", "Chia seeds"],
    instructions: [
      "Cut watermelon and cucumber into bite-sized pieces.",
      "Place them in a serving bowl.",
      "Add lime juice, chopped mint and chia seeds."
    ]
  },
  {
    id: 213,
    name: "Vegetable Barley Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A wholesome salad with cooked barley and crunchy vegetables.",
    ingredients: ["Cooked barley", "Cucumber", "Tomato", "Capsicum", "Carrot", "Lemon juice", "Parsley"],
    instructions: [
      "Cook barley until tender and allow it to cool.",
      "Chop the vegetables into small pieces.",
      "Combine everything with lemon juice and chopped parsley."
    ]
  },
  {
    id: 214,
    name: "Coconut Banana Oat Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft banana pancakes with oats and a mild coconut flavour.",
    ingredients: ["Banana", "Rolled oats", "Milk", "Desiccated coconut", "Baking powder", "Cardamom powder"],
    instructions: [
      "Mash the banana and mix with oats, milk and baking powder.",
      "Stir in coconut and cardamom powder.",
      "Cook small pancakes on a lightly greased pan until golden."
    ]
  },
  {
    id: 215,
    name: "Vegetable Lentil Stuffed Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A whole wheat wrap filled with seasoned lentils and sautéed vegetables.",
    ingredients: ["Whole wheat tortilla", "Cooked lentils", "Carrot", "Capsicum", "Onion", "Cumin powder", "Curd"],
    instructions: [
      "Mash the cooked lentils lightly and season with cumin.",
      "Sauté the chopped vegetables until tender.",
      "Spread lentils over the tortilla, add vegetables and curd, then roll."
    ]
  },
  {
    id: 216,
    name: "Pumpkin Spinach Dal",
    category: "Dinner",
    time: "30 min",
    emoji: "🎃",
    description: "A comforting lentil curry with pumpkin and fresh spinach.",
    ingredients: ["Moong dal", "Pumpkin", "Spinach", "Tomato", "Turmeric", "Cumin seeds", "Garlic"],
    instructions: [
      "Cook moong dal with pumpkin, tomato and turmeric until soft.",
      "Add chopped spinach and simmer until wilted.",
      "Prepare a garlic and cumin tempering and mix it into the dal."
    ]
  },
    {
    id: 217,
    name: "Vegetable Cheese Dosa",
    category: "Breakfast",
    time: "20 min",
    emoji: "🫓",
    description: "A crispy dosa filled with sautéed vegetables and melted cheese.",
    ingredients: ["Dosa batter", "Carrot", "Capsicum", "Onion", "Grated cheese", "Black pepper", "Coriander leaves"],
    instructions: [
      "Sauté the chopped vegetables with black pepper.",
      "Spread dosa batter on a heated pan and cook until the base is crisp.",
      "Add the vegetable filling and cheese, fold and serve warm."
    ]
  },
  {
    id: 218,
    name: "Chickpea Spinach Rice Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "A filling rice bowl with chickpeas, spinach and mild spices.",
    ingredients: ["Cooked rice", "Boiled chickpeas", "Spinach", "Tomato", "Onion", "Cumin powder", "Lemon juice"],
    instructions: [
      "Sauté onion and tomato with cumin powder.",
      "Add chickpeas and spinach, then cook until the spinach wilts.",
      "Serve the mixture over cooked rice with lemon juice."
    ]
  },
  {
    id: 219,
    name: "Baked Beetroot Cheese Patties",
    category: "Snack",
    time: "30 min",
    emoji: "🍔",
    description: "Colourful baked patties made with beetroot, potato and cheese.",
    ingredients: ["Beetroot", "Boiled potato", "Grated cheese", "Breadcrumbs", "Cumin powder", "Coriander leaves"],
    instructions: [
      "Grate the beetroot and mix with mashed potato, cheese and seasonings.",
      "Shape into small patties and coat lightly with breadcrumbs.",
      "Bake until firm and lightly golden."
    ]
  },
  {
    id: 220,
    name: "Blueberry Banana Smoothie Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍌",
    description: "A thick fruit smoothie bowl topped with seeds and crunchy nuts.",
    ingredients: ["Blueberries", "Banana", "Plain yogurt", "Rolled oats", "Chia seeds", "Almonds"],
    instructions: [
      "Blend blueberries, banana and yogurt until smooth.",
      "Pour into a serving bowl.",
      "Top with oats, chia seeds and chopped almonds."
    ]
  },
  {
    id: 221,
    name: "Vegetable Soya Pulao",
    category: "Lunch",
    time: "30 min",
    emoji: "🍚",
    description: "Fragrant rice cooked with soya chunks, peas and vegetables.",
    ingredients: ["Basmati rice", "Soya chunks", "Carrot", "Green peas", "Onion", "Garam masala", "Cumin seeds"],
    instructions: [
      "Soak soya chunks in hot water, then drain and squeeze gently.",
      "Sauté onion, cumin, vegetables and soya chunks with garam masala.",
      "Add rice and water, then cook until the rice is tender."
    ]
  },
  {
    id: 222,
    name: "Creamy Sweet Corn Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "A creamy pasta dish with sweet corn and a mild garlic sauce.",
    ingredients: ["Pasta", "Sweet corn", "Milk", "Garlic", "Onion", "Black pepper", "Grated cheese"],
    instructions: [
      "Boil pasta according to the packet instructions.",
      "Sauté garlic and onion, then add sweet corn and milk.",
      "Stir in cheese and cooked pasta until evenly coated."
    ]
  },
  {
    id: 223,
    name: "Crispy Vegetable Rice Paper Rolls",
    category: "Snack",
    time: "25 min",
    emoji: "🥬",
    description: "Fresh vegetable-filled rolls with a light and crunchy texture.",
    ingredients: ["Rice paper wrappers", "Carrot", "Cucumber", "Cabbage", "Lettuce", "Mint leaves", "Peanut dip"],
    instructions: [
      "Slice the vegetables into thin strips.",
      "Soften each rice paper wrapper in water and add the vegetable filling.",
      "Roll tightly and serve with peanut dip."
    ]
  },
  {
    id: 224,
    name: "Apple Cinnamon Chia Pudding",
    category: "Breakfast",
    time: "10 min + chilling",
    emoji: "🍎",
    description: "A chilled chia pudding topped with warm cinnamon-flavoured apples.",
    ingredients: ["Chia seeds", "Milk", "Apple", "Cinnamon powder", "Chopped walnuts", "Honey"],
    instructions: [
      "Mix chia seeds with milk and refrigerate until thick.",
      "Cook chopped apple briefly with cinnamon.",
      "Top the pudding with the apple mixture, walnuts and honey."
    ]
  },
  {
    id: 225,
    name: "Vegetable Rajma Cutlets",
    category: "Snack",
    time: "25 min",
    emoji: "🥔",
    description: "Crispy patties made with kidney beans, potato and vegetables.",
    ingredients: ["Boiled kidney beans", "Boiled potato", "Carrot", "Onion", "Breadcrumbs", "Garam masala", "Coriander leaves"],
    instructions: [
      "Mash the kidney beans and potato together.",
      "Mix in grated carrot, onion and seasonings, then shape into patties.",
      "Coat with breadcrumbs and bake or shallow-fry until golden."
    ]
  },
  {
    id: 226,
    name: "Coconut Vegetable Stew",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "A mild vegetable stew simmered in creamy coconut milk.",
    ingredients: ["Carrot", "Potato", "Green beans", "Green peas", "Coconut milk", "Ginger", "Curry leaves"],
    instructions: [
      "Cook the chopped vegetables with ginger and a little water.",
      "Add coconut milk and curry leaves.",
      "Simmer gently until the vegetables are tender."
    ]
  },
  {
    id: 227,
    name: "Mango Peanut Yogurt Parfait",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥭",
    description: "A layered yogurt bowl with mango, oats and crunchy peanuts.",
    ingredients: ["Plain yogurt", "Mango", "Rolled oats", "Roasted peanuts", "Chia seeds", "Honey"],
    instructions: [
      "Add a layer of yogurt to a serving glass.",
      "Layer with chopped mango and rolled oats.",
      "Finish with peanuts, chia seeds and a little honey."
    ]
  },
  {
    id: 228,
    name: "Vegetable Tofu Noodle Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🍜",
    description: "A comforting noodle soup with tofu and fresh vegetables.",
    ingredients: ["Noodles", "Firm tofu", "Carrot", "Cabbage", "Spring onion", "Garlic", "Soy sauce"],
    instructions: [
      "Bring vegetable stock to a gentle boil with garlic and soy sauce.",
      "Add noodles, tofu and chopped vegetables.",
      "Cook until the noodles are tender and garnish with spring onion."
    ]
  },
    {
    id: 229,
    name: "Masala Paneer Oats",
    category: "Breakfast",
    time: "15 min",
    emoji: "🥣",
    description: "A savoury oats bowl with paneer, vegetables and Indian spices.",
    ingredients: ["Rolled oats", "Paneer", "Carrot", "Green peas", "Onion", "Turmeric", "Cumin seeds"],
    instructions: [
      "Sauté cumin seeds, onion and chopped vegetables.",
      "Add oats, turmeric and water, then cook until soft.",
      "Stir in crumbled paneer and serve warm."
    ]
  },
  {
    id: 230,
    name: "Lemon Chickpea Couscous",
    category: "Lunch",
    time: "20 min",
    emoji: "🍋",
    description: "Fluffy couscous tossed with chickpeas, vegetables and lemon dressing.",
    ingredients: ["Couscous", "Boiled chickpeas", "Cucumber", "Tomato", "Capsicum", "Lemon juice", "Olive oil"],
    instructions: [
      "Prepare couscous according to the packet instructions.",
      "Mix in chickpeas and finely chopped vegetables.",
      "Add lemon juice and olive oil, then toss well."
    ]
  },
  {
    id: 231,
    name: "Baked Spinach Potato Bites",
    category: "Snack",
    time: "30 min",
    emoji: "🥔",
    description: "Small baked bites combining mashed potato and seasoned spinach.",
    ingredients: ["Boiled potato", "Spinach", "Breadcrumbs", "Garlic powder", "Black pepper", "Grated cheese"],
    instructions: [
      "Mash the boiled potatoes and mix with cooked chopped spinach.",
      "Add breadcrumbs, cheese and seasonings, then shape into small bites.",
      "Bake until lightly golden and serve warm."
    ]
  },
  {
    id: 232,
    name: "Strawberry Oat Smoothie",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍓",
    description: "A refreshing smoothie blended with strawberries, oats and yogurt.",
    ingredients: ["Strawberries", "Rolled oats", "Plain yogurt", "Milk", "Banana", "Honey"],
    instructions: [
      "Add strawberries, oats, yogurt, milk and banana to a blender.",
      "Blend until smooth and creamy.",
      "Add honey if desired and serve chilled."
    ]
  },
  {
    id: 233,
    name: "Paneer Vegetable Quinoa",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A wholesome quinoa bowl with sautéed paneer and colourful vegetables.",
    ingredients: ["Quinoa", "Paneer", "Broccoli", "Carrot", "Capsicum", "Black pepper", "Lemon juice"],
    instructions: [
      "Rinse quinoa and cook until fluffy.",
      "Sauté paneer and vegetables with black pepper.",
      "Combine with quinoa and finish with lemon juice."
    ]
  },
  {
    id: 234,
    name: "Creamy Carrot Ginger Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🥕",
    description: "A smooth, gently spiced soup made with carrots and fresh ginger.",
    ingredients: ["Carrot", "Onion", "Fresh ginger", "Vegetable stock", "Milk", "Black pepper", "Olive oil"],
    instructions: [
      "Sauté onion and ginger in a little olive oil.",
      "Add chopped carrots and vegetable stock, then simmer until tender.",
      "Blend until smooth, stir in milk and season with black pepper."
    ]
  },
  {
    id: 235,
    name: "Roasted Chickpea Makhana Mix",
    category: "Snack",
    time: "15 min",
    emoji: "🥜",
    description: "A crunchy snack mix combining roasted chickpeas and makhana.",
    ingredients: ["Boiled chickpeas", "Makhana", "Peanuts", "Chaat masala", "Turmeric", "Olive oil"],
    instructions: [
      "Pat the chickpeas dry and toss with a little oil and turmeric.",
      "Roast chickpeas and makhana until crisp.",
      "Mix with peanuts and chaat masala after cooling slightly."
    ]
  },
  {
    id: 236,
    name: "Methi Mushroom Paratha",
    category: "Breakfast",
    time: "25 min",
    emoji: "🫓",
    description: "Whole-wheat flatbread filled with mushrooms and fresh fenugreek leaves.",
    ingredients: ["Whole-wheat flour", "Mushrooms", "Fresh methi leaves", "Onion", "Cumin powder", "Ginger", "Oil"],
    instructions: [
      "Cook chopped mushrooms, methi and onion with ginger and cumin.",
      "Prepare a soft dough with whole-wheat flour and water.",
      "Fill the dough with the mixture, roll into parathas and cook on a pan."
    ]
  },
  {
    id: 237,
    name: "Tomato Basil Chickpea Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta tossed in a tomato basil sauce with protein-rich chickpeas.",
    ingredients: ["Pasta", "Boiled chickpeas", "Tomatoes", "Garlic", "Fresh basil", "Olive oil", "Black pepper"],
    instructions: [
      "Boil pasta until tender and reserve a little cooking water.",
      "Sauté garlic, add chopped tomatoes and cook into a sauce.",
      "Stir in chickpeas, basil and pasta, then season with black pepper."
    ]
  },
  {
    id: 238,
    name: "Cucumber Mint Chickpea Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🥒",
    description: "A refreshing salad with chickpeas, cucumber and a minty lemon dressing.",
    ingredients: ["Boiled chickpeas", "Cucumber", "Tomato", "Red onion", "Mint leaves", "Lemon juice", "Black salt"],
    instructions: [
      "Add chickpeas, diced cucumber, tomato and onion to a bowl.",
      "Mix lemon juice, chopped mint and black salt.",
      "Pour the dressing over the salad and toss gently."
    ]
  },
  {
    id: 239,
    name: "Baked Pumpkin Cheese Bites",
    category: "Snack",
    time: "30 min",
    emoji: "🎃",
    description: "Soft pumpkin bites with cheese and mild herbs, baked until golden.",
    ingredients: ["Cooked pumpkin", "Breadcrumbs", "Grated cheese", "Oregano", "Black pepper", "Cornflour"],
    instructions: [
      "Mash the cooked pumpkin and mix with cheese and seasonings.",
      "Add breadcrumbs and cornflour until the mixture can be shaped.",
      "Form small bites and bake until lightly golden."
    ]
  },
  {
    id: 240,
    name: "Coconut Mango Rice Pudding",
    category: "Snack",
    time: "25 min",
    emoji: "🥭",
    description: "A creamy rice pudding made with coconut milk and fresh mango.",
    ingredients: ["Cooked rice", "Coconut milk", "Mango", "Cardamom powder", "Chopped almonds", "Jaggery"],
    instructions: [
      "Simmer cooked rice with coconut milk and jaggery.",
      "Add cardamom powder and stir until creamy.",
      "Cool slightly and serve topped with mango and almonds."
    ]
  },
    {
    id: 241,
    name: "Vegetable Poha Cutlets",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥔",
    description: "Soft poha and vegetable patties seasoned with herbs and spices.",
    ingredients: ["Poha", "Boiled potato", "Carrot", "Green peas", "Green chilli", "Cumin powder", "Coriander leaves"],
    instructions: [
      "Rinse poha briefly and let it soften.",
      "Mix with mashed potato, vegetables and seasonings.",
      "Shape into patties and cook on a lightly greased pan until golden."
    ]
  },
  {
    id: 242,
    name: "Black Bean Sweet Potato Bowl",
    category: "Lunch",
    time: "30 min",
    emoji: "🍠",
    description: "A colourful bowl with roasted sweet potato, black beans and fresh vegetables.",
    ingredients: ["Sweet potato", "Boiled black beans", "Cooked rice", "Capsicum", "Corn", "Lime juice", "Cumin powder"],
    instructions: [
      "Dice and roast the sweet potato until tender.",
      "Warm the black beans with cumin powder.",
      "Arrange rice, beans, sweet potato, capsicum and corn in a bowl, then add lime juice."
    ]
  },
  {
    id: 243,
    name: "Crispy Broccoli Cheese Nuggets",
    category: "Snack",
    time: "25 min",
    emoji: "🥦",
    description: "Bite-sized broccoli and cheese nuggets with a crisp breadcrumb coating.",
    ingredients: ["Broccoli", "Grated cheese", "Breadcrumbs", "Boiled potato", "Garlic powder", "Black pepper"],
    instructions: [
      "Finely chop steamed broccoli.",
      "Mix with mashed potato, cheese, breadcrumbs and seasonings.",
      "Shape into nuggets and bake until golden."
    ]
  },
  {
    id: 244,
    name: "Pear Walnut Overnight Oats",
    category: "Breakfast",
    time: "10 min + chilling",
    emoji: "🍐",
    description: "Creamy overnight oats topped with juicy pear and crunchy walnuts.",
    ingredients: ["Rolled oats", "Milk", "Plain yogurt", "Pear", "Walnuts", "Cinnamon powder", "Chia seeds"],
    instructions: [
      "Combine oats, milk, yogurt and chia seeds in a container.",
      "Refrigerate overnight or until thickened.",
      "Top with diced pear, walnuts and cinnamon before serving."
    ]
  },
  {
    id: 245,
    name: "Paneer Peas Stuffed Pita",
    category: "Lunch",
    time: "20 min",
    emoji: "🥙",
    description: "Pita pockets filled with spiced paneer, green peas and crunchy vegetables.",
    ingredients: ["Whole-wheat pita", "Paneer", "Green peas", "Tomato", "Cucumber", "Cumin powder", "Plain yogurt"],
    instructions: [
      "Cook paneer and green peas with cumin powder.",
      "Warm the pita and carefully open the pocket.",
      "Fill with the paneer mixture, tomato, cucumber and yogurt."
    ]
  },
  {
    id: 246,
    name: "Creamy Spinach Corn Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🥣",
    description: "A comforting soup combining spinach, sweet corn and a creamy base.",
    ingredients: ["Spinach", "Sweet corn", "Onion", "Garlic", "Milk", "Vegetable stock", "Black pepper"],
    instructions: [
      "Sauté onion and garlic until soft.",
      "Add spinach, corn and vegetable stock, then simmer briefly.",
      "Stir in milk, season with black pepper and serve warm."
    ]
  },
  {
    id: 247,
    name: "Masala Sweet Corn Toast",
    category: "Snack",
    time: "15 min",
    emoji: "🍞",
    description: "Toasted bread topped with spiced sweet corn and fresh coriander.",
    ingredients: ["Whole-wheat bread", "Sweet corn", "Onion", "Capsicum", "Grated cheese", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Mix sweet corn with onion, capsicum and chaat masala.",
      "Spread the mixture over bread and add grated cheese.",
      "Toast until the bread is crisp and the cheese melts."
    ]
  },
  {
    id: 248,
    name: "Carrot Coconut Breakfast Porridge",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥕",
    description: "A gently sweet porridge with grated carrot, oats and coconut milk.",
    ingredients: ["Rolled oats", "Grated carrot", "Coconut milk", "Milk", "Cardamom powder", "Raisins", "Chopped almonds"],
    instructions: [
      "Combine oats, carrot and milk in a saucepan.",
      "Cook gently until the oats soften, then stir in coconut milk and cardamom.",
      "Serve with raisins and chopped almonds."
    ]
  },
  {
    id: 249,
    name: "Vegetable Lentil Pasta Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A chilled pasta salad with lentils, vegetables and a lemon dressing.",
    ingredients: ["Pasta", "Cooked lentils", "Cucumber", "Cherry tomatoes", "Capsicum", "Lemon juice", "Olive oil"],
    instructions: [
      "Cook pasta, drain and allow it to cool.",
      "Combine with cooked lentils and chopped vegetables.",
      "Add lemon juice and olive oil, then toss before serving."
    ]
  },
  {
    id: 250,
    name: "Baked Cauliflower Cheese Tacos",
    category: "Dinner",
    time: "30 min",
    emoji: "🌮",
    description: "Soft tacos filled with roasted cauliflower, cheese and fresh salsa.",
    ingredients: ["Cauliflower", "Small tortillas", "Grated cheese", "Tomato", "Onion", "Paprika", "Plain yogurt"],
    instructions: [
      "Cut cauliflower into small florets and season with paprika.",
      "Bake until tender and lightly browned.",
      "Fill warm tortillas with cauliflower, cheese, tomato, onion and yogurt."
    ]
  },
  {
    id: 251,
    name: "Date Cocoa Energy Squares",
    category: "Snack",
    time: "15 min",
    emoji: "🍫",
    description: "No-bake snack squares made with dates, oats, cocoa and nuts.",
    ingredients: ["Dates", "Rolled oats", "Cocoa powder", "Almonds", "Peanut butter", "Chia seeds"],
    instructions: [
      "Blend dates and almonds into a coarse mixture.",
      "Add oats, cocoa powder, peanut butter and chia seeds.",
      "Press into a lined container, chill until firm and cut into squares."
    ]
  },
  {
    id: 252,
    name: "Herbed Paneer Vegetable Skewers",
    category: "Dinner",
    time: "25 min",
    emoji: "🍢",
    description: "Grilled paneer and colourful vegetables seasoned with herbs and spices.",
    ingredients: ["Paneer", "Capsicum", "Red onion", "Cherry tomatoes", "Plain yogurt", "Oregano", "Black pepper"],
    instructions: [
      "Mix yogurt with oregano and black pepper.",
      "Coat paneer and vegetables with the marinade.",
      "Thread onto skewers and grill or bake until lightly browned."
    ]
  },
    {
    id: 253,
    name: "Vegetable Besan Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Savoury gram flour pancakes filled with finely chopped vegetables.",
    ingredients: ["Besan", "Onion", "Tomato", "Carrot", "Capsicum", "Turmeric", "Coriander leaves"],
    instructions: [
      "Mix besan with water, turmeric and chopped vegetables to make a smooth batter.",
      "Pour a ladleful onto a heated pan and spread gently.",
      "Cook both sides until golden and serve with yogurt or chutney."
    ]
  },
  {
    id: 254,
    name: "Lemon Herb Paneer Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🥗",
    description: "A fresh salad with lightly seasoned paneer and a zesty lemon dressing.",
    ingredients: ["Paneer", "Lettuce", "Cucumber", "Cherry tomatoes", "Sweet corn", "Lemon juice", "Mixed herbs"],
    instructions: [
      "Cut paneer into cubes and lightly sauté with mixed herbs.",
      "Combine lettuce, cucumber, tomatoes and sweet corn in a bowl.",
      "Add paneer and lemon juice, then toss gently."
    ]
  },
  {
    id: 255,
    name: "Baked Carrot Oat Fingers",
    category: "Snack",
    time: "25 min",
    emoji: "🥕",
    description: "Easy-to-make baked fingers with carrot, oats and mild seasoning.",
    ingredients: ["Grated carrot", "Rolled oats", "Boiled potato", "Breadcrumbs", "Cumin powder", "Coriander leaves"],
    instructions: [
      "Mix grated carrot with mashed potato and rolled oats.",
      "Add cumin powder and coriander, then shape into fingers.",
      "Coat lightly with breadcrumbs and bake until firm."
    ]
  },
  {
    id: 256,
    name: "Banana Almond Millet Porridge",
    category: "Breakfast",
    time: "20 min",
    emoji: "🍌",
    description: "A warm millet porridge topped with banana and chopped almonds.",
    ingredients: ["Millet flour", "Milk", "Banana", "Chopped almonds", "Cardamom powder", "Jaggery"],
    instructions: [
      "Mix millet flour with a little water to make a smooth paste.",
      "Add milk and cook gently while stirring until thick.",
      "Add cardamom and jaggery, then top with banana and almonds."
    ]
  },
  {
    id: 257,
    name: "Rajma Quinoa Stuffed Wrap",
    category: "Lunch",
    time: "25 min",
    emoji: "🌯",
    description: "A hearty wrap filled with kidney beans, quinoa and crunchy vegetables.",
    ingredients: ["Whole-wheat tortilla", "Boiled kidney beans", "Cooked quinoa", "Capsicum", "Tomato", "Cumin powder", "Lemon juice"],
    instructions: [
      "Warm kidney beans with cumin powder.",
      "Mix with cooked quinoa, chopped capsicum and tomato.",
      "Fill the tortilla, add lemon juice, roll tightly and serve."
    ]
  },
  {
    id: 258,
    name: "Creamy Peas Mushroom Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍄",
    description: "Mushrooms and green peas simmered in a mild, creamy tomato gravy.",
    ingredients: ["Mushrooms", "Green peas", "Tomatoes", "Onion", "Cashew paste", "Garam masala", "Ginger"],
    instructions: [
      "Sauté onion and ginger, then add blended tomatoes.",
      "Stir in cashew paste and garam masala.",
      "Add mushrooms and peas, then simmer until cooked."
    ]
  },
  {
    id: 259,
    name: "Spiced Pumpkin Hummus Toast",
    category: "Snack",
    time: "15 min",
    emoji: "🍞",
    description: "Toasted bread spread with smooth pumpkin hummus and mild spices.",
    ingredients: ["Whole-wheat bread", "Cooked pumpkin", "Boiled chickpeas", "Tahini", "Lemon juice", "Cumin powder", "Garlic"],
    instructions: [
      "Blend pumpkin, chickpeas, tahini, lemon juice, garlic and cumin.",
      "Toast the bread slices until crisp.",
      "Spread the hummus over the toast and serve."
    ]
  },
  {
    id: 260,
    name: "Pineapple Coconut Oat Bowl",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍍",
    description: "Creamy oats topped with pineapple and coconut for a tropical breakfast.",
    ingredients: ["Rolled oats", "Milk", "Pineapple", "Desiccated coconut", "Chia seeds", "Honey"],
    instructions: [
      "Cook oats with milk until creamy.",
      "Stir in chia seeds and a little desiccated coconut.",
      "Top with chopped pineapple and honey."
    ]
  },
  {
    id: 261,
    name: "Spinach Chickpea Stuffed Sweet Potato",
    category: "Lunch",
    time: "35 min",
    emoji: "🍠",
    description: "Baked sweet potato filled with a savoury spinach and chickpea mixture.",
    ingredients: ["Sweet potato", "Boiled chickpeas", "Spinach", "Tomato", "Garlic", "Cumin powder", "Lemon juice"],
    instructions: [
      "Bake the sweet potato until soft.",
      "Sauté garlic and tomato, then add chickpeas, spinach and cumin.",
      "Split the sweet potato and fill it with the chickpea mixture."
    ]
  },
  {
    id: 262,
    name: "Vegetable Tofu Curry Noodles",
    category: "Dinner",
    time: "25 min",
    emoji: "🍜",
    description: "Noodles tossed with tofu and vegetables in a mild coconut curry sauce.",
    ingredients: ["Noodles", "Firm tofu", "Carrot", "Broccoli", "Coconut milk", "Curry powder", "Garlic"],
    instructions: [
      "Cook noodles according to the packet instructions.",
      "Sauté garlic, tofu and vegetables in a pan.",
      "Add coconut milk and curry powder, then toss with the cooked noodles."
    ]
  },
  {
    id: 263,
    name: "Roasted Beetroot Walnut Salad",
    category: "Lunch",
    time: "30 min",
    emoji: "🥗",
    description: "A colourful salad combining roasted beetroot, walnuts and creamy yogurt dressing.",
    ingredients: ["Beetroot", "Walnuts", "Lettuce", "Cucumber", "Plain yogurt", "Lemon juice", "Black pepper"],
    instructions: [
      "Roast beetroot until tender, then allow it to cool.",
      "Arrange lettuce, cucumber and beetroot in a bowl.",
      "Add yogurt mixed with lemon juice and black pepper, then sprinkle with walnuts."
    ]
  },
  {
    id: 264,
    name: "Baked Apple Cinnamon Oat Cups",
    category: "Snack",
    time: "25 min",
    emoji: "🧁",
    description: "Small baked oat cups filled with apple and cinnamon flavours.",
    ingredients: ["Rolled oats", "Apple", "Mashed banana", "Milk", "Cinnamon powder", "Chopped walnuts"],
    instructions: [
      "Mix oats, mashed banana, milk and cinnamon in a bowl.",
      "Fold in finely chopped apple and walnuts.",
      "Spoon into muffin moulds and bake until set."
    ]
  },
    {
    id: 265,
    name: "Paneer Spinach Breakfast Quesadilla",
    category: "Breakfast",
    time: "20 min",
    emoji: "🌮",
    description: "A toasted tortilla filled with paneer, spinach and melted cheese.",
    ingredients: ["Whole-wheat tortilla", "Paneer", "Spinach", "Grated cheese", "Onion", "Black pepper", "Mixed herbs"],
    instructions: [
      "Sauté onion and spinach until softened.",
      "Add crumbled paneer, black pepper and mixed herbs.",
      "Spread the filling over a tortilla, add cheese, fold and toast until crisp."
    ]
  },
  {
    id: 266,
    name: "Cucumber Chickpea Rice Salad",
    category: "Lunch",
    time: "20 min",
    emoji: "🥒",
    description: "A refreshing rice salad with chickpeas, cucumber and a tangy dressing.",
    ingredients: ["Cooked rice", "Boiled chickpeas", "Cucumber", "Tomato", "Spring onion", "Lemon juice", "Mint leaves"],
    instructions: [
      "Allow the cooked rice to cool.",
      "Combine rice with chickpeas, cucumber, tomato and spring onion.",
      "Add lemon juice and chopped mint, then toss gently."
    ]
  },
  {
    id: 267,
    name: "Baked Methi Corn Muffins",
    category: "Snack",
    time: "30 min",
    emoji: "🧁",
    description: "Savoury mini muffins made with fenugreek leaves and sweet corn.",
    ingredients: ["Whole-wheat flour", "Sweet corn", "Fresh methi leaves", "Plain yogurt", "Milk", "Baking powder", "Black pepper"],
    instructions: [
      "Mix flour, baking powder and black pepper.",
      "Add yogurt, milk, corn and chopped methi leaves to form a thick batter.",
      "Pour into muffin moulds and bake until cooked through."
    ]
  },
  {
    id: 268,
    name: "Peach Banana Yogurt Smoothie",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍑",
    description: "A smooth fruit drink made with ripe peaches, banana and yogurt.",
    ingredients: ["Peach", "Banana", "Plain yogurt", "Milk", "Chia seeds", "Honey"],
    instructions: [
      "Remove the peach pit and chop the fruit.",
      "Blend peach, banana, yogurt and milk until smooth.",
      "Add chia seeds and honey if desired, then serve chilled."
    ]
  },
  {
    id: 269,
    name: "Vegetable Sambar Millet Bowl",
    category: "Lunch",
    time: "30 min",
    emoji: "🍲",
    description: "A wholesome millet bowl served with vegetable-rich lentil sambar.",
    ingredients: ["Cooked millet", "Toor dal", "Drumstick", "Carrot", "Tomato", "Sambar powder", "Tamarind water"],
    instructions: [
      "Pressure-cook toor dal until soft.",
      "Cook the vegetables with tamarind water and sambar powder.",
      "Add the dal, simmer until flavours combine and serve with cooked millet."
    ]
  },
  {
    id: 270,
    name: "Creamy Broccoli Paneer Bake",
    category: "Dinner",
    time: "30 min",
    emoji: "🥦",
    description: "A baked combination of broccoli and paneer in a mild creamy sauce.",
    ingredients: ["Broccoli", "Paneer", "Milk", "Grated cheese", "Cornflour", "Garlic", "Black pepper"],
    instructions: [
      "Steam broccoli until just tender and arrange it with paneer in a baking dish.",
      "Mix milk with cornflour, garlic and black pepper, then heat until slightly thickened.",
      "Pour the sauce over the vegetables, add cheese and bake until lightly golden."
    ]
  },
  {
    id: 271,
    name: "Masala Peanut Cucumber Cups",
    category: "Snack",
    time: "15 min",
    emoji: "🥒",
    description: "Cucumber cups filled with a crunchy peanut and vegetable mixture.",
    ingredients: ["Cucumber", "Roasted peanuts", "Tomato", "Onion", "Coriander leaves", "Lemon juice", "Chaat masala"],
    instructions: [
      "Cut cucumber into thick rounds and scoop out a small centre from each.",
      "Mix crushed peanuts with tomato, onion, coriander and chaat masala.",
      "Fill the cucumber cups and finish with lemon juice."
    ]
  },
  {
    id: 272,
    name: "Raisin Almond Semolina Porridge",
    category: "Breakfast",
    time: "15 min",
    emoji: "🥣",
    description: "A gently sweet semolina porridge with raisins and crunchy almonds.",
    ingredients: ["Semolina", "Milk", "Raisins", "Chopped almonds", "Cardamom powder", "Jaggery"],
    instructions: [
      "Dry-roast semolina lightly in a pan.",
      "Gradually add milk while stirring to prevent lumps.",
      "Cook until creamy, then add jaggery, cardamom, raisins and almonds."
    ]
  },
  {
    id: 273,
    name: "Tofu Vegetable Lettuce Wraps",
    category: "Lunch",
    time: "20 min",
    emoji: "🥬",
    description: "Fresh lettuce leaves filled with savoury tofu and finely chopped vegetables.",
    ingredients: ["Firm tofu", "Lettuce leaves", "Carrot", "Capsicum", "Spring onion", "Soy sauce", "Ginger"],
    instructions: [
      "Crumble tofu and sauté with ginger.",
      "Add carrot, capsicum and soy sauce, then cook briefly.",
      "Spoon the filling into clean lettuce leaves and garnish with spring onion."
    ]
  },
  {
    id: 274,
    name: "Roasted Tomato Lentil Pasta",
    category: "Dinner",
    time: "30 min",
    emoji: "🍝",
    description: "Pasta served with roasted tomato sauce and hearty cooked lentils.",
    ingredients: ["Pasta", "Tomatoes", "Cooked lentils", "Garlic", "Olive oil", "Oregano", "Black pepper"],
    instructions: [
      "Roast tomatoes and garlic until soft.",
      "Blend into a sauce and warm it with cooked lentils and oregano.",
      "Toss with boiled pasta and season with black pepper."
    ]
  },
  {
    id: 275,
    name: "Coconut Sesame Banana Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🍌",
    description: "Small banana bites coated with coconut and toasted sesame seeds.",
    ingredients: ["Banana", "Desiccated coconut", "Sesame seeds", "Peanut butter", "Chopped almonds"],
    instructions: [
      "Slice the banana into thick rounds.",
      "Spread a little peanut butter over each slice.",
      "Sprinkle with coconut, sesame seeds and chopped almonds."
    ]
  },
  {
    id: 276,
    name: "Mushroom Barley Vegetable Soup",
    category: "Dinner",
    time: "35 min",
    emoji: "🍄",
    description: "A comforting soup with barley, mushrooms and mixed vegetables.",
    ingredients: ["Pearl barley", "Mushrooms", "Carrot", "Celery", "Onion", "Vegetable stock", "Black pepper"],
    instructions: [
      "Rinse barley and cook until partly tender.",
      "Sauté onion, mushrooms, carrot and celery in a pot.",
      "Add barley and vegetable stock, then simmer until everything is tender."
    ]
  },
    {
    id: 277,
    name: "Vegetable Ragi Dosa Rolls",
    category: "Breakfast",
    time: "25 min",
    emoji: "🫓",
    description: "Nutritious ragi dosas rolled around a colourful vegetable filling.",
    ingredients: ["Ragi flour", "Rice flour", "Carrot", "Capsicum", "Onion", "Cumin seeds", "Coriander leaves"],
    instructions: [
      "Mix ragi flour and rice flour with water to make a smooth batter.",
      "Prepare a filling by sautéing carrot, capsicum and onion with cumin.",
      "Cook thin dosas, add the filling and roll them up."
    ]
  },
  {
    id: 278,
    name: "Avocado Chickpea Sandwich",
    category: "Lunch",
    time: "15 min",
    emoji: "🥑",
    description: "A creamy sandwich with mashed chickpeas, avocado and fresh vegetables.",
    ingredients: ["Whole-wheat bread", "Avocado", "Boiled chickpeas", "Cucumber", "Tomato", "Lemon juice", "Black pepper"],
    instructions: [
      "Mash avocado and chickpeas together with lemon juice.",
      "Season with black pepper.",
      "Spread over bread, add cucumber and tomato, then close the sandwich."
    ]
  },
  {
    id: 279,
    name: "Baked Zucchini Corn Fritters",
    category: "Snack",
    time: "25 min",
    emoji: "🥒",
    description: "Golden baked fritters made with grated zucchini and sweet corn.",
    ingredients: ["Zucchini", "Sweet corn", "Besan", "Grated cheese", "Garlic powder", "Black pepper", "Coriander leaves"],
    instructions: [
      "Grate zucchini and squeeze out excess moisture.",
      "Mix with corn, besan, cheese and seasonings.",
      "Shape into small fritters and bake until golden."
    ]
  },
  {
    id: 280,
    name: "Chocolate Strawberry Oat Pudding",
    category: "Breakfast",
    time: "10 min + chilling",
    emoji: "🍓",
    description: "A chilled chocolate oat pudding topped with fresh strawberries.",
    ingredients: ["Rolled oats", "Milk", "Cocoa powder", "Chia seeds", "Strawberries", "Plain yogurt", "Honey"],
    instructions: [
      "Mix oats, milk, cocoa powder and chia seeds.",
      "Refrigerate until the mixture thickens.",
      "Top with yogurt and sliced strawberries before serving."
    ]
  },
  {
    id: 281,
    name: "Vegetable Paneer Barley Bowl",
    category: "Lunch",
    time: "30 min",
    emoji: "🥗",
    description: "A satisfying bowl of chewy barley, paneer and sautéed vegetables.",
    ingredients: ["Pearl barley", "Paneer", "Broccoli", "Carrot", "Capsicum", "Lemon juice", "Mixed herbs"],
    instructions: [
      "Cook rinsed barley until tender and drain any extra water.",
      "Sauté paneer and vegetables with mixed herbs.",
      "Combine with barley and finish with lemon juice."
    ]
  },
  {
    id: 282,
    name: "Creamy Cauliflower Peas Soup",
    category: "Dinner",
    time: "25 min",
    emoji: "🥣",
    description: "A smooth cauliflower soup with sweet green peas and gentle seasoning.",
    ingredients: ["Cauliflower", "Green peas", "Onion", "Garlic", "Milk", "Vegetable stock", "Black pepper"],
    instructions: [
      "Sauté onion and garlic until soft.",
      "Add cauliflower, peas and vegetable stock, then simmer until tender.",
      "Blend until smooth, stir in milk and season with black pepper."
    ]
  },
  {
    id: 283,
    name: "Masala Edamame Chaat",
    category: "Snack",
    time: "15 min",
    emoji: "🫛",
    description: "A tangy snack made with edamame, tomato, onion and fresh herbs.",
    ingredients: ["Shelled edamame", "Tomato", "Red onion", "Cucumber", "Lemon juice", "Chaat masala", "Coriander leaves"],
    instructions: [
      "Cook edamame according to the packet instructions and cool slightly.",
      "Mix with chopped tomato, onion and cucumber.",
      "Add lemon juice, chaat masala and coriander, then toss."
    ]
  },
  {
    id: 284,
    name: "Saffron Pistachio Rice Porridge",
    category: "Breakfast",
    time: "25 min",
    emoji: "🍚",
    description: "A gently sweet rice porridge flavoured with saffron and pistachios.",
    ingredients: ["Rice", "Milk", "Saffron strands", "Pistachios", "Cardamom powder", "Jaggery"],
    instructions: [
      "Rinse rice and cook it with milk over low heat.",
      "Add saffron and cardamom, stirring until the rice softens.",
      "Sweeten with jaggery and garnish with chopped pistachios."
    ]
  },
  {
    id: 285,
    name: "Roasted Vegetable Hummus Bowl",
    category: "Lunch",
    time: "30 min",
    emoji: "🥕",
    description: "A colourful bowl of roasted vegetables served with creamy hummus.",
    ingredients: ["Boiled chickpeas", "Tahini", "Carrot", "Zucchini", "Capsicum", "Lemon juice", "Garlic"],
    instructions: [
      "Blend chickpeas, tahini, lemon juice and garlic into smooth hummus.",
      "Chop and roast carrot, zucchini and capsicum until tender.",
      "Serve the vegetables over hummus with a little lemon juice."
    ]
  },
  {
    id: 286,
    name: "Paneer Tomato Stuffed Mushrooms",
    category: "Snack",
    time: "25 min",
    emoji: "🍄",
    description: "Mushroom caps filled with seasoned paneer, tomato and herbs.",
    ingredients: ["Large mushrooms", "Paneer", "Tomato", "Grated cheese", "Garlic", "Oregano", "Black pepper"],
    instructions: [
      "Remove the mushroom stems and arrange the caps on a baking tray.",
      "Mix crumbled paneer with tomato, garlic and seasonings.",
      "Fill the mushroom caps, add cheese and bake until tender."
    ]
  },
  {
    id: 287,
    name: "Sweet Potato Coconut Lentil Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍠",
    description: "A comforting curry with sweet potato, lentils and creamy coconut milk.",
    ingredients: ["Sweet potato", "Red lentils", "Coconut milk", "Tomato", "Onion", "Turmeric", "Cumin seeds"],
    instructions: [
      "Sauté cumin seeds and onion in a pot.",
      "Add tomato, sweet potato, lentils and turmeric.",
      "Pour in water and coconut milk, then simmer until the lentils and sweet potato are tender."
    ]
  },
  {
    id: 288,
    name: "Apple Carrot Yogurt Parfait",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍎",
    description: "A layered yogurt bowl with grated carrot, apple and crunchy seeds.",
    ingredients: ["Plain yogurt", "Apple", "Grated carrot", "Rolled oats", "Pumpkin seeds", "Cinnamon powder", "Honey"],
    instructions: [
      "Mix grated carrot with chopped apple and cinnamon.",
      "Layer yogurt and the fruit mixture in a serving glass.",
      "Top with oats, pumpkin seeds and honey."
    ]
  },
    {
    id: 289,
    name: "Vegetable Moong Dal Khichdi",
    category: "Dinner",
    time: "30 min",
    emoji: "🍲",
    description: "A comforting one-pot meal with rice, moong dal and seasonal vegetables.",
    ingredients: ["Rice", "Moong dal", "Carrot", "Green peas", "Beans", "Turmeric", "Cumin seeds"],
    instructions: [
      "Wash rice and moong dal together.",
      "Sauté cumin seeds and vegetables in a little oil.",
      "Add rice, dal, turmeric and water, then cook until soft."
    ]
  },
  {
    id: 290,
    name: "Blueberry Almond Oat Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft oat pancakes with juicy blueberries and crunchy almonds.",
    ingredients: ["Rolled oats", "Blueberries", "Milk", "Banana", "Almond flour", "Baking powder", "Cinnamon powder"],
    instructions: [
      "Blend oats, banana, milk, almond flour and baking powder.",
      "Fold in the blueberries.",
      "Cook small pancakes on a lightly greased pan until both sides are golden."
    ]
  },
  {
    id: 291,
    name: "Paneer Chickpea Curry Wrap",
    category: "Lunch",
    time: "25 min",
    emoji: "🌯",
    description: "A filling whole-wheat wrap with paneer, chickpeas and spiced vegetables.",
    ingredients: ["Whole-wheat tortilla", "Paneer", "Boiled chickpeas", "Onion", "Capsicum", "Tomato", "Cumin powder"],
    instructions: [
      "Sauté onion and capsicum with cumin powder.",
      "Add paneer, chickpeas and chopped tomato, then cook briefly.",
      "Place the filling inside a warm tortilla and roll tightly."
    ]
  },
  {
    id: 292,
    name: "Baked Sesame Tofu Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🍢",
    description: "Crispy tofu cubes coated with sesame seeds and mild seasonings.",
    ingredients: ["Firm tofu", "Sesame seeds", "Cornflour", "Soy sauce", "Garlic powder", "Black pepper"],
    instructions: [
      "Press tofu gently to remove excess moisture and cut into cubes.",
      "Toss with cornflour, soy sauce and seasonings.",
      "Coat with sesame seeds and bake until lightly crisp."
    ]
  },
  {
    id: 293,
    name: "Creamy Pumpkin Chickpea Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta coated in a smooth pumpkin sauce with hearty chickpeas.",
    ingredients: ["Pasta", "Cooked pumpkin", "Boiled chickpeas", "Milk", "Garlic", "Oregano", "Black pepper"],
    instructions: [
      "Boil pasta until tender and reserve a little cooking water.",
      "Blend cooked pumpkin with milk and garlic.",
      "Warm the sauce with chickpeas and oregano, then toss with pasta."
    ]
  },
  {
    id: 294,
    name: "Kiwi Chia Yogurt Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥝",
    description: "A refreshing yogurt bowl topped with kiwi, chia seeds and crunchy oats.",
    ingredients: ["Plain yogurt", "Kiwi", "Chia seeds", "Rolled oats", "Pumpkin seeds", "Honey"],
    instructions: [
      "Spoon yogurt into a serving bowl.",
      "Peel and slice the kiwi.",
      "Arrange kiwi over the yogurt and add oats, chia seeds, pumpkin seeds and honey."
    ]
  },
  {
    id: 295,
    name: "Vegetable Tofu Rice Paper Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥗",
    description: "A fresh bowl with rice noodles, tofu and crunchy vegetables.",
    ingredients: ["Rice noodles", "Firm tofu", "Carrot", "Cucumber", "Cabbage", "Mint leaves", "Lime juice"],
    instructions: [
      "Cook rice noodles according to the packet instructions.",
      "Pan-cook tofu cubes until lightly golden.",
      "Arrange noodles, tofu and vegetables in a bowl, then finish with mint and lime juice."
    ]
  },
  {
    id: 296,
    name: "Masala Cauliflower Stuffed Paratha",
    category: "Breakfast",
    time: "25 min",
    emoji: "🫓",
    description: "Whole-wheat flatbread filled with spiced grated cauliflower.",
    ingredients: ["Whole-wheat flour", "Cauliflower", "Green chilli", "Ginger", "Cumin powder", "Coriander leaves", "Oil"],
    instructions: [
      "Grate cauliflower and mix with ginger, chilli and seasonings.",
      "Prepare a soft dough using whole-wheat flour and water.",
      "Fill, roll and cook the parathas on a heated pan."
    ]
  },
  {
    id: 297,
    name: "Lemon Garlic Butter Beans",
    category: "Lunch",
    time: "20 min",
    emoji: "🍋",
    description: "Tender butter beans tossed with garlic, lemon and fresh herbs.",
    ingredients: ["Cooked butter beans", "Garlic", "Lemon juice", "Olive oil", "Parsley", "Black pepper", "Cherry tomatoes"],
    instructions: [
      "Heat olive oil and sauté chopped garlic.",
      "Add butter beans and cherry tomatoes, then cook gently.",
      "Finish with lemon juice, parsley and black pepper."
    ]
  },
  {
    id: 298,
    name: "Baked Spinach Chickpea Pockets",
    category: "Snack",
    time: "30 min",
    emoji: "🥟",
    description: "Crisp pastry pockets filled with spinach, chickpeas and mild spices.",
    ingredients: ["Whole-wheat flour", "Spinach", "Boiled chickpeas", "Onion", "Cumin powder", "Garam masala", "Oil"],
    instructions: [
      "Sauté onion and spinach, then mix with mashed chickpeas and spices.",
      "Prepare a firm dough with whole-wheat flour and water.",
      "Fill small dough circles, seal the edges and bake until golden."
    ]
  },
  {
    id: 299,
    name: "Carrot Peas Coconut Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🥥",
    description: "Fragrant rice cooked with carrots, peas and a hint of coconut.",
    ingredients: ["Cooked rice", "Carrot", "Green peas", "Grated coconut", "Mustard seeds", "Curry leaves", "Green chilli"],
    instructions: [
      "Heat oil and add mustard seeds, curry leaves and green chilli.",
      "Add carrot, peas and grated coconut, then sauté until tender.",
      "Mix in cooked rice and warm through."
    ]
  },
  {
    id: 300,
    name: "Cocoa Banana Yogurt Bites",
    category: "Snack",
    time: "15 min + freezing",
    emoji: "🍫",
    description: "Frozen banana and yogurt bites with a light cocoa coating.",
    ingredients: ["Banana", "Plain yogurt", "Cocoa powder", "Peanut butter", "Chopped almonds"],
    instructions: [
      "Slice banana into small rounds.",
      "Mix yogurt with cocoa powder and peanut butter.",
      "Coat banana pieces, sprinkle with almonds and freeze until firm."
    ]
  },
    {
    id: 301,
    name: "Mushroom Spinach Breakfast Toast",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍞",
    description: "Toasted whole-wheat bread topped with sautéed mushrooms and spinach.",
    ingredients: ["Whole-wheat bread", "Mushrooms", "Spinach", "Garlic", "Grated cheese", "Black pepper", "Olive oil"],
    instructions: [
      "Sauté garlic and sliced mushrooms in olive oil.",
      "Add spinach and cook until wilted.",
      "Spoon over toasted bread, add cheese and black pepper."
    ]
  },
  {
    id: 302,
    name: "Greek Yogurt Chickpea Bowl",
    category: "Lunch",
    time: "15 min",
    emoji: "🥗",
    description: "A refreshing bowl of chickpeas, cucumber and vegetables with a creamy yogurt dressing.",
    ingredients: ["Boiled chickpeas", "Greek yogurt", "Cucumber", "Tomato", "Red onion", "Lemon juice", "Dried oregano"],
    instructions: [
      "Combine chickpeas, cucumber, tomato and chopped onion.",
      "Mix yogurt with lemon juice and oregano.",
      "Pour the dressing over the vegetables and toss gently."
    ]
  },
  {
    id: 303,
    name: "Baked Masala Sweet Corn Balls",
    category: "Snack",
    time: "25 min",
    emoji: "🌽",
    description: "Small baked corn and potato bites seasoned with Indian spices.",
    ingredients: ["Sweet corn", "Boiled potato", "Breadcrumbs", "Besan", "Chaat masala", "Coriander leaves", "Black pepper"],
    instructions: [
      "Mash the potato and lightly crush half of the sweet corn.",
      "Mix with the remaining corn, besan and seasonings.",
      "Shape into balls, coat with breadcrumbs and bake until golden."
    ]
  },
  {
    id: 304,
    name: "Mango Millet Breakfast Bowl",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥭",
    description: "A creamy millet bowl topped with mango, nuts and seeds.",
    ingredients: ["Foxtail millet", "Milk", "Mango", "Chopped cashews", "Chia seeds", "Cardamom powder", "Jaggery"],
    instructions: [
      "Rinse millet and cook with milk until soft.",
      "Stir in cardamom and jaggery.",
      "Top with chopped mango, cashews and chia seeds."
    ]
  },
  {
    id: 305,
    name: "Vegetable Paneer Soba Noodles",
    category: "Lunch",
    time: "25 min",
    emoji: "🍜",
    description: "Soba noodles tossed with paneer and colourful stir-fried vegetables.",
    ingredients: ["Soba noodles", "Paneer", "Carrot", "Broccoli", "Capsicum", "Soy sauce", "Sesame seeds"],
    instructions: [
      "Cook soba noodles according to the packet instructions.",
      "Sauté paneer and vegetables until lightly cooked.",
      "Add noodles and soy sauce, toss well and sprinkle with sesame seeds."
    ]
  },
  {
    id: 306,
    name: "Creamy White Bean Vegetable Soup",
    category: "Dinner",
    time: "30 min",
    emoji: "🥣",
    description: "A filling soup with white beans, vegetables and a smooth broth.",
    ingredients: ["Cooked white beans", "Carrot", "Celery", "Onion", "Garlic", "Vegetable stock", "Black pepper"],
    instructions: [
      "Sauté onion, garlic, carrot and celery in a pot.",
      "Add white beans and vegetable stock.",
      "Simmer until the vegetables are tender, then mash a few beans to thicken the soup."
    ]
  },
  {
    id: 307,
    name: "Crispy Baked Lotus Stem Chips",
    category: "Snack",
    time: "25 min",
    emoji: "🥔",
    description: "Thin lotus stem slices baked with mild spices until crisp.",
    ingredients: ["Lotus stem", "Olive oil", "Turmeric", "Red chilli powder", "Chaat masala", "Black pepper"],
    instructions: [
      "Wash and slice the lotus stem thinly.",
      "Pat the slices dry and toss with oil and seasonings.",
      "Arrange in a single layer and bake until crisp, turning halfway through."
    ]
  },
  {
    id: 308,
    name: "Pear Cinnamon Millet Porridge",
    category: "Breakfast",
    time: "20 min",
    emoji: "🍐",
    description: "Warm millet porridge with soft pear pieces and cinnamon.",
    ingredients: ["Millet flakes", "Milk", "Pear", "Cinnamon powder", "Chopped walnuts", "Raisins", "Honey"],
    instructions: [
      "Cook millet flakes with milk until soft.",
      "Add chopped pear and cinnamon, then simmer briefly.",
      "Serve topped with walnuts, raisins and honey."
    ]
  },
  {
    id: 309,
    name: "Roasted Vegetable Couscous Salad",
    category: "Lunch",
    time: "30 min",
    emoji: "🥗",
    description: "Fluffy couscous combined with roasted vegetables and fresh herbs.",
    ingredients: ["Couscous", "Zucchini", "Red capsicum", "Carrot", "Cherry tomatoes", "Lemon juice", "Parsley"],
    instructions: [
      "Prepare couscous according to the packet instructions.",
      "Roast chopped zucchini, capsicum, carrot and tomatoes until tender.",
      "Combine with couscous, lemon juice and chopped parsley."
    ]
  },
  {
    id: 310,
    name: "Paneer Makhani Stuffed Potatoes",
    category: "Dinner",
    time: "35 min",
    emoji: "🥔",
    description: "Baked potatoes filled with paneer in a mild tomato-based sauce.",
    ingredients: ["Large potatoes", "Paneer", "Tomato puree", "Onion", "Cashew paste", "Garam masala", "Kasuri methi"],
    instructions: [
      "Bake potatoes until tender and prepare a small opening in each.",
      "Cook onion and tomato puree with cashew paste and spices.",
      "Add crumbled paneer, fill the potatoes and warm briefly before serving."
    ]
  },
  {
    id: 311,
    name: "Cinnamon Pumpkin Seed Granola",
    category: "Snack",
    time: "25 min",
    emoji: "🥣",
    description: "Crunchy homemade granola with oats, pumpkin seeds and cinnamon.",
    ingredients: ["Rolled oats", "Pumpkin seeds", "Sunflower seeds", "Chopped almonds", "Honey", "Cinnamon powder", "Coconut oil"],
    instructions: [
      "Mix oats, seeds, almonds and cinnamon in a bowl.",
      "Stir in honey and melted coconut oil.",
      "Spread on a baking tray and bake until golden, stirring once during baking."
    ]
  },
  {
    id: 312,
    name: "Tomato Basil Paneer Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🍅",
    description: "A flavourful rice dish with paneer cubes, tomatoes and fresh basil.",
    ingredients: ["Cooked rice", "Paneer", "Tomatoes", "Garlic", "Fresh basil", "Black pepper", "Olive oil"],
    instructions: [
      "Sauté garlic and chopped tomatoes in olive oil.",
      "Add paneer cubes and black pepper, then cook briefly.",
      "Mix in cooked rice and fresh basil before serving."
    ]
  },
    {
    id: 313,
    name: "Vegetable Oats Idli",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥘",
    description: "Soft steamed idlis made with oats, yogurt and finely chopped vegetables.",
    ingredients: ["Rolled oats", "Semolina", "Plain yogurt", "Carrot", "Green peas", "Mustard seeds", "Eno fruit salt"],
    instructions: [
      "Powder the oats and mix with semolina and yogurt.",
      "Add chopped vegetables and a little water to make a thick batter.",
      "Stir in fruit salt just before steaming and cook in idli moulds until firm."
    ]
  },
  {
    id: 314,
    name: "Mediterranean Lentil Pita Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥙",
    description: "A colourful bowl of lentils, fresh vegetables and toasted pita pieces.",
    ingredients: ["Cooked brown lentils", "Whole-wheat pita", "Cucumber", "Tomato", "Red onion", "Lemon juice", "Parsley"],
    instructions: [
      "Cut pita into small pieces and toast until crisp.",
      "Combine cooked lentils with cucumber, tomato and onion.",
      "Add lemon juice and parsley, then serve with toasted pita."
    ]
  },
  {
    id: 315,
    name: "Baked Herbed Paneer Fingers",
    category: "Snack",
    time: "25 min",
    emoji: "🧀",
    description: "Paneer strips coated with herbs and breadcrumbs, then baked until crisp.",
    ingredients: ["Paneer", "Breadcrumbs", "Cornflour", "Mixed herbs", "Garlic powder", "Black pepper", "Milk"],
    instructions: [
      "Cut paneer into finger-shaped pieces.",
      "Make a smooth coating with cornflour and milk, then dip each piece.",
      "Coat with seasoned breadcrumbs and bake until lightly golden."
    ]
  },
  {
    id: 316,
    name: "Orange Carrot Breakfast Smoothie",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍊",
    description: "A refreshing smoothie combining orange, carrot and creamy yogurt.",
    ingredients: ["Orange", "Carrot", "Banana", "Plain yogurt", "Milk", "Chia seeds"],
    instructions: [
      "Peel the orange and chop the carrot and banana.",
      "Blend the fruit and vegetables with yogurt and milk.",
      "Add chia seeds and serve chilled."
    ]
  },
  {
    id: 317,
    name: "Vegetable Soya Keema Pav",
    category: "Lunch",
    time: "25 min",
    emoji: "🥖",
    description: "Spiced minced soya chunks served with soft toasted pav and fresh coriander.",
    ingredients: ["Soya chunks", "Onion", "Tomatoes", "Green peas", "Ginger garlic paste", "Pav bhaji masala", "Pav"],
    instructions: [
      "Soak soya chunks in hot water, drain and pulse into a coarse texture.",
      "Sauté onion and ginger garlic paste, then add tomatoes and spices.",
      "Add soya and peas, cook until the mixture thickens and serve with toasted pav."
    ]
  },
  {
    id: 318,
    name: "Creamy Zucchini Basil Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta tossed with zucchini in a smooth basil-flavoured sauce.",
    ingredients: ["Pasta", "Zucchini", "Milk", "Garlic", "Fresh basil", "Grated cheese", "Black pepper"],
    instructions: [
      "Cook pasta according to the packet instructions.",
      "Sauté garlic and sliced zucchini until tender.",
      "Add milk, basil and cheese, then mix with the pasta."
    ]
  },
  {
    id: 319,
    name: "Roasted Spiced Mung Beans",
    category: "Snack",
    time: "25 min",
    emoji: "🫘",
    description: "Crunchy roasted mung beans seasoned with mild spices.",
    ingredients: ["Boiled whole green moong", "Olive oil", "Cumin powder", "Turmeric", "Chaat masala", "Black pepper"],
    instructions: [
      "Drain the cooked moong thoroughly and pat dry.",
      "Toss with olive oil, cumin, turmeric and black pepper.",
      "Spread on a baking tray and roast until crisp, then add chaat masala."
    ]
  },
  {
    id: 320,
    name: "Savoury Vegetable Millet Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft millet pancakes packed with vegetables and fresh herbs.",
    ingredients: ["Bajra flour", "Whole-wheat flour", "Carrot", "Capsicum", "Onion", "Plain yogurt", "Coriander leaves"],
    instructions: [
      "Combine the flours with yogurt and enough water to make a thick batter.",
      "Fold in chopped vegetables and coriander.",
      "Cook small pancakes on a heated pan until both sides are cooked."
    ]
  },
  {
    id: 321,
    name: "Cottage Cheese Quinoa Salad",
    category: "Lunch",
    time: "20 min",
    emoji: "🥗",
    description: "A fresh quinoa salad with cottage cheese, cucumber and colourful vegetables.",
    ingredients: ["Cooked quinoa", "Paneer", "Cucumber", "Cherry tomatoes", "Sweet corn", "Lemon juice", "Fresh parsley"],
    instructions: [
      "Allow cooked quinoa to cool.",
      "Combine with cubed paneer, cucumber, tomatoes and sweet corn.",
      "Add lemon juice and parsley, then toss gently."
    ]
  },
  {
    id: 322,
    name: "Sweet Potato Spinach Gratin",
    category: "Dinner",
    time: "35 min",
    emoji: "🍠",
    description: "Thin sweet potato slices layered with spinach and a creamy cheese sauce.",
    ingredients: ["Sweet potato", "Spinach", "Milk", "Grated cheese", "Cornflour", "Garlic", "Black pepper"],
    instructions: [
      "Slice sweet potato thinly and lightly steam until partly tender.",
      "Prepare a thick sauce using milk, cornflour, garlic and black pepper.",
      "Layer sweet potato and spinach in a baking dish, pour over the sauce, add cheese and bake until tender."
    ]
  },
  {
    id: 323,
    name: "Apple Cinnamon Peanut Oat Bars",
    category: "Snack",
    time: "30 min",
    emoji: "🍎",
    description: "Soft homemade oat bars with apple, peanut butter and cinnamon.",
    ingredients: ["Rolled oats", "Apple", "Peanut butter", "Mashed banana", "Cinnamon powder", "Chopped peanuts"],
    instructions: [
      "Grate the apple and mix with mashed banana and peanut butter.",
      "Add oats, cinnamon and chopped peanuts.",
      "Press into a lined baking tray and bake until set, then cool before slicing."
    ]
  },
  {
    id: 324,
    name: "Coconut Tomato Vegetable Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "Mixed vegetables simmered in a tangy tomato and coconut milk gravy.",
    ingredients: ["Carrot", "Cauliflower", "Green peas", "Tomatoes", "Coconut milk", "Ginger", "Curry powder"],
    instructions: [
      "Sauté ginger and chopped tomatoes in a pot.",
      "Add carrot, cauliflower, peas and curry powder.",
      "Pour in coconut milk and simmer until the vegetables are tender."
    ]
  },
    {
    id: 325,
    name: "Spinach Corn Stuffed Paratha",
    category: "Breakfast",
    time: "25 min",
    emoji: "🥬",
    description: "Whole wheat paratha filled with spinach, sweet corn and mild spices.",
    ingredients: ["Whole wheat flour", "Spinach", "Sweet corn", "Cumin", "Ginger", "Salt", "Oil"],
    instructions: [
      "Mix whole wheat flour with water and knead into a soft dough.",
      "Cook chopped spinach and corn with cumin, ginger and salt.",
      "Cool the filling and divide the dough into portions.",
      "Stuff each portion with the filling and roll gently.",
      "Cook on a hot pan with a little oil until both sides are golden."
    ]
  },
  {
    id: 326,
    name: "Banana Date Smoothie Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍌",
    description: "A creamy banana and date smoothie topped with crunchy nuts and seeds.",
    ingredients: ["Banana", "Dates", "Milk", "Almonds", "Chia seeds", "Pumpkin seeds"],
    instructions: [
      "Remove the pits from the dates.",
      "Blend banana, dates and milk until smooth.",
      "Pour the mixture into a bowl.",
      "Top with chopped almonds, chia seeds and pumpkin seeds.",
      "Serve immediately."
    ]
  },
  {
    id: 327,
    name: "Vegetable Hummus Sandwich",
    category: "Lunch",
    time: "15 min",
    emoji: "🥪",
    description: "A fresh sandwich layered with creamy hummus and crunchy vegetables.",
    ingredients: ["Whole wheat bread", "Hummus", "Cucumber", "Tomato", "Carrot", "Lettuce", "Black pepper"],
    instructions: [
      "Wash and thinly slice the vegetables.",
      "Spread hummus over one side of each bread slice.",
      "Arrange cucumber, tomato, carrot and lettuce on the bread.",
      "Sprinkle black pepper over the vegetables.",
      "Close the sandwich, cut in half and serve."
    ]
  },
  {
    id: 328,
    name: "Lemon Herb Chickpea Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🥗",
    description: "Boiled chickpeas tossed with fresh vegetables and a refreshing lemon dressing.",
    ingredients: ["Boiled chickpeas", "Cucumber", "Tomato", "Red onion", "Lemon juice", "Coriander", "Olive oil", "Black pepper"],
    instructions: [
      "Drain and rinse the boiled chickpeas.",
      "Chop cucumber, tomato and onion into small pieces.",
      "Combine the chickpeas and vegetables in a bowl.",
      "Add lemon juice, olive oil, chopped coriander and black pepper.",
      "Mix well and serve fresh."
    ]
  },
  {
    id: 329,
    name: "Creamy Spinach Rice",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "Soft rice cooked with spinach and a lightly creamy, seasoned sauce.",
    ingredients: ["Cooked rice", "Spinach", "Milk", "Onion", "Garlic", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Heat oil in a pan and sauté chopped onion and garlic.",
      "Add chopped spinach and cook until softened.",
      "Pour in milk and season with salt and black pepper.",
      "Simmer until the mixture becomes slightly creamy.",
      "Add cooked rice, mix gently and serve warm."
    ]
  },
  {
    id: 330,
    name: "Paneer Vegetable Pasta",
    category: "Dinner",
    time: "30 min",
    emoji: "🍝",
    description: "Pasta tossed with paneer cubes, colourful vegetables and tomato sauce.",
    ingredients: ["Pasta", "Paneer", "Capsicum", "Carrot", "Tomato puree", "Garlic", "Italian seasoning", "Salt", "Olive oil"],
    instructions: [
      "Boil pasta according to the package instructions and drain.",
      "Cut paneer and vegetables into small pieces.",
      "Heat olive oil and sauté garlic and vegetables.",
      "Add tomato puree, seasoning and salt, then simmer briefly.",
      "Add paneer and cooked pasta, toss gently and serve."
    ]
  },
  {
    id: 331,
    name: "Coconut Vegetable Dal",
    category: "Dinner",
    time: "35 min",
    emoji: "🥥",
    description: "A comforting lentil curry with vegetables and a mild coconut flavour.",
    ingredients: ["Toor dal", "Carrot", "Green beans", "Tomato", "Coconut milk", "Turmeric", "Cumin", "Salt"],
    instructions: [
      "Wash and cook toor dal with turmeric until soft.",
      "Chop the vegetables and cook them until tender.",
      "Add the cooked dal to the vegetables.",
      "Stir in coconut milk, cumin and salt.",
      "Simmer for a few minutes and serve with rice."
    ]
  },
  {
    id: 332,
    name: "Stuffed Tomato Rice Bake",
    category: "Dinner",
    time: "35 min",
    emoji: "🍅",
    description: "Tomatoes filled with seasoned rice and vegetables, then baked until tender.",
    ingredients: ["Large tomatoes", "Cooked rice", "Capsicum", "Sweet corn", "Onion", "Cheese", "Oregano", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Slice the tops off the tomatoes and carefully scoop out the centres.",
      "Mix cooked rice with chopped capsicum, corn, onion and seasoning.",
      "Fill each tomato with the rice mixture and sprinkle cheese on top.",
      "Place in a baking dish and bake until the tomatoes soften."
    ]
  },
  {
    id: 333,
    name: "Roasted Chickpea Trail Mix",
    category: "Snack",
    time: "20 min",
    emoji: "🥜",
    description: "Crunchy roasted chickpeas mixed with nuts and seeds for a satisfying snack.",
    ingredients: ["Boiled chickpeas", "Almonds", "Pumpkin seeds", "Sunflower seeds", "Paprika", "Salt", "Olive oil"],
    instructions: [
      "Drain the chickpeas and pat them dry.",
      "Toss them with olive oil, paprika and salt.",
      "Roast in an oven at 190°C until crisp, stirring occasionally.",
      "Allow the chickpeas to cool.",
      "Mix with almonds, pumpkin seeds and sunflower seeds."
    ]
  },
  {
    id: 334,
    name: "Cucumber Paneer Bites",
    category: "Snack",
    time: "10 min",
    emoji: "🥒",
    description: "Fresh cucumber rounds topped with a spiced paneer mixture.",
    ingredients: ["Cucumber", "Paneer", "Yogurt", "Coriander", "Roasted cumin powder", "Black pepper", "Salt"],
    instructions: [
      "Wash the cucumber and cut it into thick rounds.",
      "Crumble paneer into a bowl.",
      "Mix paneer with yogurt, chopped coriander and spices.",
      "Place a spoonful of the mixture on each cucumber round.",
      "Serve chilled or immediately."
    ]
  },
  {
    id: 335,
    name: "Baked Carrot Cheese Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🥕",
    description: "Small baked bites made with grated carrots, cheese and oats.",
    ingredients: ["Carrot", "Cheese", "Rolled oats", "Besan", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Grate the carrots and cheese.",
      "Mix them with oats, besan, black pepper and salt.",
      "Shape the mixture into small bites and place on a lined baking tray.",
      "Brush lightly with oil and bake until firm and golden."
    ]
  },
  {
    id: 336,
    name: "Apple Cinnamon Rice Cakes",
    category: "Snack",
    time: "15 min",
    emoji: "🍎",
    description: "Light rice cakes topped with warm cinnamon-spiced apple pieces.",
    ingredients: ["Plain rice cakes", "Apple", "Cinnamon powder", "Honey", "Chopped walnuts"],
    instructions: [
      "Wash and finely chop the apple.",
      "Cook the apple pieces in a pan with a splash of water and cinnamon.",
      "Simmer until the apple softens.",
      "Spread the warm apple mixture over the rice cakes.",
      "Drizzle with a little honey and add chopped walnuts."
    ]
  },
    {
    id: 337,
    name: "Mushroom Spinach Breakfast Quesadilla",
    category: "Breakfast",
    time: "20 min",
    emoji: "🌮",
    description: "A toasted whole wheat quesadilla filled with mushrooms, spinach and cheese.",
    ingredients: ["Whole wheat tortillas", "Mushrooms", "Spinach", "Cheese", "Garlic", "Black pepper", "Oil"],
    instructions: [
      "Slice the mushrooms and chop the spinach.",
      "Heat oil in a pan and sauté garlic and mushrooms.",
      "Add spinach and black pepper, then cook until softened.",
      "Place the filling and cheese over half of each tortilla and fold.",
      "Toast on both sides until golden and the cheese melts."
    ]
  },
  {
    id: 338,
    name: "Sweet Potato Breakfast Hash",
    category: "Breakfast",
    time: "25 min",
    emoji: "🍠",
    description: "A colourful breakfast skillet with sweet potatoes, capsicum and mild spices.",
    ingredients: ["Sweet potato", "Capsicum", "Onion", "Paprika", "Cumin", "Salt", "Olive oil"],
    instructions: [
      "Peel and dice the sweet potato into small cubes.",
      "Heat olive oil in a pan and cook the sweet potato until tender.",
      "Add chopped onion and capsicum.",
      "Season with paprika, cumin and salt.",
      "Cook until the vegetables are lightly browned and serve warm."
    ]
  },
  {
    id: 339,
    name: "Strawberry Coconut Overnight Oats",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍓",
    description: "Creamy overnight oats with strawberries and a hint of coconut.",
    ingredients: ["Rolled oats", "Milk", "Yogurt", "Strawberries", "Grated coconut", "Honey", "Chia seeds"],
    instructions: [
      "Combine oats, milk, yogurt and chia seeds in a jar.",
      "Mix well and refrigerate overnight.",
      "Wash and chop the strawberries.",
      "Stir the oats and add the strawberries.",
      "Top with grated coconut and a little honey."
    ]
  },
  {
    id: 340,
    name: "Masala Vegetable Couscous",
    category: "Lunch",
    time: "20 min",
    emoji: "🥣",
    description: "Fluffy couscous mixed with sautéed vegetables and fragrant Indian spices.",
    ingredients: ["Couscous", "Carrot", "Green peas", "Capsicum", "Onion", "Cumin", "Garam masala", "Salt", "Oil"],
    instructions: [
      "Prepare couscous according to the package instructions.",
      "Heat oil in a pan and sauté chopped onion.",
      "Add carrot, peas and capsicum.",
      "Season with cumin, garam masala and salt.",
      "Fold in the couscous and serve warm."
    ]
  },
  {
    id: 341,
    name: "Paneer Cucumber Pita Pockets",
    category: "Lunch",
    time: "20 min",
    emoji: "🥙",
    description: "Soft pita pockets filled with seasoned paneer, cucumber and fresh greens.",
    ingredients: ["Pita bread", "Paneer", "Cucumber", "Tomato", "Lettuce", "Yogurt", "Cumin powder", "Black pepper"],
    instructions: [
      "Cut paneer into small cubes.",
      "Mix yogurt with cumin powder and black pepper.",
      "Toss paneer with the yogurt mixture.",
      "Warm the pita bread and carefully open each pocket.",
      "Fill with paneer, cucumber, tomato and lettuce."
    ]
  },
  {
    id: 342,
    name: "Roasted Pumpkin Chickpea Salad",
    category: "Lunch",
    time: "30 min",
    emoji: "🎃",
    description: "Roasted pumpkin and chickpeas served with greens and a lemon dressing.",
    ingredients: ["Pumpkin", "Boiled chickpeas", "Lettuce", "Cucumber", "Lemon juice", "Olive oil", "Paprika", "Salt"],
    instructions: [
      "Preheat the oven to 190°C.",
      "Cut pumpkin into cubes and toss with olive oil, paprika and salt.",
      "Roast until tender and lightly golden.",
      "Combine chickpeas, lettuce and chopped cucumber in a bowl.",
      "Add the roasted pumpkin and lemon juice, then toss gently."
    ]
  },
  {
    id: 343,
    name: "Creamy Tomato Lentil Rice",
    category: "Dinner",
    time: "30 min",
    emoji: "🍅",
    description: "A comforting one-pot meal combining lentils, rice and a smooth tomato base.",
    ingredients: ["Rice", "Red lentils", "Tomato puree", "Onion", "Garlic", "Turmeric", "Cumin", "Salt"],
    instructions: [
      "Wash the rice and red lentils together.",
      "Heat oil in a pot and sauté onion and garlic.",
      "Add tomato puree, turmeric, cumin and salt.",
      "Stir in the rice, lentils and water.",
      "Cover and cook until the rice and lentils are soft."
    ]
  },
  {
    id: 344,
    name: "Broccoli Paneer Stir-Fry",
    category: "Dinner",
    time: "20 min",
    emoji: "🥦",
    description: "A quick stir-fry of broccoli and paneer tossed in a light garlic sauce.",
    ingredients: ["Broccoli", "Paneer", "Garlic", "Soy sauce", "Sesame seeds", "Black pepper", "Oil"],
    instructions: [
      "Wash the broccoli and separate it into small florets.",
      "Cut paneer into bite-sized cubes.",
      "Heat oil in a pan and sauté garlic.",
      "Add broccoli and cook until tender but still slightly crisp.",
      "Add paneer, soy sauce and black pepper, then toss gently.",
      "Finish with sesame seeds and serve."
    ]
  },
  {
    id: 345,
    name: "Vegetable Barley Soup",
    category: "Dinner",
    time: "35 min",
    emoji: "🍲",
    description: "A warm and hearty soup made with barley and a mix of fresh vegetables.",
    ingredients: ["Pearl barley", "Carrot", "Green beans", "Peas", "Tomato", "Garlic", "Black pepper", "Salt"],
    instructions: [
      "Rinse the barley and soak it briefly if needed.",
      "Heat a little oil in a pot and sauté garlic.",
      "Add chopped carrot, beans, peas and tomato.",
      "Add barley, water, salt and black pepper.",
      "Simmer until the barley and vegetables are tender."
    ]
  },
  {
    id: 346,
    name: "Baked Paneer Sweet Potato Tikkis",
    category: "Snack",
    time: "30 min",
    emoji: "🍘",
    description: "Soft sweet potato and paneer patties baked with simple Indian spices.",
    ingredients: ["Sweet potato", "Paneer", "Breadcrumbs", "Coriander", "Cumin powder", "Chilli powder", "Salt"],
    instructions: [
      "Boil the sweet potato until soft, then mash it.",
      "Crumble paneer and add it to the mashed sweet potato.",
      "Mix in breadcrumbs, coriander and spices.",
      "Shape the mixture into small patties.",
      "Place on a lined baking tray and bake at 190°C until lightly golden, turning once."
    ]
  },
  {
    id: 347,
    name: "Roasted Masala Lotus Seeds",
    category: "Snack",
    time: "10 min",
    emoji: "🌰",
    description: "Crispy lotus seeds coated with a simple homemade spice mixture.",
    ingredients: ["Lotus seeds (makhana)", "Ghee", "Turmeric", "Black pepper", "Chaat masala", "Salt"],
    instructions: [
      "Heat ghee in a wide pan over low heat.",
      "Add the lotus seeds and roast while stirring frequently.",
      "Continue until they become crisp.",
      "Add turmeric, black pepper, chaat masala and salt.",
      "Toss well and allow to cool before serving."
    ]
  },
  {
    id: 348,
    name: "Mango Yogurt Frozen Bites",
    category: "Snack",
    time: "10 min",
    emoji: "🥭",
    description: "Small frozen yogurt bites blended with mango for a refreshing treat.",
    ingredients: ["Mango", "Thick yogurt", "Honey", "Chopped pistachios"],
    instructions: [
      "Peel and chop the mango.",
      "Blend the mango with yogurt and honey until smooth.",
      "Spoon small portions onto a lined tray or into mini moulds.",
      "Sprinkle chopped pistachios over the portions.",
      "Freeze until firm and serve chilled."
    ]
  },
    {
    id: 349,
    name: "Moong Dal Spinach Breakfast Chilla",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Protein-rich moong dal pancakes blended with fresh spinach and mild spices.",
    ingredients: ["Yellow moong dal", "Spinach", "Ginger", "Cumin", "Green chilli", "Salt", "Oil"],
    instructions: [
      "Soak moong dal until softened and drain the water.",
      "Blend the dal with ginger, cumin and a little water.",
      "Mix in finely chopped spinach and salt.",
      "Spread a ladleful of batter on a lightly greased pan.",
      "Cook both sides until golden and serve warm."
    ]
  },
  {
    id: 350,
    name: "Pear Almond Breakfast Smoothie",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍐",
    description: "A smooth and refreshing pear drink blended with almonds and milk.",
    ingredients: ["Pear", "Milk", "Almonds", "Yogurt", "Cinnamon powder", "Honey"],
    instructions: [
      "Wash, peel and chop the pear.",
      "Soak the almonds briefly and remove their skins if preferred.",
      "Add pear, almonds, milk and yogurt to a blender.",
      "Blend until smooth.",
      "Add cinnamon and honey, then blend again before serving."
    ]
  },
  {
    id: 351,
    name: "Vegetable Cheese Breakfast Muffins",
    category: "Breakfast",
    time: "30 min",
    emoji: "🧁",
    description: "Savoury baked muffins packed with vegetables and grated cheese.",
    ingredients: ["Whole wheat flour", "Milk", "Grated carrot", "Capsicum", "Sweet corn", "Cheese", "Baking powder", "Salt"],
    instructions: [
      "Preheat the oven to 180°C and prepare muffin moulds.",
      "Mix whole wheat flour, baking powder and salt.",
      "Add milk, grated carrot, capsicum, corn and cheese.",
      "Stir until just combined and spoon into the moulds.",
      "Bake until the muffins are firm and lightly golden."
    ]
  },
  {
    id: 352,
    name: "Lemon Coriander Chickpea Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A soft wrap filled with seasoned chickpeas and fresh coriander lemon dressing.",
    ingredients: ["Whole wheat tortillas", "Boiled chickpeas", "Cucumber", "Tomato", "Coriander", "Lemon juice", "Yogurt", "Black pepper"],
    instructions: [
      "Mash some of the chickpeas lightly in a bowl.",
      "Add lemon juice, chopped coriander and black pepper.",
      "Chop cucumber and tomato into small pieces.",
      "Spread yogurt over each tortilla.",
      "Add the chickpea mixture and vegetables, then roll tightly."
    ]
  },
  {
    id: 353,
    name: "Creamy Beetroot Pasta Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta tossed in a colourful beetroot yogurt dressing with crunchy vegetables.",
    ingredients: ["Pasta", "Beetroot", "Yogurt", "Cucumber", "Sweet corn", "Garlic", "Black pepper", "Salt"],
    instructions: [
      "Boil pasta according to the package instructions and drain.",
      "Cook the beetroot until soft and allow it to cool.",
      "Blend beetroot with yogurt, garlic, salt and black pepper.",
      "Combine pasta with chopped cucumber and sweet corn.",
      "Add the beetroot dressing, mix well and chill before serving."
    ]
  },
  {
    id: 354,
    name: "Paneer Millet Salad Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A filling bowl of cooked millet, lightly seasoned paneer and fresh vegetables.",
    ingredients: ["Cooked millet", "Paneer", "Cucumber", "Carrot", "Capsicum", "Lemon juice", "Coriander", "Black pepper"],
    instructions: [
      "Cook millet according to the package instructions and let it cool slightly.",
      "Cut paneer into cubes and lightly sauté with black pepper.",
      "Chop cucumber, carrot and capsicum.",
      "Add millet, paneer and vegetables to a serving bowl.",
      "Season with lemon juice and coriander, then toss gently."
    ]
  },
  {
    id: 355,
    name: "Coconut Spinach Vegetable Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "A mild coconut curry with spinach and colourful vegetables.",
    ingredients: ["Spinach", "Carrot", "Green beans", "Capsicum", "Coconut milk", "Onion", "Garlic", "Salt"],
    instructions: [
      "Wash and chop the spinach and vegetables.",
      "Heat oil in a pan and sauté onion and garlic.",
      "Add carrot, beans and capsicum, then cook until slightly tender.",
      "Pour in coconut milk and add the spinach and salt.",
      "Simmer until the vegetables are cooked and serve with rice."
    ]
  },
  {
    id: 356,
    name: "Baked Vegetable Rice Casserole",
    category: "Dinner",
    time: "35 min",
    emoji: "🧀",
    description: "A comforting baked dish of rice, mixed vegetables and a light cheese topping.",
    ingredients: ["Cooked rice", "Broccoli", "Carrot", "Sweet corn", "Milk", "Cheese", "Black pepper", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Steam broccoli, carrot and sweet corn until slightly tender.",
      "Mix the vegetables with cooked rice, milk, salt and black pepper.",
      "Transfer the mixture to a baking dish and sprinkle cheese on top.",
      "Bake until heated through and the cheese is lightly golden."
    ]
  },
  {
    id: 357,
    name: "Mushroom Peas Coconut Rice",
    category: "Dinner",
    time: "30 min",
    emoji: "🍄",
    description: "Fragrant rice cooked with mushrooms, green peas and mild coconut flavour.",
    ingredients: ["Rice", "Mushrooms", "Green peas", "Coconut milk", "Onion", "Ginger", "Cumin", "Salt"],
    instructions: [
      "Wash the rice and slice the mushrooms.",
      "Heat oil in a pot and sauté onion, ginger and cumin.",
      "Add mushrooms and green peas, then cook briefly.",
      "Stir in rice, coconut milk, water and salt.",
      "Cover and cook until the rice is tender."
    ]
  },
  {
    id: 358,
    name: "Baked Spinach Potato Croquettes",
    category: "Snack",
    time: "30 min",
    emoji: "🥔",
    description: "Crispy baked potato bites filled with spinach and mild seasoning.",
    ingredients: ["Potatoes", "Spinach", "Breadcrumbs", "Cornflour", "Garlic powder", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Boil the potatoes and mash them after cooling.",
      "Cook chopped spinach until the moisture evaporates.",
      "Mix spinach with mashed potatoes, cornflour and seasoning.",
      "Shape into small croquettes and coat with breadcrumbs.",
      "Brush lightly with oil and bake at 190°C until golden."
    ]
  },
  {
    id: 359,
    name: "Carrot Cucumber Yogurt Cups",
    category: "Snack",
    time: "10 min",
    emoji: "🥕",
    description: "Refreshing individual yogurt cups topped with crunchy vegetables and herbs.",
    ingredients: ["Thick yogurt", "Carrot", "Cucumber", "Roasted cumin powder", "Coriander", "Black salt"],
    instructions: [
      "Whisk the yogurt until smooth.",
      "Grate the carrot and finely chop the cucumber.",
      "Divide the yogurt into small serving cups.",
      "Top with carrot, cucumber and chopped coriander.",
      "Sprinkle roasted cumin powder and black salt before serving."
    ]
  },
  {
    id: 360,
    name: "Chocolate Coconut Banana Pops",
    category: "Snack",
    time: "15 min",
    emoji: "🍌",
    description: "Frozen banana pieces coated with chocolate and grated coconut.",
    ingredients: ["Banana", "Dark chocolate", "Grated coconut", "Chopped almonds"],
    instructions: [
      "Peel the banana and cut it into thick pieces.",
      "Arrange the pieces on a lined tray and freeze until firm.",
      "Melt the chocolate gently.",
      "Dip each banana piece into the melted chocolate.",
      "Sprinkle with coconut and chopped almonds, then freeze until set."
    ]
  },
    {
    id: 361,
    name: "Mango Cardamom Breakfast Porridge",
    category: "Breakfast",
    time: "15 min",
    emoji: "🥭",
    description: "Warm and creamy oats flavoured with ripe mango and fragrant cardamom.",
    ingredients: ["Rolled oats", "Milk", "Mango", "Cardamom powder", "Almonds", "Honey"],
    instructions: [
      "Add oats and milk to a saucepan.",
      "Cook over medium heat, stirring until creamy.",
      "Mix in cardamom powder and chopped mango.",
      "Transfer to a serving bowl.",
      "Top with almonds and a little honey."
    ]
  },
  {
    id: 362,
    name: "Vegetable Besan Breakfast Wrap",
    category: "Breakfast",
    time: "20 min",
    emoji: "🌯",
    description: "A savoury besan pancake wrapped around fresh vegetables and yogurt.",
    ingredients: ["Besan", "Water", "Onion", "Tomato", "Capsicum", "Coriander", "Yogurt", "Cumin", "Salt"],
    instructions: [
      "Mix besan, water, cumin and salt into a smooth batter.",
      "Add chopped onion, tomato and coriander.",
      "Pour the batter onto a lightly greased pan and spread evenly.",
      "Cook both sides until firm and lightly golden.",
      "Spread yogurt over the pancake, add capsicum and roll it up."
    ]
  },
  {
    id: 363,
    name: "Blueberry Chia Breakfast Pudding",
    category: "Breakfast",
    time: "10 min",
    emoji: "🫐",
    description: "A chilled chia pudding layered with yogurt and juicy blueberries.",
    ingredients: ["Chia seeds", "Milk", "Yogurt", "Blueberries", "Honey", "Vanilla extract"],
    instructions: [
      "Mix chia seeds, milk, honey and vanilla extract.",
      "Stir thoroughly and refrigerate until thickened.",
      "Wash the blueberries.",
      "Spoon yogurt into a serving glass.",
      "Add the chia pudding and finish with blueberries."
    ]
  },
  {
    id: 364,
    name: "Roasted Vegetable Quinoa Wrap",
    category: "Lunch",
    time: "25 min",
    emoji: "🌯",
    description: "A wholesome wrap filled with quinoa, roasted vegetables and a lemon dressing.",
    ingredients: ["Whole wheat tortillas", "Cooked quinoa", "Zucchini", "Capsicum", "Carrot", "Lemon juice", "Olive oil", "Black pepper"],
    instructions: [
      "Preheat the oven to 190°C.",
      "Chop zucchini, capsicum and carrot into small pieces.",
      "Toss the vegetables with olive oil and black pepper, then roast until tender.",
      "Mix the cooked quinoa with lemon juice.",
      "Fill tortillas with quinoa and roasted vegetables, then roll tightly."
    ]
  },
  {
    id: 365,
    name: "Creamy Corn Paneer Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🌽",
    description: "Sweet corn and paneer tossed with crunchy vegetables in a light yogurt dressing.",
    ingredients: ["Sweet corn", "Paneer", "Cucumber", "Capsicum", "Yogurt", "Lemon juice", "Black pepper", "Salt"],
    instructions: [
      "Boil or steam the sweet corn until tender.",
      "Cut paneer, cucumber and capsicum into small cubes.",
      "Whisk yogurt with lemon juice, black pepper and salt.",
      "Combine the corn, paneer and vegetables in a bowl.",
      "Add the dressing, mix gently and serve chilled."
    ]
  },
  {
    id: 366,
    name: "Masala Rajma Stuffed Sweet Potato",
    category: "Lunch",
    time: "30 min",
    emoji: "🍠",
    description: "Baked sweet potato filled with flavourful kidney beans and fresh coriander.",
    ingredients: ["Sweet potato", "Boiled rajma", "Tomato", "Onion", "Cumin", "Coriander powder", "Lemon juice", "Salt"],
    instructions: [
      "Bake or steam the sweet potato until completely tender.",
      "Heat oil in a pan and sauté chopped onion.",
      "Add tomato, cumin and coriander powder.",
      "Mix in boiled rajma and salt, then cook until the filling thickens.",
      "Cut open the sweet potato and spoon the rajma mixture inside.",
      "Finish with lemon juice and chopped coriander."
    ]
  },
  {
    id: 367,
    name: "Vegetable Peanut Coconut Noodles",
    category: "Dinner",
    time: "25 min",
    emoji: "🍜",
    description: "Noodles tossed with colourful vegetables in a creamy peanut and coconut sauce.",
    ingredients: ["Noodles", "Carrot", "Capsicum", "Cabbage", "Peanut butter", "Coconut milk", "Soy sauce", "Garlic"],
    instructions: [
      "Cook the noodles according to the package instructions and drain.",
      "Whisk peanut butter, coconut milk, soy sauce and minced garlic.",
      "Heat oil in a pan and stir-fry the vegetables.",
      "Add the prepared sauce and simmer briefly.",
      "Toss in the noodles until evenly coated and serve warm."
    ]
  },
  {
    id: 368,
    name: "Spinach Mushroom Stuffed Peppers",
    category: "Dinner",
    time: "35 min",
    emoji: "🫑",
    description: "Bell peppers filled with spinach, mushrooms, rice and melted cheese.",
    ingredients: ["Bell peppers", "Spinach", "Mushrooms", "Cooked rice", "Onion", "Cheese", "Black pepper", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Cut the tops off the bell peppers and remove the seeds.",
      "Sauté onion, mushrooms and spinach in a pan.",
      "Mix the vegetables with cooked rice, salt and black pepper.",
      "Fill the peppers and sprinkle cheese on top.",
      "Bake until the peppers soften and the cheese melts."
    ]
  },
  {
    id: 369,
    name: "Lentil Vegetable Coconut Stew",
    category: "Dinner",
    time: "35 min",
    emoji: "🥣",
    description: "A nourishing stew of lentils and vegetables simmered in coconut milk.",
    ingredients: ["Red lentils", "Carrot", "Green beans", "Tomato", "Coconut milk", "Turmeric", "Ginger", "Salt"],
    instructions: [
      "Rinse the red lentils thoroughly.",
      "Add lentils, chopped carrot, beans and tomato to a pot.",
      "Pour in water and add turmeric and ginger.",
      "Cook until the lentils and vegetables become soft.",
      "Stir in coconut milk and salt, then simmer for a few minutes."
    ]
  },
  {
    id: 370,
    name: "Crispy Baked Zucchini Chickpea Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🥒",
    description: "Small baked bites made with grated zucchini, chickpeas and mild herbs.",
    ingredients: ["Zucchini", "Boiled chickpeas", "Breadcrumbs", "Besan", "Garlic powder", "Oregano", "Salt", "Olive oil"],
    instructions: [
      "Preheat the oven to 190°C.",
      "Grate the zucchini and squeeze out excess moisture.",
      "Mash the chickpeas in a bowl.",
      "Mix chickpeas with zucchini, breadcrumbs, besan and seasonings.",
      "Shape into small bites and arrange on a lined tray.",
      "Brush lightly with olive oil and bake until golden."
    ]
  },
  {
    id: 371,
    name: "Apple Cinnamon Yogurt Dip",
    category: "Snack",
    time: "10 min",
    emoji: "🍎",
    description: "A creamy apple-flavoured yogurt dip served with fresh fruit slices.",
    ingredients: ["Thick yogurt", "Apple", "Cinnamon powder", "Honey", "Walnuts"],
    instructions: [
      "Grate half the apple and finely chop the remaining half.",
      "Place yogurt in a bowl and whisk until smooth.",
      "Mix in grated apple, cinnamon and honey.",
      "Top with chopped apple and walnuts.",
      "Serve with fresh apple slices for dipping."
    ]
  },
  {
    id: 372,
    name: "Baked Oats Banana Cookies",
    category: "Snack",
    time: "25 min",
    emoji: "🍪",
    description: "Soft homemade cookies made with mashed banana, oats and chopped nuts.",
    ingredients: ["Ripe banana", "Rolled oats", "Peanut butter", "Chopped almonds", "Cinnamon powder", "Raisins"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Mash the banana in a mixing bowl.",
      "Add oats, peanut butter, almonds, cinnamon and raisins.",
      "Mix until a thick dough forms.",
      "Shape into small cookies and place on a lined baking tray.",
      "Bake until firm, then cool before serving."
    ]
  },
    {
    id: 373,
    name: "Carrot Apple Breakfast Porridge",
    category: "Breakfast",
    time: "15 min",
    emoji: "🥕",
    description: "Creamy oats cooked with grated carrot, apple and warming cinnamon.",
    ingredients: ["Rolled oats", "Milk", "Carrot", "Apple", "Cinnamon powder", "Raisins", "Honey"],
    instructions: [
      "Add oats and milk to a saucepan.",
      "Stir in grated carrot and cook over medium heat.",
      "Add chopped apple, cinnamon and raisins.",
      "Continue cooking until the oats become creamy.",
      "Serve warm with a little honey."
    ]
  },
  {
    id: 374,
    name: "Paneer Spinach Breakfast Toast",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍞",
    description: "Toasted whole wheat bread topped with seasoned paneer and spinach.",
    ingredients: ["Whole wheat bread", "Paneer", "Spinach", "Garlic", "Black pepper", "Cumin powder", "Salt", "Olive oil"],
    instructions: [
      "Crumble the paneer and chop the spinach.",
      "Heat olive oil in a pan and sauté garlic.",
      "Add spinach and cook until softened.",
      "Mix in paneer, cumin, black pepper and salt.",
      "Toast the bread and spread the paneer mixture on top."
    ]
  },
  {
    id: 375,
    name: "Pineapple Banana Chia Smoothie",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍍",
    description: "A tropical smoothie combining pineapple, banana, yogurt and chia seeds.",
    ingredients: ["Pineapple", "Banana", "Yogurt", "Milk", "Chia seeds", "Honey"],
    instructions: [
      "Peel and chop the pineapple and banana.",
      "Add the fruit, yogurt and milk to a blender.",
      "Blend until smooth and creamy.",
      "Stir in chia seeds and honey.",
      "Pour into a glass and serve chilled."
    ]
  },
  {
    id: 376,
    name: "Mediterranean Chickpea Couscous Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥗",
    description: "A colourful couscous bowl with chickpeas, cucumber, tomato and lemon dressing.",
    ingredients: ["Couscous", "Boiled chickpeas", "Cucumber", "Tomato", "Olives", "Lemon juice", "Olive oil", "Parsley", "Black pepper"],
    instructions: [
      "Prepare couscous according to the package instructions.",
      "Drain and rinse the chickpeas.",
      "Chop cucumber and tomato into small pieces.",
      "Combine couscous, chickpeas, vegetables and olives.",
      "Add lemon juice, olive oil, parsley and black pepper, then toss."
    ]
  },
  {
    id: 377,
    name: "Creamy Broccoli Chickpea Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A whole wheat wrap filled with broccoli, chickpeas and a smooth yogurt dressing.",
    ingredients: ["Whole wheat tortillas", "Broccoli", "Boiled chickpeas", "Yogurt", "Garlic", "Lemon juice", "Black pepper", "Salt"],
    instructions: [
      "Steam broccoli until tender and chop it into small pieces.",
      "Lightly mash the chickpeas in a bowl.",
      "Mix yogurt with garlic, lemon juice, salt and black pepper.",
      "Combine broccoli, chickpeas and the yogurt dressing.",
      "Fill the tortillas and roll them securely."
    ]
  },
  {
    id: 378,
    name: "Vegetable Paneer Dalia Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🥣",
    description: "A wholesome bowl of broken wheat cooked with vegetables and paneer.",
    ingredients: ["Broken wheat (dalia)", "Paneer", "Carrot", "Green peas", "Beans", "Onion", "Cumin", "Salt"],
    instructions: [
      "Rinse the broken wheat and chop the vegetables.",
      "Heat oil in a pressure cooker and add cumin and onion.",
      "Add carrot, peas and beans, then sauté briefly.",
      "Add broken wheat, water and salt, then cook until soft.",
      "Stir in paneer cubes and serve warm."
    ]
  },
  {
    id: 379,
    name: "Roasted Tomato Paneer Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍅",
    description: "Paneer cubes simmered in a rich homemade sauce of roasted tomatoes and spices.",
    ingredients: ["Paneer", "Tomatoes", "Onion", "Garlic", "Ginger", "Cumin", "Garam masala", "Milk", "Salt"],
    instructions: [
      "Roast the tomatoes until soft and lightly charred.",
      "Blend the roasted tomatoes into a smooth puree.",
      "Heat oil in a pan and sauté onion, garlic and ginger.",
      "Add the tomato puree, cumin, garam masala and salt.",
      "Stir in milk and paneer cubes, then simmer gently."
    ]
  },
  {
    id: 380,
    name: "Vegetable Tofu Coconut Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "A mild coconut curry with tofu, carrots, beans and colourful vegetables.",
    ingredients: ["Tofu", "Carrot", "Green beans", "Capsicum", "Coconut milk", "Ginger", "Garlic", "Turmeric", "Salt"],
    instructions: [
      "Cut tofu and vegetables into bite-sized pieces.",
      "Heat oil in a pan and sauté ginger and garlic.",
      "Add carrot, beans and capsicum, then cook briefly.",
      "Add tofu, coconut milk, turmeric and salt.",
      "Simmer until the vegetables are tender and serve with rice."
    ]
  },
  {
    id: 381,
    name: "Mushroom Barley Risotto",
    category: "Dinner",
    time: "35 min",
    emoji: "🍄",
    description: "Creamy pearl barley cooked slowly with mushrooms, herbs and cheese.",
    ingredients: ["Pearl barley", "Mushrooms", "Onion", "Garlic", "Vegetable stock", "Cheese", "Black pepper", "Olive oil"],
    instructions: [
      "Rinse the pearl barley thoroughly.",
      "Heat olive oil in a saucepan and sauté onion and garlic.",
      "Add sliced mushrooms and cook until softened.",
      "Stir in barley and gradually add warm vegetable stock.",
      "Cook while stirring until the barley is tender and creamy.",
      "Finish with cheese and black pepper."
    ]
  },
  {
    id: 382,
    name: "Crispy Baked Sweet Potato Coins",
    category: "Snack",
    time: "25 min",
    emoji: "🍠",
    description: "Oven-baked sweet potato slices seasoned with herbs and mild spices.",
    ingredients: ["Sweet potato", "Olive oil", "Paprika", "Garlic powder", "Oregano", "Salt"],
    instructions: [
      "Preheat the oven to 200°C.",
      "Wash and slice the sweet potato into even rounds.",
      "Toss the slices with olive oil and seasonings.",
      "Arrange them in a single layer on a baking tray.",
      "Bake until tender and lightly crisp, turning halfway through."
    ]
  },
  {
    id: 383,
    name: "Herbed Yogurt Vegetable Dip",
    category: "Snack",
    time: "10 min",
    emoji: "🥒",
    description: "A refreshing yogurt dip flavoured with herbs, garlic and lemon.",
    ingredients: ["Thick yogurt", "Cucumber", "Mint", "Coriander", "Garlic", "Lemon juice", "Black pepper", "Salt"],
    instructions: [
      "Grate the cucumber and squeeze out excess water.",
      "Whisk the yogurt until smooth.",
      "Add cucumber, chopped mint and coriander.",
      "Mix in garlic, lemon juice, black pepper and salt.",
      "Refrigerate briefly and serve with vegetable sticks."
    ]
  },
  {
    id: 384,
    name: "Chocolate Peanut Butter Rice Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🍫",
    description: "Crunchy rice cereal bites combined with peanut butter and melted chocolate.",
    ingredients: ["Puffed rice", "Peanut butter", "Dark chocolate", "Honey", "Chopped almonds"],
    instructions: [
      "Melt the dark chocolate gently.",
      "Mix peanut butter and honey in a bowl.",
      "Add puffed rice and chopped almonds.",
      "Stir in the melted chocolate until everything is coated.",
      "Shape into small bites and refrigerate until firm."
    ]
  },
    {
    id: 385,
    name: "Ragi Chocolate Banana Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft ragi pancakes naturally sweetened with banana and flavoured with cocoa.",
    ingredients: ["Ragi flour", "Banana", "Milk", "Cocoa powder", "Baking powder", "Honey", "Oil"],
    instructions: [
      "Mash the banana in a mixing bowl.",
      "Add ragi flour, cocoa powder, milk and baking powder.",
      "Mix until a smooth pancake batter forms.",
      "Pour small portions onto a lightly greased pan.",
      "Cook both sides until done and serve with honey."
    ]
  },
  {
    id: 386,
    name: "Savoury Corn Spinach Oats",
    category: "Breakfast",
    time: "15 min",
    emoji: "🌽",
    description: "A warm bowl of savoury oats cooked with spinach, sweet corn and spices.",
    ingredients: ["Rolled oats", "Spinach", "Sweet corn", "Onion", "Cumin", "Black pepper", "Salt", "Water"],
    instructions: [
      "Heat a little oil in a saucepan and add cumin.",
      "Sauté chopped onion until softened.",
      "Add spinach and sweet corn and cook briefly.",
      "Stir in oats, water, salt and black pepper.",
      "Simmer until creamy and serve warm."
    ]
  },
  {
    id: 387,
    name: "Kiwi Banana Yogurt Parfait",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥝",
    description: "Layers of creamy yogurt, fresh kiwi, banana and crunchy granola.",
    ingredients: ["Kiwi", "Banana", "Thick yogurt", "Granola", "Honey", "Chia seeds"],
    instructions: [
      "Peel and chop the kiwi and banana.",
      "Spoon a layer of yogurt into a serving glass.",
      "Add a layer of chopped fruit.",
      "Repeat the yogurt and fruit layers.",
      "Finish with granola, chia seeds and a little honey."
    ]
  },
  {
    id: 388,
    name: "Paneer Corn Rice Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A filling tortilla wrap with paneer, sweet corn and seasoned rice.",
    ingredients: ["Whole wheat tortillas", "Cooked rice", "Paneer", "Sweet corn", "Capsicum", "Yogurt", "Cumin powder", "Salt"],
    instructions: [
      "Crumble the paneer and chop the capsicum.",
      "Heat oil in a pan and sauté capsicum and sweet corn.",
      "Add paneer, cumin powder and salt.",
      "Mix the filling with cooked rice.",
      "Spread yogurt on tortillas, add the filling and roll tightly."
    ]
  },
  {
    id: 389,
    name: "Green Peas Mint Pulao",
    category: "Lunch",
    time: "25 min",
    emoji: "🍚",
    description: "Fragrant rice cooked with green peas, fresh mint and mild whole spices.",
    ingredients: ["Basmati rice", "Green peas", "Mint leaves", "Onion", "Cumin", "Ginger", "Bay leaf", "Salt"],
    instructions: [
      "Wash and soak the basmati rice briefly.",
      "Heat oil in a pot and add cumin and bay leaf.",
      "Add sliced onion and ginger, then sauté.",
      "Stir in green peas, chopped mint and rice.",
      "Add water and salt, cover and cook until the rice is fluffy."
    ]
  },
  {
    id: 390,
    name: "Roasted Vegetable Hummus Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A colourful bowl of roasted vegetables served over creamy homemade hummus.",
    ingredients: ["Boiled chickpeas", "Tahini", "Lemon juice", "Carrot", "Zucchini", "Capsicum", "Garlic", "Olive oil", "Salt"],
    instructions: [
      "Blend chickpeas, tahini, lemon juice, garlic and a little water until smooth.",
      "Chop carrot, zucchini and capsicum.",
      "Toss the vegetables with olive oil and salt.",
      "Roast the vegetables until tender.",
      "Spread hummus in a bowl and arrange the roasted vegetables on top."
    ]
  },
  {
    id: 391,
    name: "Vegetable Paneer Coconut Biryani",
    category: "Dinner",
    time: "35 min",
    emoji: "🍛",
    description: "Aromatic rice layered with paneer, vegetables and a mild coconut-spice mixture.",
    ingredients: ["Basmati rice", "Paneer", "Carrot", "Green beans", "Green peas", "Coconut milk", "Mint", "Garam masala", "Salt"],
    instructions: [
      "Wash and partially cook the basmati rice.",
      "Cut paneer and vegetables into small pieces.",
      "Sauté the vegetables and paneer with garam masala.",
      "Add coconut milk, mint and salt.",
      "Layer the mixture with rice and cook covered on low heat until done."
    ]
  },
  {
    id: 392,
    name: "Creamy Carrot Paneer Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥕",
    description: "A smooth carrot-based curry with soft paneer cubes and gentle spices.",
    ingredients: ["Paneer", "Carrot", "Onion", "Tomato", "Ginger", "Milk", "Cumin", "Coriander powder", "Salt"],
    instructions: [
      "Boil or steam the carrots until soft.",
      "Blend the carrots with tomato into a smooth puree.",
      "Heat oil in a pan and sauté onion and ginger.",
      "Add the puree, cumin, coriander powder and salt.",
      "Stir in milk and paneer cubes, then simmer gently."
    ]
  },
  {
    id: 393,
    name: "Baked Broccoli Potato Patties",
    category: "Snack",
    time: "25 min",
    emoji: "🥦",
    description: "Golden baked patties combining mashed potatoes, broccoli and mild herbs.",
    ingredients: ["Potatoes", "Broccoli", "Breadcrumbs", "Cornflour", "Garlic powder", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Boil the potatoes and mash them.",
      "Steam the broccoli and chop it finely.",
      "Mix potatoes, broccoli, breadcrumbs and cornflour.",
      "Add garlic powder, black pepper and salt.",
      "Shape into patties and brush lightly with oil.",
      "Bake at 190°C until golden, turning once."
    ]
  },
  {
    id: 394,
    name: "Spiced Apple Walnut Snack Cups",
    category: "Snack",
    time: "10 min",
    emoji: "🍎",
    description: "Fresh apple pieces tossed with cinnamon, walnuts and a light honey dressing.",
    ingredients: ["Apple", "Walnuts", "Cinnamon powder", "Honey", "Lemon juice", "Raisins"],
    instructions: [
      "Wash and dice the apple into small cubes.",
      "Add lemon juice to prevent browning.",
      "Mix in cinnamon powder and raisins.",
      "Add chopped walnuts and a little honey.",
      "Divide into small cups and serve fresh."
    ]
  },
  {
    id: 395,
    name: "Crispy Masala Chickpea Crackers",
    category: "Snack",
    time: "25 min",
    emoji: "🫘",
    description: "Thin homemade chickpea flour crackers seasoned with herbs and spices.",
    ingredients: ["Besan", "Rice flour", "Cumin seeds", "Ajwain", "Turmeric", "Chilli powder", "Salt", "Oil", "Water"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Combine besan, rice flour and all the spices.",
      "Add oil and enough water to form a firm dough.",
      "Roll the dough into a thin sheet and cut into small crackers.",
      "Arrange on a lined tray and bake until crisp.",
      "Cool completely before serving."
    ]
  },
  {
    id: 396,
    name: "Frozen Berry Yogurt Bark",
    category: "Snack",
    time: "10 min",
    emoji: "🫐",
    description: "A refreshing frozen yogurt treat topped with berries, nuts and seeds.",
    ingredients: ["Thick yogurt", "Strawberries", "Blueberries", "Honey", "Almonds", "Pumpkin seeds"],
    instructions: [
      "Line a flat tray with baking paper.",
      "Mix yogurt with honey until smooth.",
      "Spread the yogurt evenly over the tray.",
      "Scatter chopped strawberries, blueberries, almonds and pumpkin seeds on top.",
      "Freeze until firm and break into pieces before serving."
    ]
  },
    {
    id: 397,
    name: "Vegetable Moong Dal Breakfast Bowl",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥣",
    description: "A warm and savoury bowl of moong dal cooked with vegetables and mild spices.",
    ingredients: ["Yellow moong dal", "Carrot", "Green peas", "Spinach", "Cumin", "Turmeric", "Salt", "Water"],
    instructions: [
      "Wash the moong dal thoroughly.",
      "Heat oil in a saucepan and add cumin.",
      "Add chopped carrot, peas and spinach.",
      "Stir in the dal, turmeric, salt and water.",
      "Cook until the dal and vegetables are soft, then serve warm."
    ]
  },
  {
    id: 398,
    name: "Peach Almond Overnight Oats",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍑",
    description: "Chilled oats with juicy peaches, creamy yogurt and crunchy almonds.",
    ingredients: ["Rolled oats", "Milk", "Yogurt", "Peach", "Almonds", "Chia seeds", "Honey"],
    instructions: [
      "Combine oats, milk, yogurt and chia seeds in a jar.",
      "Mix thoroughly and refrigerate overnight.",
      "Wash and chop the peach.",
      "Stir the oats and add the chopped peach.",
      "Top with almonds and honey before serving."
    ]
  },
  {
    id: 399,
    name: "Vegetable Semolina Breakfast Bowl",
    category: "Breakfast",
    time: "20 min",
    emoji: "🍲",
    description: "A comforting bowl of roasted semolina cooked with peas, carrots and spices.",
    ingredients: ["Semolina", "Carrot", "Green peas", "Onion", "Mustard seeds", "Curry leaves", "Ginger", "Salt"],
    instructions: [
      "Dry-roast semolina in a pan and keep aside.",
      "Heat oil and add mustard seeds and curry leaves.",
      "Add ginger, onion, carrot and peas.",
      "Pour in water and bring to a gentle boil.",
      "Slowly add semolina while stirring to prevent lumps.",
      "Cook until thick and fluffy."
    ]
  },
  {
    id: 400,
    name: "Paneer Tikka Quinoa Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A fresh quinoa salad topped with spiced paneer and crunchy vegetables.",
    ingredients: ["Cooked quinoa", "Paneer", "Yogurt", "Capsicum", "Cucumber", "Tomato", "Tandoori masala", "Lemon juice"],
    instructions: [
      "Mix yogurt with tandoori masala.",
      "Coat paneer cubes with the mixture and let them rest briefly.",
      "Cook the paneer in a pan until lightly golden.",
      "Combine cooked quinoa with chopped cucumber, tomato and capsicum.",
      "Arrange the paneer over the quinoa and finish with lemon juice."
    ]
  },
  {
    id: 401,
    name: "Creamy Avocado Chickpea Toast",
    category: "Lunch",
    time: "15 min",
    emoji: "🥑",
    description: "Toasted bread topped with mashed chickpeas, avocado and fresh lemon.",
    ingredients: ["Whole wheat bread", "Avocado", "Boiled chickpeas", "Lemon juice", "Coriander", "Black pepper", "Salt"],
    instructions: [
      "Toast the bread slices until lightly crisp.",
      "Mash the avocado and chickpeas together.",
      "Add lemon juice, chopped coriander, salt and black pepper.",
      "Spread the mixture evenly over the toast.",
      "Serve immediately."
    ]
  },
  {
    id: 402,
    name: "Lemon Garlic Vegetable Couscous",
    category: "Lunch",
    time: "20 min",
    emoji: "🍋",
    description: "Fluffy couscous tossed with sautéed vegetables and a bright garlic lemon dressing.",
    ingredients: ["Couscous", "Carrot", "Zucchini", "Capsicum", "Garlic", "Lemon juice", "Olive oil", "Parsley", "Salt"],
    instructions: [
      "Prepare couscous according to the package instructions.",
      "Heat olive oil in a pan and sauté minced garlic.",
      "Add chopped carrot, zucchini and capsicum.",
      "Cook until the vegetables are tender.",
      "Add couscous, lemon juice, parsley and salt, then toss well."
    ]
  },
  {
    id: 403,
    name: "Spinach Paneer Coconut Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥬",
    description: "Soft paneer cubes simmered in a creamy spinach and coconut sauce.",
    ingredients: ["Paneer", "Spinach", "Coconut milk", "Onion", "Garlic", "Ginger", "Cumin", "Salt"],
    instructions: [
      "Wash and blanch the spinach until softened.",
      "Blend the spinach into a smooth puree.",
      "Heat oil in a pan and sauté onion, garlic and ginger.",
      "Add spinach puree, coconut milk, cumin and salt.",
      "Stir in paneer cubes and simmer gently."
    ]
  },
  {
    id: 404,
    name: "Vegetable Soya Keema Rice",
    category: "Dinner",
    time: "30 min",
    emoji: "🍚",
    description: "A hearty rice dish with finely chopped soya chunks, peas and aromatic spices.",
    ingredients: ["Cooked rice", "Soya chunks", "Green peas", "Tomato", "Onion", "Ginger garlic paste", "Garam masala", "Salt"],
    instructions: [
      "Soak soya chunks in hot water until soft, then drain and mince.",
      "Heat oil in a pan and sauté onion and ginger garlic paste.",
      "Add tomato, peas and garam masala.",
      "Stir in the minced soya and cook until well combined.",
      "Add cooked rice, mix gently and serve warm."
    ]
  },
  {
    id: 405,
    name: "Baked Cauliflower Paneer Gratin",
    category: "Dinner",
    time: "35 min",
    emoji: "🧀",
    description: "Tender cauliflower and paneer baked in a creamy sauce with a golden cheese topping.",
    ingredients: ["Cauliflower", "Paneer", "Milk", "Whole wheat flour", "Cheese", "Black pepper", "Nutmeg", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Steam cauliflower florets until slightly tender.",
      "Prepare a sauce by whisking flour into warm milk and cooking until thick.",
      "Add black pepper, nutmeg and salt.",
      "Arrange cauliflower and paneer in a baking dish and pour over the sauce.",
      "Top with cheese and bake until golden."
    ]
  },
  {
    id: 406,
    name: "Crispy Baked Chickpea Potato Nuggets",
    category: "Snack",
    time: "25 min",
    emoji: "🥔",
    description: "Golden baked nuggets made from mashed potatoes, chickpeas and mild spices.",
    ingredients: ["Potatoes", "Boiled chickpeas", "Breadcrumbs", "Cornflour", "Cumin powder", "Paprika", "Salt", "Oil"],
    instructions: [
      "Boil the potatoes and mash them.",
      "Mash the chickpeas separately.",
      "Combine both with breadcrumbs, cornflour and spices.",
      "Shape the mixture into small nuggets.",
      "Arrange on a lined tray, brush with oil and bake at 190°C until golden."
    ]
  },
  {
    id: 407,
    name: "Cinnamon Roasted Pear Bites",
    category: "Snack",
    time: "20 min",
    emoji: "🍐",
    description: "Soft roasted pear pieces flavoured with cinnamon and topped with crunchy nuts.",
    ingredients: ["Pear", "Cinnamon powder", "Honey", "Walnuts", "Rolled oats"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Wash and cut the pear into bite-sized pieces.",
      "Arrange the pieces in a baking dish.",
      "Sprinkle with cinnamon and rolled oats.",
      "Drizzle with honey and bake until tender.",
      "Top with chopped walnuts before serving."
    ]
  },
  {
    id: 408,
    name: "Masala Yogurt Roasted Makhana",
    category: "Snack",
    time: "10 min",
    emoji: "🍿",
    description: "Crunchy roasted makhana served with a tangy seasoned yogurt dip.",
    ingredients: ["Makhana", "Ghee", "Turmeric", "Black pepper", "Chaat masala", "Yogurt", "Roasted cumin powder", "Salt"],
    instructions: [
      "Heat ghee in a pan over low heat.",
      "Add makhana and roast until crisp.",
      "Season with turmeric, black pepper and chaat masala.",
      "Whisk yogurt with roasted cumin powder and salt.",
      "Serve the roasted makhana with the yogurt dip."
    ]
  },
    {
    id: 409,
    name: "Banana Ragi Breakfast Muffins",
    category: "Breakfast",
    time: "25 min",
    emoji: "🧁",
    description: "Soft banana muffins made with nutritious ragi flour and a hint of cinnamon.",
    ingredients: ["Ragi flour", "Banana", "Milk", "Jaggery powder", "Baking powder", "Cinnamon powder", "Chopped walnuts"],
    instructions: [
      "Preheat the oven to 180°C and prepare muffin moulds.",
      "Mash the banana in a mixing bowl.",
      "Add ragi flour, milk, jaggery, baking powder and cinnamon.",
      "Mix gently and fold in chopped walnuts.",
      "Divide the batter into muffin moulds.",
      "Bake until cooked through and allow to cool."
    ]
  },
  {
    id: 410,
    name: "Vegetable Cheese Poha Bowl",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥣",
    description: "A colourful poha preparation with vegetables and a light cheese topping.",
    ingredients: ["Flattened rice (poha)", "Carrot", "Green peas", "Capsicum", "Onion", "Mustard seeds", "Curry leaves", "Grated cheese", "Salt"],
    instructions: [
      "Rinse the poha briefly and let it soften.",
      "Heat oil in a pan and add mustard seeds and curry leaves.",
      "Add onion, carrot, peas and capsicum.",
      "Cook until the vegetables are tender.",
      "Add poha and salt, then mix gently.",
      "Finish with grated cheese and serve warm."
    ]
  },
  {
    id: 411,
    name: "Papaya Coconut Yogurt Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍈",
    description: "A refreshing breakfast bowl with ripe papaya, creamy yogurt and coconut.",
    ingredients: ["Papaya", "Thick yogurt", "Grated coconut", "Pumpkin seeds", "Chia seeds", "Honey"],
    instructions: [
      "Peel and dice the papaya.",
      "Add yogurt to a serving bowl.",
      "Arrange the papaya pieces over the yogurt.",
      "Sprinkle grated coconut, pumpkin seeds and chia seeds.",
      "Add a little honey and serve chilled."
    ]
  },
  {
    id: 412,
    name: "Roasted Vegetable Paneer Sandwich",
    category: "Lunch",
    time: "20 min",
    emoji: "🥪",
    description: "Toasted bread filled with roasted vegetables, crumbled paneer and herbs.",
    ingredients: ["Whole wheat bread", "Paneer", "Zucchini", "Capsicum", "Tomato", "Oregano", "Black pepper", "Olive oil"],
    instructions: [
      "Chop zucchini, capsicum and tomato into small pieces.",
      "Heat olive oil and sauté the vegetables until tender.",
      "Crumble paneer into the vegetable mixture.",
      "Add oregano and black pepper, then mix well.",
      "Spread the filling between bread slices.",
      "Toast until golden and serve."
    ]
  },
  {
    id: 413,
    name: "Lentil Quinoa Vegetable Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A hearty salad combining cooked lentils, quinoa and crunchy fresh vegetables.",
    ingredients: ["Cooked quinoa", "Cooked green lentils", "Cucumber", "Tomato", "Carrot", "Lemon juice", "Olive oil", "Parsley", "Salt"],
    instructions: [
      "Cook quinoa and lentils separately and allow them to cool.",
      "Chop cucumber, tomato and carrot.",
      "Combine quinoa, lentils and vegetables in a large bowl.",
      "Add lemon juice, olive oil, parsley and salt.",
      "Toss gently and serve fresh."
    ]
  },
  {
    id: 414,
    name: "Creamy Pumpkin Paneer Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A soft wrap filled with spiced paneer and smooth pumpkin spread.",
    ingredients: ["Whole wheat tortillas", "Pumpkin", "Paneer", "Yogurt", "Cumin powder", "Black pepper", "Coriander", "Salt"],
    instructions: [
      "Steam pumpkin until soft and mash into a smooth puree.",
      "Crumble paneer and mix with cumin and black pepper.",
      "Stir yogurt into the pumpkin puree.",
      "Spread the pumpkin mixture over each tortilla.",
      "Add paneer and chopped coriander.",
      "Roll tightly and serve."
    ]
  },
  {
    id: 415,
    name: "Vegetable Makhani Pasta",
    category: "Dinner",
    time: "30 min",
    emoji: "🍝",
    description: "Pasta tossed in a creamy tomato-based sauce with vegetables and Indian spices.",
    ingredients: ["Pasta", "Tomato puree", "Carrot", "Capsicum", "Green peas", "Milk", "Garam masala", "Kasuri methi", "Salt"],
    instructions: [
      "Boil pasta according to the package instructions and drain.",
      "Heat oil in a pan and cook the carrot, capsicum and peas.",
      "Add tomato puree, garam masala and salt.",
      "Simmer until the sauce thickens.",
      "Stir in milk and crushed kasuri methi.",
      "Add pasta, mix well and serve warm."
    ]
  },
  {
    id: 416,
    name: "Cabbage Peas Paneer Stir-Fry",
    category: "Dinner",
    time: "20 min",
    emoji: "🥬",
    description: "A quick vegetable stir-fry with shredded cabbage, green peas and paneer.",
    ingredients: ["Cabbage", "Paneer", "Green peas", "Onion", "Cumin seeds", "Turmeric", "Coriander powder", "Salt", "Oil"],
    instructions: [
      "Shred the cabbage and cut paneer into small cubes.",
      "Heat oil in a pan and add cumin seeds.",
      "Add onion and sauté until softened.",
      "Add cabbage, peas, turmeric and coriander powder.",
      "Cook until the vegetables are tender.",
      "Add paneer and salt, mix gently and serve."
    ]
  },
  {
    id: 417,
    name: "Baked Vegetable Stuffed Shells",
    category: "Dinner",
    time: "35 min",
    emoji: "🧀",
    description: "Pasta shells filled with spinach, vegetables and cheese in a tomato sauce.",
    ingredients: ["Large pasta shells", "Spinach", "Ricotta cheese", "Carrot", "Tomato sauce", "Mozzarella cheese", "Oregano", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Cook the pasta shells until just tender and drain.",
      "Cook chopped spinach and grated carrot in a pan.",
      "Mix the vegetables with ricotta cheese and salt.",
      "Fill each pasta shell with the mixture.",
      "Arrange in a baking dish with tomato sauce and mozzarella.",
      "Bake until heated through and the cheese melts."
    ]
  },
  {
    id: 418,
    name: "Baked Corn Spinach Patties",
    category: "Snack",
    time: "25 min",
    emoji: "🌽",
    description: "Golden baked patties made with sweet corn, spinach and mild seasonings.",
    ingredients: ["Sweet corn", "Spinach", "Potatoes", "Breadcrumbs", "Cornflour", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Boil and mash the potatoes.",
      "Cook chopped spinach until softened.",
      "Mash some of the sweet corn and leave the rest whole.",
      "Combine everything with breadcrumbs, cornflour and seasoning.",
      "Shape into small patties and place on a lined tray.",
      "Brush lightly with oil and bake at 190°C until golden."
    ]
  },
  {
    id: 419,
    name: "Coconut Sesame Energy Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🥥",
    description: "Small no-bake bites made with dates, coconut, sesame seeds and almonds.",
    ingredients: ["Dates", "Grated coconut", "Sesame seeds", "Almonds", "Rolled oats", "Cardamom powder"],
    instructions: [
      "Remove the pits from the dates.",
      "Blend dates and almonds into a coarse mixture.",
      "Add coconut, sesame seeds, oats and cardamom.",
      "Mix until the ingredients hold together.",
      "Shape into small balls and refrigerate briefly."
    ]
  },
  {
    id: 420,
    name: "Crispy Baked Beetroot Chickpea Nuggets",
    category: "Snack",
    time: "25 min",
    emoji: "🫘",
    description: "Colourful baked nuggets made with beetroot, chickpeas and aromatic herbs.",
    ingredients: ["Beetroot", "Boiled chickpeas", "Breadcrumbs", "Besan", "Cumin powder", "Garlic powder", "Salt", "Olive oil"],
    instructions: [
      "Cook the beetroot until tender and grate it.",
      "Mash the boiled chickpeas in a mixing bowl.",
      "Add beetroot, breadcrumbs, besan and seasonings.",
      "Mix until the mixture holds together.",
      "Shape into small nuggets and arrange on a lined tray.",
      "Brush lightly with olive oil and bake at 190°C until firm."
    ]
  },
    {
    id: 421,
    name: "Savoury Paneer Oat Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft oat pancakes filled with crumbled paneer and fresh herbs.",
    ingredients: ["Rolled oats", "Paneer", "Yogurt", "Carrot", "Coriander", "Cumin powder", "Salt", "Oil"],
    instructions: [
      "Grind the oats into a coarse flour.",
      "Mix with yogurt and enough water to make a thick batter.",
      "Add grated carrot, crumbled paneer and coriander.",
      "Season with cumin powder and salt.",
      "Cook small pancakes on a lightly greased pan until both sides are golden."
    ]
  },
  {
    id: 422,
    name: "Strawberry Almond Chia Oats",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍓",
    description: "Creamy chilled oats topped with strawberries, almonds and chia seeds.",
    ingredients: ["Rolled oats", "Milk", "Yogurt", "Strawberries", "Almonds", "Chia seeds", "Honey"],
    instructions: [
      "Combine oats, milk, yogurt and chia seeds in a bowl.",
      "Mix well and refrigerate overnight.",
      "Wash and slice the strawberries.",
      "Stir the oats and transfer to a serving bowl.",
      "Top with strawberries, almonds and honey."
    ]
  },
  {
    id: 423,
    name: "Vegetable Idli Upma",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍽️",
    description: "A quick breakfast made by crumbling leftover idlis with vegetables and spices.",
    ingredients: ["Idlis", "Carrot", "Green peas", "Onion", "Mustard seeds", "Curry leaves", "Turmeric", "Salt", "Oil"],
    instructions: [
      "Crumble the idlis into small pieces.",
      "Heat oil in a pan and add mustard seeds and curry leaves.",
      "Add chopped onion, carrot and peas.",
      "Cook the vegetables until tender.",
      "Add turmeric, salt and crumbled idlis.",
      "Mix gently and cook for a few minutes."
    ]
  },
  {
    id: 424,
    name: "Chickpea Avocado Rice Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥑",
    description: "A fresh rice bowl with chickpeas, avocado and crunchy vegetables.",
    ingredients: ["Cooked rice", "Boiled chickpeas", "Avocado", "Cucumber", "Tomato", "Lemon juice", "Coriander", "Black pepper", "Salt"],
    instructions: [
      "Place cooked rice in a serving bowl.",
      "Drain and rinse the chickpeas.",
      "Chop avocado, cucumber and tomato.",
      "Arrange chickpeas and vegetables over the rice.",
      "Add lemon juice, coriander, black pepper and salt."
    ]
  },
  {
    id: 425,
    name: "Creamy Mushroom Spinach Sandwich",
    category: "Lunch",
    time: "20 min",
    emoji: "🥪",
    description: "Toasted bread filled with mushrooms, spinach and a creamy yogurt mixture.",
    ingredients: ["Whole wheat bread", "Mushrooms", "Spinach", "Yogurt", "Garlic", "Black pepper", "Cheese", "Salt"],
    instructions: [
      "Slice the mushrooms and chop the spinach.",
      "Sauté garlic and mushrooms in a pan.",
      "Add spinach and cook until softened.",
      "Mix in yogurt, black pepper and salt.",
      "Spread the filling over bread and add cheese.",
      "Toast until golden and serve warm."
    ]
  },
  {
    id: 426,
    name: "Lemon Sesame Tofu Salad",
    category: "Lunch",
    time: "20 min",
    emoji: "🥗",
    description: "A refreshing salad with tofu cubes, crunchy vegetables and lemon sesame dressing.",
    ingredients: ["Tofu", "Cabbage", "Carrot", "Cucumber", "Sesame seeds", "Lemon juice", "Soy sauce", "Olive oil"],
    instructions: [
      "Cut tofu into small cubes.",
      "Lightly sauté the tofu until golden.",
      "Shred cabbage and carrot and chop the cucumber.",
      "Mix lemon juice, soy sauce and olive oil for the dressing.",
      "Combine vegetables and tofu in a bowl.",
      "Add the dressing and sesame seeds before serving."
    ]
  },
  {
    id: 427,
    name: "Vegetable Paneer Jalfrezi",
    category: "Dinner",
    time: "25 min",
    emoji: "🫑",
    description: "Paneer and colourful vegetables cooked in a tangy tomato-based masala.",
    ingredients: ["Paneer", "Capsicum", "Carrot", "Onion", "Tomato puree", "Ginger", "Cumin", "Garam masala", "Salt"],
    instructions: [
      "Cut paneer and vegetables into long strips.",
      "Heat oil in a pan and sauté ginger and onion.",
      "Add carrot and capsicum and cook briefly.",
      "Stir in tomato puree, cumin and garam masala.",
      "Add paneer and salt, then cook until the sauce coats the vegetables.",
      "Serve with roti or rice."
    ]
  },
  {
    id: 428,
    name: "Sweet Potato Black Bean Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍠",
    description: "A comforting curry combining tender sweet potato and black beans in a spiced tomato sauce.",
    ingredients: ["Sweet potato", "Boiled black beans", "Tomato", "Onion", "Garlic", "Cumin", "Paprika", "Coriander", "Salt"],
    instructions: [
      "Peel and dice the sweet potato.",
      "Heat oil in a pan and sauté onion and garlic.",
      "Add chopped tomato, cumin and paprika.",
      "Stir in sweet potato, black beans and water.",
      "Cover and cook until the sweet potato is tender.",
      "Finish with coriander and serve warm."
    ]
  },
  {
    id: 429,
    name: "Creamy Broccoli Corn Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🥦",
    description: "Rice mixed with broccoli and sweet corn in a lightly creamy sauce.",
    ingredients: ["Cooked rice", "Broccoli", "Sweet corn", "Milk", "Garlic", "Cheese", "Black pepper", "Salt"],
    instructions: [
      "Steam broccoli until tender and chop into small pieces.",
      "Heat oil in a pan and sauté garlic.",
      "Add sweet corn and broccoli.",
      "Pour in milk and add cheese, salt and black pepper.",
      "Stir until the sauce becomes creamy.",
      "Fold in cooked rice and serve warm."
    ]
  },
  {
    id: 430,
    name: "Baked Herbed Potato Cheese Balls",
    category: "Snack",
    time: "25 min",
    emoji: "🥔",
    description: "Soft potato and cheese bites flavoured with herbs and baked until golden.",
    ingredients: ["Potatoes", "Cheese", "Breadcrumbs", "Cornflour", "Oregano", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Boil the potatoes and mash them until smooth.",
      "Mix with cornflour, oregano, black pepper and salt.",
      "Place a little cheese in the centre of each portion.",
      "Shape into balls and coat with breadcrumbs.",
      "Arrange on a lined baking tray and brush lightly with oil.",
      "Bake at 190°C until golden."
    ]
  },
  {
    id: 431,
    name: "Cucumber Mint Chickpea Cups",
    category: "Snack",
    time: "15 min",
    emoji: "🥒",
    description: "Refreshing cucumber cups filled with chickpeas, mint and a tangy yogurt dressing.",
    ingredients: ["Large cucumber", "Boiled chickpeas", "Yogurt", "Mint", "Coriander", "Lemon juice", "Roasted cumin powder", "Salt"],
    instructions: [
      "Wash the cucumber and cut it into thick rounds.",
      "Scoop out a little of the centre to create small cups.",
      "Mix chickpeas with yogurt, chopped mint and coriander.",
      "Add lemon juice, cumin powder and salt.",
      "Spoon the filling into the cucumber cups and serve chilled."
    ]
  },
  {
    id: 432,
    name: "No-Bake Mango Coconut Oat Balls",
    category: "Snack",
    time: "15 min",
    emoji: "🥭",
    description: "Small fruity oat bites made with mango, coconut and chopped nuts.",
    ingredients: ["Dried mango", "Rolled oats", "Grated coconut", "Almonds", "Dates", "Cardamom powder"],
    instructions: [
      "Soak dried mango briefly if it is very firm, then drain.",
      "Blend mango, dates and almonds into a coarse mixture.",
      "Add oats, grated coconut and cardamom.",
      "Mix until the ingredients hold together.",
      "Shape into small balls and refrigerate until firm."
    ]
  },
    {
    id: 433,
    name: "Spinach Corn Breakfast Dosa",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥬",
    description: "Crispy dosa filled with a mildly spiced spinach and sweet corn mixture.",
    ingredients: ["Dosa batter", "Spinach", "Sweet corn", "Onion", "Cumin", "Black pepper", "Salt", "Oil"],
    instructions: [
      "Chop the spinach and onion finely.",
      "Sauté onion, spinach and sweet corn with cumin and pepper.",
      "Heat a lightly greased dosa pan.",
      "Spread a ladle of batter into a thin circle.",
      "Add the vegetable filling and cook until crisp.",
      "Fold and serve warm."
    ]
  },
  {
    id: 434,
    name: "Banana Blueberry Breakfast Quinoa",
    category: "Breakfast",
    time: "20 min",
    emoji: "🫐",
    description: "Warm quinoa cooked in milk and topped with banana and blueberries.",
    ingredients: ["Quinoa", "Milk", "Banana", "Blueberries", "Almonds", "Cinnamon", "Honey"],
    instructions: [
      "Rinse quinoa thoroughly.",
      "Add quinoa and milk to a saucepan.",
      "Simmer until the quinoa is soft and the mixture is creamy.",
      "Stir in cinnamon and honey.",
      "Top with sliced banana, blueberries and almonds."
    ]
  },
  {
    id: 435,
    name: "Carrot Paneer Breakfast Wrap",
    category: "Breakfast",
    time: "15 min",
    emoji: "🌯",
    description: "A soft roti wrap filled with grated carrot, paneer and fresh herbs.",
    ingredients: ["Whole wheat roti", "Paneer", "Carrot", "Yogurt", "Coriander", "Cumin powder", "Black pepper", "Salt"],
    instructions: [
      "Crumble the paneer into a bowl.",
      "Add grated carrot, coriander and cumin powder.",
      "Mix in yogurt, black pepper and salt.",
      "Warm the roti on a pan.",
      "Spread the filling over the roti and roll tightly.",
      "Cut in half and serve."
    ]
  },
  {
    id: 436,
    name: "Roasted Vegetable Lentil Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A hearty salad combining cooked lentils with colourful roasted vegetables.",
    ingredients: ["Cooked lentils", "Zucchini", "Capsicum", "Carrot", "Cherry tomatoes", "Olive oil", "Lemon juice", "Oregano", "Salt"],
    instructions: [
      "Chop the vegetables into bite-sized pieces.",
      "Toss them with olive oil, oregano and salt.",
      "Roast until tender and lightly browned.",
      "Place cooked lentils in a large bowl.",
      "Add the roasted vegetables and lemon juice.",
      "Mix gently and serve warm or chilled."
    ]
  },
  {
    id: 437,
    name: "Creamy Avocado Paneer Toast",
    category: "Lunch",
    time: "15 min",
    emoji: "🥑",
    description: "Toasted whole wheat bread topped with mashed avocado and seasoned paneer.",
    ingredients: ["Whole wheat bread", "Avocado", "Paneer", "Lemon juice", "Chilli flakes", "Black pepper", "Coriander", "Salt"],
    instructions: [
      "Toast the bread slices until crisp.",
      "Mash the avocado with lemon juice, salt and pepper.",
      "Crumble the paneer into a separate bowl.",
      "Spread mashed avocado over the toast.",
      "Add paneer, chilli flakes and coriander.",
      "Serve immediately."
    ]
  },
  {
    id: 438,
    name: "Vegetable Peanut Rice Noodles",
    category: "Lunch",
    time: "20 min",
    emoji: "🍜",
    description: "Rice noodles tossed with crunchy vegetables in a creamy peanut dressing.",
    ingredients: ["Rice noodles", "Carrot", "Capsicum", "Cabbage", "Peanut butter", "Soy sauce", "Lemon juice", "Garlic", "Sesame seeds"],
    instructions: [
      "Cook the rice noodles according to the packet instructions.",
      "Slice the vegetables into thin strips.",
      "Whisk peanut butter, soy sauce, lemon juice and garlic with a little water.",
      "Stir-fry the vegetables until slightly tender.",
      "Add noodles and peanut dressing.",
      "Toss well and finish with sesame seeds."
    ]
  },
  {
    id: 439,
    name: "Paneer Tikka Vegetable Skillet",
    category: "Dinner",
    time: "25 min",
    emoji: "🧀",
    description: "Paneer cubes and colourful vegetables cooked with a smoky tikka-style seasoning.",
    ingredients: ["Paneer", "Capsicum", "Onion", "Tomato", "Yogurt", "Ginger garlic paste", "Tandoori masala", "Lemon juice", "Salt"],
    instructions: [
      "Mix yogurt, ginger garlic paste, tandoori masala and salt.",
      "Add paneer and chopped vegetables to the marinade.",
      "Allow the mixture to rest briefly.",
      "Heat a pan and add the marinated mixture.",
      "Cook until the vegetables soften and paneer develops golden edges.",
      "Finish with lemon juice and serve."
    ]
  },
  {
    id: 440,
    name: "Coconut Lentil Vegetable Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "A comforting lentil curry with vegetables and a smooth coconut milk base.",
    ingredients: ["Red lentils", "Coconut milk", "Carrot", "Green peas", "Tomato", "Onion", "Turmeric", "Cumin", "Salt"],
    instructions: [
      "Rinse the red lentils and set aside.",
      "Sauté chopped onion and tomato in a pot.",
      "Add turmeric, cumin, carrot and green peas.",
      "Stir in lentils and enough water to cover.",
      "Cook until the lentils become soft.",
      "Add coconut milk and simmer gently before serving."
    ]
  },
  {
    id: 441,
    name: "Baked Tomato Spinach Pasta",
    category: "Dinner",
    time: "30 min",
    emoji: "🍝",
    description: "Pasta baked with spinach, tomatoes and a light cheese topping.",
    ingredients: ["Pasta", "Spinach", "Tomatoes", "Onion", "Garlic", "Tomato puree", "Mozzarella cheese", "Oregano", "Salt"],
    instructions: [
      "Cook the pasta until just tender and drain.",
      "Sauté onion and garlic in a pan.",
      "Add chopped tomatoes, tomato puree and oregano.",
      "Stir in spinach and cook until wilted.",
      "Mix the sauce with the pasta and transfer to a baking dish.",
      "Sprinkle cheese on top and bake at 180°C until melted."
    ]
  },
  {
    id: 442,
    name: "Crispy Baked Chickpea Spinach Patties",
    category: "Snack",
    time: "25 min",
    emoji: "🧆",
    description: "Golden chickpea patties mixed with spinach and aromatic spices.",
    ingredients: ["Boiled chickpeas", "Spinach", "Oats flour", "Onion", "Cumin powder", "Coriander powder", "Lemon juice", "Salt", "Oil"],
    instructions: [
      "Mash the boiled chickpeas in a bowl.",
      "Finely chop spinach and onion.",
      "Add vegetables, oats flour, spices, lemon juice and salt.",
      "Mix until the mixture holds together.",
      "Shape into small patties and place on a lined baking tray.",
      "Brush lightly with oil and bake at 190°C until golden, turning once."
    ]
  },
  {
    id: 443,
    name: "Apple Cinnamon Cottage Cheese Dip",
    category: "Snack",
    time: "10 min",
    emoji: "🍎",
    description: "A creamy cottage cheese dip served with fresh apple slices and cinnamon.",
    ingredients: ["Cottage cheese", "Apple", "Yogurt", "Cinnamon powder", "Honey", "Walnuts"],
    instructions: [
      "Blend cottage cheese and yogurt until smooth.",
      "Stir in cinnamon and honey.",
      "Wash and slice the apple.",
      "Transfer the dip to a small serving bowl.",
      "Top with chopped walnuts and serve with apple slices."
    ]
  },
  {
    id: 444,
    name: "Roasted Masala Sweet Potato Chickpeas",
    category: "Snack",
    time: "25 min",
    emoji: "🍠",
    description: "A warm snack of roasted sweet potato cubes and crispy spiced chickpeas.",
    ingredients: ["Sweet potato", "Boiled chickpeas", "Olive oil", "Paprika", "Cumin powder", "Garlic powder", "Black pepper", "Salt"],
    instructions: [
      "Preheat the oven to 200°C.",
      "Peel and dice the sweet potato.",
      "Pat the chickpeas dry with a clean towel.",
      "Toss sweet potato and chickpeas with oil and spices.",
      "Spread them in a single layer on a baking tray.",
      "Roast until the sweet potato is tender and chickpeas are lightly crisp."
    ]
  },
    {
    id: 445,
    name: "Mushroom Peas Breakfast Paratha",
    category: "Breakfast",
    time: "25 min",
    emoji: "🫓",
    description: "Whole wheat paratha stuffed with a savoury mushroom and green pea filling.",
    ingredients: ["Whole wheat flour", "Mushrooms", "Green peas", "Onion", "Cumin powder", "Coriander", "Salt", "Oil"],
    instructions: [
      "Prepare a soft dough using whole wheat flour and water.",
      "Finely chop the mushrooms and onion.",
      "Sauté onion, mushrooms and peas with cumin powder.",
      "Add coriander and salt, then allow the filling to cool.",
      "Stuff portions of dough with the filling and roll gently.",
      "Cook on a hot pan with a little oil until both sides are golden."
    ]
  },
  {
    id: 446,
    name: "Chocolate Hazelnut Overnight Oats",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍫",
    description: "Chilled oats mixed with cocoa, milk and crunchy hazelnuts.",
    ingredients: ["Rolled oats", "Milk", "Yogurt", "Cocoa powder", "Hazelnuts", "Banana", "Honey"],
    instructions: [
      "Combine oats, milk, yogurt and cocoa powder.",
      "Mix until the cocoa is evenly distributed.",
      "Refrigerate overnight or until the oats soften.",
      "Slice the banana and chop the hazelnuts.",
      "Top the oats with banana, hazelnuts and honey."
    ]
  },
  {
    id: 447,
    name: "Vegetable Moong Dal Breakfast Soup",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥣",
    description: "A light and warming bowl of yellow moong dal with vegetables and mild spices.",
    ingredients: ["Yellow moong dal", "Carrot", "Tomato", "Spinach", "Ginger", "Turmeric", "Cumin", "Salt"],
    instructions: [
      "Rinse the moong dal thoroughly.",
      "Add dal, chopped carrot, tomato and turmeric to a pot with water.",
      "Cook until the dal becomes soft.",
      "Add ginger, spinach and cumin.",
      "Simmer for a few more minutes.",
      "Adjust salt and serve warm."
    ]
  },
  {
    id: 448,
    name: "Mediterranean Paneer Pita Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🥙",
    description: "A colourful bowl with paneer, chickpeas, fresh vegetables and toasted pita pieces.",
    ingredients: ["Paneer", "Boiled chickpeas", "Pita bread", "Cucumber", "Tomato", "Lettuce", "Yogurt", "Lemon juice", "Black pepper"],
    instructions: [
      "Cut paneer into cubes and lightly sauté until golden.",
      "Toast the pita bread and cut it into small pieces.",
      "Chop cucumber, tomato and lettuce.",
      "Mix yogurt, lemon juice and black pepper for the dressing.",
      "Arrange chickpeas, paneer and vegetables in a bowl.",
      "Add pita pieces and drizzle with the dressing."
    ]
  },
  {
    id: 449,
    name: "Roasted Beetroot Hummus Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A colourful whole wheat wrap filled with beetroot hummus and crunchy vegetables.",
    ingredients: ["Whole wheat tortilla", "Boiled chickpeas", "Beetroot", "Tahini", "Lemon juice", "Garlic", "Cucumber", "Carrot", "Salt"],
    instructions: [
      "Roast or steam the beetroot until tender.",
      "Blend beetroot, chickpeas, tahini, lemon juice and garlic until smooth.",
      "Season the hummus with salt.",
      "Spread the hummus over the tortilla.",
      "Add sliced cucumber and grated carrot.",
      "Roll tightly and cut before serving."
    ]
  },
  {
    id: 450,
    name: "Creamy Peas Spinach Couscous",
    category: "Lunch",
    time: "20 min",
    emoji: "🥬",
    description: "Fluffy couscous combined with green peas and spinach in a mild creamy sauce.",
    ingredients: ["Couscous", "Green peas", "Spinach", "Milk", "Garlic", "Cheese", "Black pepper", "Salt"],
    instructions: [
      "Prepare couscous according to the packet instructions.",
      "Sauté garlic in a pan.",
      "Add green peas and cook until tender.",
      "Add chopped spinach and stir until wilted.",
      "Pour in milk and add cheese, pepper and salt.",
      "Fold in couscous and mix until evenly coated."
    ]
  },
  {
    id: 451,
    name: "Tomato Coconut Paneer Curry",
    category: "Dinner",
    time: "25 min",
    emoji: "🍅",
    description: "Paneer cubes simmered in a smooth tomato and coconut-based curry.",
    ingredients: ["Paneer", "Tomatoes", "Coconut milk", "Onion", "Ginger", "Garlic", "Turmeric", "Coriander powder", "Salt"],
    instructions: [
      "Chop the onion and tomatoes.",
      "Sauté onion, ginger and garlic in a pan.",
      "Add tomatoes, turmeric and coriander powder.",
      "Cook until the tomatoes soften, then blend into a smooth sauce.",
      "Return the sauce to the pan and add coconut milk.",
      "Add paneer cubes and simmer gently before serving."
    ]
  },
  {
    id: 452,
    name: "Vegetable Barley Paneer Pilaf",
    category: "Dinner",
    time: "30 min",
    emoji: "🍚",
    description: "A wholesome one-pot meal made with barley, paneer and mixed vegetables.",
    ingredients: ["Pearl barley", "Paneer", "Carrot", "Green peas", "Beans", "Onion", "Cumin", "Garam masala", "Salt"],
    instructions: [
      "Rinse the barley and soak briefly if needed.",
      "Heat oil in a pot and sauté onion with cumin.",
      "Add carrot, beans and green peas.",
      "Stir in barley, garam masala and water.",
      "Cover and cook until the barley is tender, adding water if needed.",
      "Add paneer cubes near the end and mix gently."
    ]
  },
  {
    id: 453,
    name: "Baked Vegetable Polenta Squares",
    category: "Dinner",
    time: "30 min",
    emoji: "🌽",
    description: "Soft cornmeal squares mixed with vegetables and baked with a light cheese topping.",
    ingredients: ["Cornmeal", "Milk", "Capsicum", "Spinach", "Sweet corn", "Cheese", "Oregano", "Salt"],
    instructions: [
      "Cook cornmeal with milk and water, stirring until thick.",
      "Chop capsicum and spinach finely.",
      "Mix the vegetables, sweet corn, oregano and salt into the cooked cornmeal.",
      "Spread the mixture evenly in a greased baking dish.",
      "Sprinkle cheese over the top.",
      "Bake at 190°C until set and lightly golden, then cool slightly before cutting into squares."
    ]
  },
  {
    id: 454,
    name: "Crispy Baked Cauliflower Chickpea Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🥦",
    description: "Small cauliflower and chickpea bites seasoned with herbs and baked until crisp.",
    ingredients: ["Cauliflower", "Boiled chickpeas", "Breadcrumbs", "Cornflour", "Garlic powder", "Paprika", "Black pepper", "Salt"],
    instructions: [
      "Steam the cauliflower until just tender and chop finely.",
      "Mash the chickpeas in a mixing bowl.",
      "Add cauliflower, breadcrumbs, cornflour and seasonings.",
      "Mix well and shape into small bites.",
      "Arrange on a lined baking tray and brush lightly with oil.",
      "Bake at 190°C until golden, turning once."
    ]
  },
  {
    id: 455,
    name: "Cinnamon Pear Yogurt Parfait",
    category: "Snack",
    time: "10 min",
    emoji: "🍐",
    description: "Layers of creamy yogurt, fresh pear, crunchy oats and a hint of cinnamon.",
    ingredients: ["Plain yogurt", "Pear", "Rolled oats", "Walnuts", "Cinnamon powder", "Honey"],
    instructions: [
      "Wash and dice the pear.",
      "Lightly toast the oats in a dry pan.",
      "Add a layer of yogurt to a glass.",
      "Top with pear pieces and toasted oats.",
      "Repeat the layers and finish with walnuts, cinnamon and honey."
    ]
  },
  {
    id: 456,
    name: "Savory Sesame Makhana Mix",
    category: "Snack",
    time: "10 min",
    emoji: "🥜",
    description: "Crunchy roasted makhana tossed with sesame seeds and mild spices.",
    ingredients: ["Makhana", "Sesame seeds", "Peanuts", "Curry leaves", "Turmeric", "Black pepper", "Salt", "Ghee"],
    instructions: [
      "Heat ghee in a wide pan.",
      "Roast the makhana on low heat until crisp.",
      "Add peanuts and sesame seeds.",
      "Stir in curry leaves, turmeric, pepper and salt.",
      "Mix well and allow the snack to cool before storing."
    ]
  },
    {
    id: 457,
    name: "Carrot Ginger Savoury Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥕",
    description: "Soft savoury pancakes made with grated carrots, fresh ginger and whole wheat flour.",
    ingredients: ["Whole wheat flour", "Carrot", "Yogurt", "Ginger", "Coriander", "Cumin powder", "Salt", "Oil"],
    instructions: [
      "Add whole wheat flour and yogurt to a mixing bowl.",
      "Mix in grated carrot, ginger, coriander and cumin powder.",
      "Add water gradually to make a smooth batter.",
      "Heat a lightly greased pan.",
      "Pour a small portion of batter and spread gently.",
      "Cook both sides until golden and serve warm."
    ]
  },
  {
    id: 458,
    name: "Pineapple Coconut Breakfast Porridge",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍍",
    description: "Creamy oats cooked with coconut milk and topped with juicy pineapple.",
    ingredients: ["Rolled oats", "Coconut milk", "Pineapple", "Chia seeds", "Almonds", "Cardamom powder", "Honey"],
    instructions: [
      "Add oats and coconut milk to a saucepan.",
      "Cook over low heat until the oats soften.",
      "Stir in chia seeds and cardamom.",
      "Cut pineapple into small pieces.",
      "Transfer the porridge to a bowl.",
      "Top with pineapple, almonds and honey."
    ]
  },
  {
    id: 459,
    name: "Paneer Vegetable Breakfast Muffins",
    category: "Breakfast",
    time: "25 min",
    emoji: "🧁",
    description: "Small savoury baked muffins filled with paneer and colourful vegetables.",
    ingredients: ["Paneer", "Whole wheat flour", "Yogurt", "Carrot", "Capsicum", "Sweet corn", "Baking powder", "Black pepper", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Mix whole wheat flour, baking powder, salt and pepper.",
      "Add yogurt and enough water to form a thick batter.",
      "Fold in crumbled paneer and chopped vegetables.",
      "Divide the mixture into lightly greased muffin cups.",
      "Bake until the muffins are set and lightly golden."
    ]
  },
  {
    id: 460,
    name: "Lemon Herb White Bean Salad",
    category: "Lunch",
    time: "15 min",
    emoji: "🍋",
    description: "A refreshing salad of white beans, cucumber and herbs with a bright lemon dressing.",
    ingredients: ["Boiled white beans", "Cucumber", "Tomato", "Red onion", "Parsley", "Lemon juice", "Olive oil", "Black pepper", "Salt"],
    instructions: [
      "Drain and rinse the cooked white beans.",
      "Chop cucumber, tomato and red onion.",
      "Combine the beans and vegetables in a bowl.",
      "Add chopped parsley.",
      "Whisk lemon juice, olive oil, pepper and salt.",
      "Pour the dressing over the salad and toss gently."
    ]
  },
  {
    id: 461,
    name: "Roasted Pumpkin Paneer Sandwich",
    category: "Lunch",
    time: "20 min",
    emoji: "🎃",
    description: "Toasted bread filled with roasted pumpkin, crumbled paneer and fresh herbs.",
    ingredients: ["Whole wheat bread", "Pumpkin", "Paneer", "Yogurt", "Coriander", "Black pepper", "Cumin powder", "Salt"],
    instructions: [
      "Dice the pumpkin and roast until tender.",
      "Mash the roasted pumpkin lightly.",
      "Mix with crumbled paneer, yogurt and coriander.",
      "Season with cumin, pepper and salt.",
      "Spread the filling between bread slices.",
      "Toast until crisp on both sides."
    ]
  },
  {
    id: 462,
    name: "Broccoli Chickpea Couscous Salad",
    category: "Lunch",
    time: "20 min",
    emoji: "🥦",
    description: "Fluffy couscous tossed with broccoli, chickpeas and a lemon herb dressing.",
    ingredients: ["Couscous", "Boiled chickpeas", "Broccoli", "Cherry tomatoes", "Cucumber", "Lemon juice", "Olive oil", "Oregano", "Salt"],
    instructions: [
      "Prepare couscous according to the packet instructions.",
      "Steam broccoli until tender but still firm.",
      "Chop cucumber and cherry tomatoes.",
      "Combine couscous, chickpeas and vegetables in a bowl.",
      "Add lemon juice, olive oil, oregano and salt.",
      "Toss gently and serve."
    ]
  },
  {
    id: 463,
    name: "Spinach Corn Coconut Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🥥",
    description: "Aromatic rice cooked with spinach, sweet corn and creamy coconut milk.",
    ingredients: ["Rice", "Spinach", "Sweet corn", "Coconut milk", "Onion", "Garlic", "Cumin", "Salt"],
    instructions: [
      "Rinse the rice and set aside.",
      "Sauté chopped onion and garlic in a pot.",
      "Add sweet corn, chopped spinach and cumin.",
      "Stir in rice, coconut milk and water.",
      "Add salt and cook covered until the rice is tender.",
      "Fluff gently before serving."
    ]
  },
  {
    id: 464,
    name: "Vegetable Soya Chunk Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🍛",
    description: "Soya chunks and mixed vegetables simmered in a gently spiced tomato gravy.",
    ingredients: ["Soya chunks", "Carrot", "Green peas", "Beans", "Tomato puree", "Onion", "Ginger garlic paste", "Turmeric", "Garam masala", "Salt"],
    instructions: [
      "Soak soya chunks in hot water until soft, then drain and rinse.",
      "Heat oil in a pan and sauté onion and ginger garlic paste.",
      "Add tomato puree, turmeric and garam masala.",
      "Cook until the masala thickens.",
      "Add vegetables, soya chunks and a little water.",
      "Cover and simmer until the vegetables are tender."
    ]
  },
  {
    id: 465,
    name: "Creamy Carrot Peas Pasta",
    category: "Dinner",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta coated in a smooth carrot sauce with green peas and mild seasoning.",
    ingredients: ["Pasta", "Carrot", "Green peas", "Milk", "Garlic", "Cheese", "Black pepper", "Salt"],
    instructions: [
      "Cook the pasta until tender and drain.",
      "Boil the carrot until soft and blend into a smooth puree.",
      "Sauté garlic in a pan and add green peas.",
      "Stir in carrot puree and milk.",
      "Add cheese, pepper and salt.",
      "Mix in the pasta and cook briefly until coated."
    ]
  },
  {
    id: 466,
    name: "Baked Sweet Corn Paneer Nuggets",
    category: "Snack",
    time: "25 min",
    emoji: "🌽",
    description: "Golden baked nuggets combining sweet corn, paneer and mild spices.",
    ingredients: ["Sweet corn", "Paneer", "Potato", "Breadcrumbs", "Cornflour", "Cumin powder", "Black pepper", "Salt"],
    instructions: [
      "Boil and mash the potato.",
      "Crush the sweet corn lightly.",
      "Mix corn, mashed potato and crumbled paneer.",
      "Add cornflour, cumin, pepper and salt.",
      "Shape into small nuggets and coat with breadcrumbs.",
      "Bake at 190°C until golden, turning once."
    ]
  },
  {
    id: 467,
    name: "Cocoa Almond Date Yogurt Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🍫",
    description: "Small chilled yogurt bites with dates, cocoa and crunchy almonds.",
    ingredients: ["Thick yogurt", "Dates", "Cocoa powder", "Almonds", "Rolled oats", "Honey"],
    instructions: [
      "Finely chop the dates and almonds.",
      "Mix yogurt with cocoa powder and honey.",
      "Fold in dates, almonds and rolled oats.",
      "Spoon small portions onto a lined tray.",
      "Freeze until firm.",
      "Serve chilled."
    ]
  },
  {
    id: 468,
    name: "Spiced Roasted Green Peas",
    category: "Snack",
    time: "20 min",
    emoji: "🫛",
    description: "Crunchy green peas roasted with cumin, paprika and a little lemon.",
    ingredients: ["Green peas", "Olive oil", "Cumin powder", "Paprika", "Garlic powder", "Lemon zest", "Salt"],
    instructions: [
      "Preheat the oven to 190°C.",
      "If using frozen peas, thaw and pat them dry.",
      "Toss the peas with olive oil and all the seasonings.",
      "Spread them in a single layer on a baking tray.",
      "Roast until lightly crisp, stirring once.",
      "Cool slightly before serving."
    ]
  },
    {
    id: 469,
    name: "Ragi Apple Breakfast Pancakes",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Soft ragi pancakes naturally sweetened with grated apple and cinnamon.",
    ingredients: ["Ragi flour", "Whole wheat flour", "Apple", "Milk", "Cinnamon powder", "Baking powder", "Honey", "Oil"],
    instructions: [
      "Combine ragi flour, whole wheat flour and baking powder.",
      "Add grated apple, cinnamon and milk.",
      "Mix into a smooth pancake batter.",
      "Heat a lightly greased pan.",
      "Pour small portions of batter and cook both sides.",
      "Serve warm with a little honey."
    ]
  },
  {
    id: 470,
    name: "Savoury Paneer Vegetable Oats",
    category: "Breakfast",
    time: "15 min",
    emoji: "🥣",
    description: "A warm bowl of oats cooked with paneer, peas and fresh vegetables.",
    ingredients: ["Rolled oats", "Paneer", "Carrot", "Green peas", "Onion", "Cumin seeds", "Turmeric", "Salt"],
    instructions: [
      "Heat a little oil in a saucepan and add cumin seeds.",
      "Add chopped onion, carrot and green peas.",
      "Cook until the vegetables begin to soften.",
      "Add oats, turmeric and water.",
      "Simmer until the oats become creamy.",
      "Stir in crumbled paneer and salt before serving."
    ]
  },
  {
    id: 471,
    name: "Mango Saffron Yogurt Parfait",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥭",
    description: "Creamy yogurt layered with ripe mango, saffron and crunchy pistachios.",
    ingredients: ["Thick yogurt", "Mango", "Pistachios", "Chia seeds", "Saffron strands", "Milk", "Honey"],
    instructions: [
      "Soak saffron strands in a spoonful of warm milk.",
      "Mix the saffron milk into the yogurt.",
      "Peel and dice the mango.",
      "Layer yogurt and mango in a serving glass.",
      "Sprinkle chia seeds and chopped pistachios on top.",
      "Add honey if desired and serve chilled."
    ]
  },
  {
    id: 472,
    name: "Roasted Vegetable Pesto Pasta Salad",
    category: "Lunch",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta tossed with roasted vegetables and a fresh basil pesto dressing.",
    ingredients: ["Pasta", "Zucchini", "Capsicum", "Cherry tomatoes", "Basil leaves", "Walnuts", "Olive oil", "Lemon juice", "Salt"],
    instructions: [
      "Cook the pasta according to the packet instructions and drain.",
      "Chop zucchini and capsicum into small pieces.",
      "Roast the vegetables and cherry tomatoes until tender.",
      "Blend basil, walnuts, olive oil and lemon juice into a pesto.",
      "Combine pasta, roasted vegetables and pesto.",
      "Mix gently and serve warm or chilled."
    ]
  },
  {
    id: 473,
    name: "Black Bean Paneer Quesadilla",
    category: "Lunch",
    time: "20 min",
    emoji: "🌮",
    description: "A toasted tortilla filled with black beans, paneer and melted cheese.",
    ingredients: ["Whole wheat tortillas", "Boiled black beans", "Paneer", "Capsicum", "Onion", "Cheese", "Cumin powder", "Salt"],
    instructions: [
      "Mash the black beans lightly.",
      "Crumble the paneer and chop the vegetables.",
      "Mix beans, paneer, capsicum, onion and cumin powder.",
      "Spread the filling over one half of each tortilla.",
      "Add cheese and fold the tortilla.",
      "Toast on a pan until crisp and the cheese melts."
    ]
  },
  {
    id: 474,
    name: "Lemon Dill Chickpea Rice Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🍋",
    description: "A fresh rice bowl with chickpeas, cucumber and a light lemon herb dressing.",
    ingredients: ["Cooked rice", "Boiled chickpeas", "Cucumber", "Tomato", "Dill leaves", "Lemon juice", "Olive oil", "Black pepper", "Salt"],
    instructions: [
      "Place cooked rice in a large bowl.",
      "Drain and rinse the chickpeas.",
      "Chop cucumber and tomato.",
      "Add chickpeas and vegetables to the rice.",
      "Mix lemon juice, olive oil, dill, pepper and salt.",
      "Pour the dressing over the bowl and toss gently."
    ]
  },
  {
    id: 475,
    name: "Creamy Spinach White Bean Curry",
    category: "Dinner",
    time: "25 min",
    emoji: "🥬",
    description: "White beans simmered with spinach in a smooth and mildly spiced curry.",
    ingredients: ["Boiled white beans", "Spinach", "Tomato", "Onion", "Garlic", "Coconut milk", "Cumin", "Turmeric", "Salt"],
    instructions: [
      "Heat oil in a pan and sauté chopped onion and garlic.",
      "Add chopped tomato, cumin and turmeric.",
      "Cook until the tomato softens.",
      "Add white beans and coconut milk.",
      "Stir in chopped spinach and simmer until wilted.",
      "Adjust salt and serve with rice or roti."
    ]
  },
  {
    id: 476,
    name: "Vegetable Stuffed Sweet Potato Boats",
    category: "Dinner",
    time: "30 min",
    emoji: "🍠",
    description: "Baked sweet potatoes filled with spiced vegetables, beans and a little cheese.",
    ingredients: ["Sweet potatoes", "Boiled kidney beans", "Sweet corn", "Capsicum", "Tomato", "Cheese", "Cumin powder", "Paprika", "Salt"],
    instructions: [
      "Bake sweet potatoes until soft.",
      "Allow them to cool slightly and cut them lengthwise.",
      "Scoop out a little of the centre, leaving the skins intact.",
      "Mix the scooped potato with kidney beans, corn, capsicum and tomato.",
      "Season with cumin, paprika and salt.",
      "Fill the sweet potato halves, sprinkle cheese and bake until warmed through."
    ]
  },
  {
    id: 477,
    name: "Mushroom Barley Vegetable Stew",
    category: "Dinner",
    time: "35 min",
    emoji: "🍲",
    description: "A hearty stew with mushrooms, barley and vegetables in a savoury broth.",
    ingredients: ["Pearl barley", "Mushrooms", "Carrot", "Celery", "Green peas", "Onion", "Garlic", "Vegetable stock", "Black pepper", "Salt"],
    instructions: [
      "Rinse the barley thoroughly.",
      "Sauté onion, garlic and sliced mushrooms in a pot.",
      "Add carrot, celery and green peas.",
      "Stir in barley and vegetable stock.",
      "Cover and simmer until the barley is tender.",
      "Season with black pepper and salt before serving."
    ]
  },
  {
    id: 478,
    name: "Baked Herbed Carrot Paneer Fingers",
    category: "Snack",
    time: "25 min",
    emoji: "🥕",
    description: "Oven-baked carrot and paneer fingers seasoned with herbs and mild spices.",
    ingredients: ["Carrot", "Paneer", "Oats flour", "Breadcrumbs", "Oregano", "Black pepper", "Cornflour", "Salt"],
    instructions: [
      "Grate the carrot and crumble the paneer.",
      "Mix with oats flour, cornflour and seasonings.",
      "Shape the mixture into short fingers.",
      "Coat lightly with breadcrumbs.",
      "Arrange on a lined baking tray and brush with a little oil.",
      "Bake at 190°C until firm and golden."
    ]
  },
  {
    id: 479,
    name: "Crispy Baked Lentil Rice Crackers",
    category: "Snack",
    time: "25 min",
    emoji: "🍘",
    description: "Thin savoury crackers made with cooked lentils, rice flour and aromatic spices.",
    ingredients: ["Cooked yellow lentils", "Rice flour", "Sesame seeds", "Cumin seeds", "Turmeric", "Chilli powder", "Salt", "Oil"],
    instructions: [
      "Mash the cooked lentils into a smooth mixture.",
      "Add rice flour, sesame seeds, cumin and spices.",
      "Mix into a firm dough, adding water only if needed.",
      "Roll the dough into a thin sheet between two baking papers.",
      "Cut into small cracker shapes and arrange on a tray.",
      "Bake at 180°C until dry and crisp."
    ]
  },
  {
    id: 480,
    name: "Frozen Strawberry Banana Yogurt Cups",
    category: "Snack",
    time: "15 min",
    emoji: "🍓",
    description: "Small frozen yogurt cups topped with strawberries, banana and crunchy nuts.",
    ingredients: ["Thick yogurt", "Strawberries", "Banana", "Almonds", "Honey", "Chia seeds"],
    instructions: [
      "Mix yogurt with honey and chia seeds.",
      "Slice the strawberries and banana.",
      "Spoon yogurt into small silicone cups or paper liners.",
      "Arrange the fruit and chopped almonds on top.",
      "Freeze until firm.",
      "Allow to soften slightly before serving."
    ]
  },
    {
    id: 481,
    name: "Vegetable Besan Breakfast Muffins",
    category: "Breakfast",
    time: "25 min",
    emoji: "🧁",
    description: "Savoury baked muffins made with gram flour, spinach and colourful vegetables.",
    ingredients: ["Besan", "Yogurt", "Spinach", "Carrot", "Capsicum", "Cumin powder", "Baking soda", "Salt", "Oil"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Mix besan, yogurt, cumin powder and salt.",
      "Add chopped spinach, grated carrot and capsicum.",
      "Stir in a little water to make a thick batter.",
      "Add baking soda and mix gently.",
      "Pour into greased muffin cups and bake until firm."
    ]
  },
  {
    id: 482,
    name: "Coconut Banana Millet Porridge",
    category: "Breakfast",
    time: "20 min",
    emoji: "🍌",
    description: "A creamy millet breakfast bowl with banana, coconut and a hint of cardamom.",
    ingredients: ["Foxtail millet", "Milk", "Coconut milk", "Banana", "Grated coconut", "Cardamom powder", "Almonds"],
    instructions: [
      "Rinse the millet thoroughly.",
      "Add millet and milk to a saucepan.",
      "Cook on low heat until the millet becomes soft.",
      "Stir in coconut milk and cardamom.",
      "Slice the banana and chop the almonds.",
      "Serve topped with banana, coconut and almonds."
    ]
  },
  {
    id: 483,
    name: "Tomato Basil Cottage Cheese Toast",
    category: "Breakfast",
    time: "15 min",
    emoji: "🍅",
    description: "Crunchy toast topped with cottage cheese, fresh tomatoes and fragrant basil.",
    ingredients: ["Whole wheat bread", "Cottage cheese", "Tomato", "Basil leaves", "Olive oil", "Black pepper", "Oregano", "Salt"],
    instructions: [
      "Toast the bread slices until crisp.",
      "Spread cottage cheese over each slice.",
      "Wash and slice the tomatoes.",
      "Arrange tomato slices over the cottage cheese.",
      "Add basil, oregano, black pepper and salt.",
      "Finish with a little olive oil and serve."
    ]
  },
  {
    id: 484,
    name: "Roasted Chickpea Vegetable Couscous",
    category: "Lunch",
    time: "25 min",
    emoji: "🥗",
    description: "A colourful couscous bowl with crunchy roasted chickpeas and fresh vegetables.",
    ingredients: ["Couscous", "Boiled chickpeas", "Zucchini", "Carrot", "Capsicum", "Lemon juice", "Olive oil", "Paprika", "Salt"],
    instructions: [
      "Prepare couscous according to the packet instructions.",
      "Toss chickpeas with olive oil, paprika and salt.",
      "Roast the chickpeas until lightly crisp.",
      "Chop zucchini, carrot and capsicum.",
      "Lightly sauté the vegetables until tender.",
      "Combine couscous, vegetables and chickpeas with lemon juice."
    ]
  },
  {
    id: 485,
    name: "Creamy Cucumber Paneer Pasta Salad",
    category: "Lunch",
    time: "20 min",
    emoji: "🥒",
    description: "A chilled pasta salad with cucumber, paneer and a refreshing yogurt dressing.",
    ingredients: ["Pasta", "Paneer", "Cucumber", "Sweet corn", "Yogurt", "Lemon juice", "Dill leaves", "Black pepper", "Salt"],
    instructions: [
      "Cook pasta until tender and rinse under cool water.",
      "Cut paneer and cucumber into small cubes.",
      "Add sweet corn to a mixing bowl.",
      "Mix yogurt, lemon juice, dill, pepper and salt.",
      "Combine pasta, paneer, cucumber and corn.",
      "Pour over the dressing, mix and chill before serving."
    ]
  },
  {
    id: 486,
    name: "Spinach Lentil Stuffed Bell Peppers",
    category: "Lunch",
    time: "30 min",
    emoji: "🫑",
    description: "Bell peppers filled with seasoned lentils, spinach and rice.",
    ingredients: ["Bell peppers", "Cooked lentils", "Cooked rice", "Spinach", "Tomato", "Onion", "Cumin powder", "Cheese", "Salt"],
    instructions: [
      "Preheat the oven to 190°C.",
      "Cut the tops off the bell peppers and remove the seeds.",
      "Sauté onion, tomato and spinach in a pan.",
      "Add cooked lentils, rice, cumin and salt.",
      "Fill the peppers with the mixture and place them in a baking dish.",
      "Add cheese on top and bake until the peppers soften."
    ]
  },
  {
    id: 487,
    name: "Pumpkin Chickpea Coconut Stew",
    category: "Dinner",
    time: "30 min",
    emoji: "🎃",
    description: "Tender pumpkin and chickpeas simmered in a gently spiced coconut broth.",
    ingredients: ["Pumpkin", "Boiled chickpeas", "Coconut milk", "Tomato", "Onion", "Ginger", "Cumin", "Turmeric", "Salt"],
    instructions: [
      "Peel and dice the pumpkin.",
      "Sauté onion and ginger in a pot.",
      "Add chopped tomato, cumin and turmeric.",
      "Stir in pumpkin, chickpeas and a little water.",
      "Cover and cook until the pumpkin becomes tender.",
      "Add coconut milk and simmer gently before serving."
    ]
  },
  {
    id: 488,
    name: "Lemon Garlic Paneer Vegetable Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🍋",
    description: "A bright and savoury rice dish with paneer, vegetables and lemon garlic seasoning.",
    ingredients: ["Cooked rice", "Paneer", "Carrot", "Green beans", "Capsicum", "Garlic", "Lemon juice", "Black pepper", "Salt"],
    instructions: [
      "Cut paneer into small cubes.",
      "Chop the vegetables into bite-sized pieces.",
      "Sauté garlic in a pan with a little oil.",
      "Add carrot, beans and capsicum and cook until tender.",
      "Add paneer and cooked rice.",
      "Season with lemon juice, black pepper and salt, then mix gently."
    ]
  },
  {
    id: 489,
    name: "Creamy Cauliflower Pea Pasta Bake",
    category: "Dinner",
    time: "30 min",
    emoji: "🥦",
    description: "Pasta baked with cauliflower, green peas and a smooth homemade white sauce.",
    ingredients: ["Pasta", "Cauliflower", "Green peas", "Milk", "Whole wheat flour", "Cheese", "Black pepper", "Oregano", "Salt"],
    instructions: [
      "Cook pasta until just tender and drain.",
      "Steam cauliflower florets and green peas.",
      "Heat a little oil and stir in whole wheat flour.",
      "Gradually add milk while stirring to make a smooth sauce.",
      "Add cheese, pepper, oregano and salt.",
      "Mix with pasta and vegetables, transfer to a baking dish and bake at 180°C until lightly golden."
    ]
  },
  {
    id: 490,
    name: "Baked Zucchini Paneer Fritters",
    category: "Snack",
    time: "25 min",
    emoji: "🥒",
    description: "Golden oven-baked fritters made with grated zucchini, paneer and herbs.",
    ingredients: ["Zucchini", "Paneer", "Besan", "Breadcrumbs", "Coriander", "Garlic powder", "Black pepper", "Salt"],
    instructions: [
      "Grate the zucchini and squeeze out excess moisture.",
      "Crumble the paneer into a bowl.",
      "Mix zucchini, paneer, besan and seasonings.",
      "Shape into small flat fritters.",
      "Coat lightly with breadcrumbs and place on a lined baking tray.",
      "Brush with a little oil and bake at 190°C until golden."
    ]
  },
  {
    id: 491,
    name: "Peanut Sesame Banana Bites",
    category: "Snack",
    time: "10 min",
    emoji: "🥜",
    description: "Small banana rounds topped with peanut butter, sesame seeds and chopped nuts.",
    ingredients: ["Banana", "Peanut butter", "Sesame seeds", "Chopped peanuts", "Cinnamon powder"],
    instructions: [
      "Peel the banana and cut it into thick rounds.",
      "Spread a little peanut butter over each round.",
      "Sprinkle sesame seeds and chopped peanuts.",
      "Add a light dusting of cinnamon.",
      "Arrange on a plate and serve immediately."
    ]
  },
  {
    id: 492,
    name: "Roasted Tomato Hummus Vegetable Cups",
    category: "Snack",
    time: "20 min",
    emoji: "🍅",
    description: "Fresh cucumber cups filled with hummus and flavourful roasted tomatoes.",
    ingredients: ["Cucumber", "Cherry tomatoes", "Boiled chickpeas", "Tahini", "Lemon juice", "Garlic", "Olive oil", "Paprika", "Salt"],
    instructions: [
      "Roast cherry tomatoes with olive oil and paprika until soft.",
      "Blend chickpeas, tahini, lemon juice and garlic into a smooth hummus.",
      "Cut cucumber into thick rounds.",
      "Scoop out a little from the centre of each round.",
      "Fill the cucumber cups with hummus.",
      "Top with roasted tomatoes and serve."
    ]
  },
    {
    id: 493,
    name: "Blueberry Ragi Breakfast Porridge",
    category: "Breakfast",
    time: "15 min",
    emoji: "🫐",
    description: "A creamy ragi porridge topped with blueberries, almonds and a touch of cinnamon.",
    ingredients: ["Ragi flour", "Milk", "Blueberries", "Almonds", "Cinnamon powder", "Honey", "Chia seeds"],
    instructions: [
      "Mix ragi flour with a little cold milk to make a smooth paste.",
      "Heat the remaining milk in a saucepan.",
      "Add the ragi paste gradually while stirring.",
      "Cook until thick and creamy.",
      "Transfer to a bowl and top with blueberries, almonds and chia seeds.",
      "Add honey and cinnamon before serving."
    ]
  },
  {
    id: 494,
    name: "Vegetable Paneer Breakfast Poha",
    category: "Breakfast",
    time: "20 min",
    emoji: "🍚",
    description: "A colourful poha breakfast with crumbled paneer, peas and crunchy vegetables.",
    ingredients: ["Flattened rice", "Paneer", "Carrot", "Green peas", "Onion", "Mustard seeds", "Curry leaves", "Turmeric", "Lemon juice", "Salt"],
    instructions: [
      "Rinse the flattened rice briefly and drain.",
      "Heat oil in a pan and add mustard seeds and curry leaves.",
      "Add onion, carrot and green peas.",
      "Stir in turmeric and cook until the vegetables soften.",
      "Add flattened rice, crumbled paneer and salt.",
      "Mix gently and finish with lemon juice."
    ]
  },
  {
    id: 495,
    name: "Kiwi Coconut Chia Breakfast Bowl",
    category: "Breakfast",
    time: "10 min",
    emoji: "🥝",
    description: "A refreshing chia bowl with coconut milk, kiwi and crunchy pumpkin seeds.",
    ingredients: ["Chia seeds", "Coconut milk", "Yogurt", "Kiwi", "Pumpkin seeds", "Honey", "Grated coconut"],
    instructions: [
      "Mix chia seeds with coconut milk and yogurt.",
      "Stir well and refrigerate until the mixture thickens.",
      "Peel and slice the kiwi.",
      "Spoon the chia mixture into a bowl.",
      "Add kiwi, pumpkin seeds and grated coconut.",
      "Drizzle with honey if desired."
    ]
  },
  {
    id: 496,
    name: "Herbed Chickpea Paneer Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A filling whole wheat wrap with chickpeas, paneer and a fresh herb dressing.",
    ingredients: ["Whole wheat tortilla", "Boiled chickpeas", "Paneer", "Lettuce", "Cucumber", "Yogurt", "Mint", "Coriander", "Lemon juice", "Salt"],
    instructions: [
      "Lightly mash the chickpeas.",
      "Crumble the paneer and chop the cucumber.",
      "Mix yogurt with mint, coriander, lemon juice and salt.",
      "Warm the tortilla on a pan.",
      "Add lettuce, chickpeas, paneer and cucumber.",
      "Drizzle with the herb dressing, roll tightly and serve."
    ]
  },
  {
    id: 497,
    name: "Roasted Carrot Lentil Quinoa Bowl",
    category: "Lunch",
    time: "25 min",
    emoji: "🥕",
    description: "A balanced bowl of quinoa, lentils and roasted carrots with a lemon dressing.",
    ingredients: ["Quinoa", "Cooked lentils", "Carrot", "Cucumber", "Parsley", "Olive oil", "Lemon juice", "Cumin powder", "Salt"],
    instructions: [
      "Rinse and cook the quinoa until fluffy.",
      "Cut carrots into small sticks and toss with olive oil and cumin.",
      "Roast the carrots until tender.",
      "Place cooked quinoa and lentils in a bowl.",
      "Add roasted carrots, cucumber and parsley.",
      "Finish with lemon juice and salt."
    ]
  },
  {
    id: 498,
    name: "Creamy Beetroot Chickpea Pasta",
    category: "Lunch",
    time: "25 min",
    emoji: "🍝",
    description: "Pasta coated in a smooth beetroot sauce with chickpeas and mild seasoning.",
    ingredients: ["Pasta", "Beetroot", "Boiled chickpeas", "Yogurt", "Garlic", "Lemon juice", "Black pepper", "Cheese", "Salt"],
    instructions: [
      "Cook pasta according to the packet instructions.",
      "Boil or roast the beetroot until tender.",
      "Blend beetroot with yogurt, garlic and lemon juice.",
      "Heat the sauce gently in a pan.",
      "Add chickpeas, cooked pasta, pepper and salt.",
      "Mix well and finish with grated cheese."
    ]
  },
  {
    id: 499,
    name: "Methi Paneer Coconut Curry",
    category: "Dinner",
    time: "25 min",
    emoji: "🥥",
    description: "Paneer cooked with fresh fenugreek leaves in a mildly spiced coconut gravy.",
    ingredients: ["Paneer", "Fresh methi leaves", "Coconut milk", "Onion", "Tomato", "Ginger garlic paste", "Cumin powder", "Turmeric", "Salt"],
    instructions: [
      "Wash and finely chop the methi leaves.",
      "Sauté chopped onion and ginger garlic paste.",
      "Add tomato, cumin and turmeric.",
      "Cook until the tomato softens.",
      "Add methi leaves and coconut milk.",
      "Stir in paneer cubes and simmer gently until heated through."
    ]
  },
  {
    id: 500,
    name: "Vegetable Rajma Coconut Rice",
    category: "Dinner",
    time: "25 min",
    emoji: "🍛",
    description: "A comforting rice dish with kidney beans, vegetables and a gentle coconut flavour.",
    ingredients: ["Cooked rice", "Boiled kidney beans", "Coconut milk", "Carrot", "Green peas", "Onion", "Cumin", "Black pepper", "Salt"],
    instructions: [
      "Heat oil in a pan and sauté chopped onion.",
      "Add carrot and green peas and cook until tender.",
      "Stir in kidney beans and cumin.",
      "Add coconut milk and simmer briefly.",
      "Fold in cooked rice and season with pepper and salt.",
      "Mix gently and serve warm."
    ]
  },
  {
    id: 501,
    name: "Baked Spinach Paneer Lasagna Rolls",
    category: "Dinner",
    time: "35 min",
    emoji: "🍝",
    description: "Pasta sheets rolled around a spinach and paneer filling with tomato sauce.",
    ingredients: ["Lasagna sheets", "Paneer", "Spinach", "Tomato puree", "Onion", "Garlic", "Mozzarella cheese", "Oregano", "Salt"],
    instructions: [
      "Cook the lasagna sheets according to the packet instructions.",
      "Sauté onion, garlic and spinach in a pan.",
      "Add crumbled paneer and salt to the spinach mixture.",
      "Spread the filling over each lasagna sheet and roll carefully.",
      "Place the rolls in a baking dish with tomato puree.",
      "Top with mozzarella and oregano, then bake at 180°C until the cheese melts."
    ]
  },
  {
    id: 502,
    name: "Baked Sweet Potato Sesame Patties",
    category: "Snack",
    time: "25 min",
    emoji: "🍠",
    description: "Soft sweet potato patties coated with sesame seeds and baked until golden.",
    ingredients: ["Sweet potato", "Oats flour", "Sesame seeds", "Coriander", "Cumin powder", "Lemon juice", "Black pepper", "Salt"],
    instructions: [
      "Boil or bake the sweet potato until tender.",
      "Peel and mash it in a bowl.",
      "Add oats flour, coriander, cumin and lemon juice.",
      "Season with black pepper and salt.",
      "Shape into small patties and coat with sesame seeds.",
      "Bake at 190°C until lightly golden, turning once."
    ]
  },
  {
    id: 503,
    name: "Crispy Roasted Coconut Chickpeas",
    category: "Snack",
    time: "20 min",
    emoji: "🥥",
    description: "Crunchy roasted chickpeas tossed with coconut and aromatic spices.",
    ingredients: ["Boiled chickpeas", "Grated coconut", "Olive oil", "Cumin powder", "Paprika", "Garlic powder", "Salt"],
    instructions: [
      "Drain and pat the chickpeas dry.",
      "Toss them with olive oil, cumin, paprika and garlic powder.",
      "Spread the chickpeas on a baking tray.",
      "Roast at 200°C until lightly crisp.",
      "Add grated coconut during the final few minutes.",
      "Cool slightly before serving."
    ]
  },
  {
    id: 504,
    name: "Apple Cinnamon Cottage Cheese Cups",
    category: "Snack",
    time: "10 min",
    emoji: "🍎",
    description: "Creamy cottage cheese topped with warm cinnamon apples and crunchy walnuts.",
    ingredients: ["Cottage cheese", "Apple", "Walnuts", "Cinnamon powder", "Honey", "Rolled oats"],
    instructions: [
      "Dice the apple into small pieces.",
      "Cook the apple in a pan with cinnamon and a little water until softened.",
      "Spoon cottage cheese into small serving cups.",
      "Add the warm cinnamon apple mixture.",
      "Sprinkle with chopped walnuts and toasted oats.",
      "Finish with a little honey and serve."
    ]
  },
    {
    id: 505,
    name: "Spinach Mushroom Breakfast Quesadilla",
    category: "Breakfast",
    time: "20 min",
    emoji: "🌮",
    description: "A crispy tortilla filled with sautéed mushrooms, spinach and melted cheese.",
    ingredients: ["Whole wheat tortilla", "Mushrooms", "Spinach", "Cheese", "Garlic", "Black pepper", "Oregano", "Salt"],
    instructions: [
      "Slice the mushrooms and chop the spinach.",
      "Sauté garlic and mushrooms in a pan.",
      "Add spinach, pepper and salt and cook until softened.",
      "Place the filling and cheese over half of a tortilla.",
      "Fold the tortilla and toast on both sides.",
      "Cut into wedges and serve warm."
    ]
  },
  {
    id: 506,
    name: "Pear Chia Almond Breakfast Pudding",
    category: "Breakfast",
    time: "10 min",
    emoji: "🍐",
    description: "A creamy chia pudding topped with fresh pear and crunchy almonds.",
    ingredients: ["Chia seeds", "Almond milk", "Yogurt", "Pear", "Almonds", "Cinnamon powder", "Honey"],
    instructions: [
      "Mix chia seeds, almond milk and yogurt.",
      "Stir thoroughly and refrigerate until thick.",
      "Wash and dice the pear.",
      "Spoon the pudding into a serving bowl.",
      "Add pear, chopped almonds and cinnamon.",
      "Drizzle with honey if desired."
    ]
  },
  {
    id: 507,
    name: "Vegetable Rava Breakfast Chilla",
    category: "Breakfast",
    time: "20 min",
    emoji: "🥞",
    description: "Crispy semolina pancakes mixed with grated vegetables and fresh coriander.",
    ingredients: ["Semolina", "Yogurt", "Carrot", "Onion", "Capsicum", "Coriander", "Cumin seeds", "Salt", "Oil"],
    instructions: [
      "Mix semolina and yogurt in a bowl.",
      "Add water gradually and rest the batter for ten minutes.",
      "Stir in grated carrot, onion, capsicum and coriander.",
      "Add cumin seeds and salt.",
      "Spread small portions on a lightly greased pan.",
      "Cook both sides until golden."
    ]
  },
  {
    id: 508,
    name: "Mediterranean Quinoa Chickpea Wrap",
    category: "Lunch",
    time: "20 min",
    emoji: "🌯",
    description: "A wholesome wrap filled with quinoa, chickpeas and crunchy vegetables.",
    ingredients: ["Whole wheat tortilla", "Cooked quinoa", "Boiled chickpeas", "Cucumber", "Tomato", "Lettuce", "Yogurt", "Lemon juice", "Oregano", "Salt"],
    instructions: [
      "Prepare quinoa and allow it to cool slightly.",
      "Drain and rinse the chickpeas.",
      "Chop cucumber and tomato.",
      "Mix yogurt with lemon juice, oregano and salt.",
      "Place lettuce, quinoa, chickpeas and vegetables over the tortilla.",
      "Add dressing, roll tightly and serve."
    ]
  },
  {
    id: 509,
    name: "Creamy Pumpkin White Bean Salad",
    category: "Lunch",
    time: "20 min",
    emoji: "🎃",
    description: "A filling salad with roasted pumpkin, white beans and a smooth yogurt dressing.",
    ingredients: ["Pumpkin", "Boiled white beans", "Spinach", "Yogurt", "Lemon juice", "Pumpkin seeds", "Black pepper", "Salt"],
    instructions: [
      "Dice the pumpkin and roast until tender.",
      "Wash and dry the spinach leaves.",
      "Combine white beans, spinach and roasted pumpkin.",
      "Mix yogurt, lemon juice, pepper and salt.",
      "Pour the dressing over the salad.",
      "Finish with pumpkin seeds and serve."
    ]
  },
  {
    id: 510,
    name: "Garlic Sesame Tofu Noodle Bowl",
    category: "Lunch",
    time: "20 min",
    emoji: "🍜",
    description: "Noodles tossed with tofu and vegetables in a savoury garlic sesame sauce.",
    ingredients: ["Noodles", "Tofu", "Carrot", "Capsicum", "Cabbage", "Garlic", "Soy sauce", "Sesame oil", "Sesame seeds"],
    instructions: [
      "Cook the noodles according to the packet instructions.",
      "Cut tofu into cubes and lightly sauté.",
      "Slice the vegetables into thin strips.",
      "Sauté garlic and vegetables in sesame oil.",
      "Add tofu, noodles and soy sauce.",
      "Toss well and finish with sesame seeds."
    ]
  },
  {
    id: 511,
    name: "Paneer Spinach Tomato Curry",
    category: "Dinner",
    time: "25 min",
    emoji: "🍛",
    description: "Paneer cubes simmered in a smooth spinach and tomato gravy.",
    ingredients: ["Paneer", "Spinach", "Tomatoes", "Onion", "Ginger garlic paste", "Cumin", "Turmeric", "Garam masala", "Salt"],
    instructions: [
      "Blanch spinach briefly and blend into a smooth puree.",
      "Sauté onion and ginger garlic paste in a pan.",
      "Add chopped tomatoes, cumin and turmeric.",
      "Cook until the tomatoes soften.",
      "Add spinach puree, garam masala and salt.",
      "Stir in paneer cubes and simmer gently."
    ]
  },
  {
    id: 512,
    name: "Vegetable Peanut Coconut Curry",
    category: "Dinner",
    time: "30 min",
    emoji: "🥥",
    description: "Mixed vegetables cooked in a creamy coconut and peanut sauce.",
    ingredients: ["Carrot", "Broccoli", "Green beans", "Capsicum", "Coconut milk", "Peanut butter", "Ginger", "Soy sauce", "Lime juice", "Salt"],
    instructions: [
      "Wash and chop all the vegetables.",
      "Sauté grated ginger in a pan.",
      "Add carrot, broccoli and green beans.",
      "Mix coconut milk and peanut butter until smooth.",
      "Pour the sauce over the vegetables and add soy sauce.",
      "Simmer until the vegetables are tender and finish with lime juice."
    ]
  },
  {
    id: 513,
    name: "Baked Tomato Basil Rice Casserole",
    category: "Dinner",
    time: "30 min",
    emoji: "🍅",
    description: "A comforting baked rice dish with tomato sauce, vegetables and fresh basil.",
    ingredients: ["Cooked rice", "Tomato puree", "Capsicum", "Sweet corn", "Onion", "Garlic", "Mozzarella cheese", "Basil leaves", "Oregano", "Salt"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Sauté onion, garlic and capsicum.",
      "Add tomato puree, sweet corn, oregano and salt.",
      "Stir in cooked rice and chopped basil.",
      "Transfer the mixture to a baking dish.",
      "Top with mozzarella and bake until the cheese melts."
    ]
  },
  {
    id: 514,
    name: "Baked Broccoli Oat Cheese Bites",
    category: "Snack",
    time: "25 min",
    emoji: "🥦",
    description: "Small baked bites made with broccoli, oats and cheese.",
    ingredients: ["Broccoli", "Rolled oats", "Cheese", "Yogurt", "Garlic powder", "Black pepper", "Breadcrumbs", "Salt"],
    instructions: [
      "Steam broccoli until tender and chop finely.",
      "Grind the oats into a coarse flour.",
      "Mix broccoli, oats, cheese and yogurt.",
      "Add garlic powder, pepper and salt.",
      "Shape into small bites and coat lightly with breadcrumbs.",
      "Bake at 190°C until golden."
    ]
  },
  {
    id: 515,
    name: "Cinnamon Roasted Banana Walnut Bites",
    category: "Snack",
    time: "15 min",
    emoji: "🍌",
    description: "Warm banana slices roasted with cinnamon and topped with crunchy walnuts.",
    ingredients: ["Banana", "Walnuts", "Cinnamon powder", "Honey", "Rolled oats"],
    instructions: [
      "Preheat the oven to 180°C.",
      "Slice the banana into thick rounds.",
      "Arrange the slices on a lined baking tray.",
      "Sprinkle cinnamon and chopped walnuts over them.",
      "Add a little honey and rolled oats.",
      "Bake briefly until warm and lightly golden."
    ]
  },
  {
    id: 516,
    name: "Lemon Coriander Roasted Makhana",
    category: "Snack",
    time: "10 min",
    emoji: "🍋",
    description: "Crunchy roasted makhana seasoned with coriander, lemon and mild spices.",
    ingredients: ["Makhana", "Ghee", "Coriander powder", "Roasted cumin powder", "Black pepper", "Lemon zest", "Salt"],
    instructions: [
      "Heat ghee in a wide pan.",
      "Add makhana and roast on low heat until crisp.",
      "Sprinkle coriander, cumin, pepper and salt.",
      "Mix until the makhana is evenly coated.",
      "Add lemon zest and toss briefly.",
      "Cool before serving."
    ]
  },
  {
  id: 517,
  name: "Sweet Potato Spinach Breakfast Bowl",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍠",
  description: "A warm breakfast bowl with sweet potato, spinach and creamy yogurt.",
  ingredients: ["1 medium sweet potato, cubed", "1 cup spinach", "1/2 cup plain yogurt", "1 tsp olive oil", "1/4 tsp cumin powder", "Salt and pepper to taste"],
  instructions: ["Cook the sweet potato cubes in a pan with olive oil until tender.", "Add spinach and cook until wilted.", "Season with cumin, salt and pepper.", "Serve warm with plain yogurt."]
},
{
  id: 518,
  name: "Chocolate Banana Chia Pudding",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍫",
  description: "A creamy make-ahead pudding with banana, cocoa and chia seeds.",
  ingredients: ["2 tbsp chia seeds", "1 cup milk", "1 ripe banana", "1 tsp cocoa powder", "1 tsp honey", "1/4 tsp vanilla extract"],
  instructions: ["Mash half the banana in a bowl.", "Whisk in milk, cocoa powder, honey and vanilla.", "Stir in chia seeds until evenly combined.", "Refrigerate for at least 3 hours or overnight.", "Top with the remaining banana before serving."]
},
{
  id: 519,
  name: "Vegetable Paneer Stuffed Toast",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍞",
  description: "Crispy toasted bread filled with spiced paneer and colourful vegetables.",
  ingredients: ["4 bread slices", "100 g crumbled paneer", "1/4 cup chopped capsicum", "1/4 cup grated carrot", "2 tbsp chopped onion", "1/4 tsp chaat masala", "1 tsp butter"],
  instructions: ["Mix paneer, capsicum, carrot, onion and chaat masala.", "Spread the filling over two bread slices.", "Cover with the remaining bread slices.", "Toast with butter on both sides until golden.", "Cut into triangles and serve."]
},
{
  id: 520,
  name: "Lemon Herb Lentil Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A refreshing lentil salad tossed with crunchy vegetables and lemon dressing.",
  ingredients: ["1 cup cooked green lentils", "1/2 cup chopped cucumber", "1/2 cup chopped tomato", "2 tbsp chopped parsley", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and black pepper to taste"],
  instructions: ["Allow the cooked lentils to cool.", "Add cucumber, tomato and parsley to a bowl.", "Mix lemon juice, olive oil, salt and pepper separately.", "Add lentils and dressing to the vegetables.", "Toss gently and serve."]
},
{
  id: 521,
  name: "Creamy Corn Spinach Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A soft wrap filled with sweet corn, spinach and a creamy yogurt dressing.",
  ingredients: ["2 whole wheat tortillas", "1/2 cup sweet corn", "1 cup chopped spinach", "2 tbsp plain yogurt", "1 tbsp grated cheese", "1/4 tsp black pepper", "1 tsp olive oil"],
  instructions: ["Heat olive oil in a pan and cook the spinach until wilted.", "Add sweet corn and black pepper.", "Mix yogurt and grated cheese in a small bowl.", "Spread the yogurt mixture over each tortilla.", "Add the spinach and corn filling, roll tightly and serve."]
},
{
  id: 522,
  name: "Roasted Vegetable Couscous Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥙",
  description: "Fluffy couscous served with roasted vegetables and a light lemon dressing.",
  ingredients: ["1 cup cooked couscous", "1/2 cup diced zucchini", "1/2 cup diced bell pepper", "1/2 cup diced carrot", "1 tbsp olive oil", "1 tbsp lemon juice", "1/4 tsp dried oregano", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss zucchini, bell pepper and carrot with olive oil, oregano and salt.", "Roast until the vegetables are tender.", "Prepare couscous according to its package instructions.", "Combine couscous and roasted vegetables.", "Finish with lemon juice and serve."]
},
{
  id: 523,
  name: "Paneer Peas Tomato Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🍚",
  description: "A comforting one-pan rice dish with paneer, green peas and tomatoes.",
  ingredients: ["1 cup cooked rice", "100 g paneer cubes", "1/2 cup green peas", "1 medium tomato, chopped", "1/2 onion, chopped", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add onion and cook until soft.", "Stir in tomato, turmeric and salt.", "Add peas and cook until tender.", "Add paneer cubes and cooked rice.", "Mix gently and cook for another 3 minutes."]
},
{
  id: 524,
  name: "Coconut Chickpea Spinach Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A mild coconut curry with chickpeas and fresh spinach.",
  ingredients: ["1 cup cooked chickpeas", "1 cup chopped spinach", "1/2 cup coconut milk", "1 small onion, chopped", "1 tomato, chopped", "1/2 tsp curry powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté the onion until soft.", "Add tomato and curry powder and cook until softened.", "Stir in chickpeas and coconut milk.", "Simmer for 8 minutes.", "Add spinach and cook until wilted.", "Serve warm with rice or flatbread."]
},
{
  id: 525,
  name: "Mushroom Peas Stuffed Bell Peppers",
  category: "Dinner",
  time: "35 min",
  emoji: "🫑",
  description: "Bell peppers filled with savoury mushrooms, peas and rice.",
  ingredients: ["2 bell peppers, halved", "1 cup chopped mushrooms", "1/2 cup green peas", "1/2 cup cooked rice", "2 tbsp grated cheese", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Heat olive oil and cook mushrooms until softened.", "Add peas, rice, paprika and salt.", "Fill the bell pepper halves with the mixture.", "Sprinkle grated cheese on top.", "Bake until the peppers are tender and the filling is heated through."]
},
{
  id: 526,
  name: "Crispy Baked Carrot Chickpea Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Golden oven-baked patties made with carrots, chickpeas and herbs.",
  ingredients: ["1 cup mashed cooked chickpeas", "1/2 cup grated carrot", "2 tbsp breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Mash the chickpeas in a mixing bowl.", "Add carrot, breadcrumbs, coriander and seasonings.", "Mix and shape into small patties.", "Brush lightly with olive oil.", "Bake until firm and golden, turning once halfway through."]
},
{
  id: 527,
  name: "Cinnamon Apple Oat Cups",
  category: "Snack",
  time: "25 min",
  emoji: "🍎",
  description: "Soft baked oat cups with sweet apple and a hint of cinnamon.",
  ingredients: ["1 cup rolled oats", "1 medium apple, grated", "1 ripe banana, mashed", "1/4 cup milk", "1/2 tsp cinnamon powder", "1/2 tsp baking powder", "1 tbsp chopped walnuts"],
  instructions: ["Preheat the oven to 180°C.", "Mix oats, grated apple, mashed banana and milk.", "Stir in cinnamon and baking powder.", "Divide the mixture into greased muffin cups.", "Sprinkle chopped walnuts on top.", "Bake until set and lightly golden."]
},
{
  id: 528,
  name: "Masala Roasted Pumpkin Seeds",
  category: "Snack",
  time: "15 min",
  emoji: "🎃",
  description: "Crunchy roasted pumpkin seeds coated with a simple savoury spice mix.",
  ingredients: ["1 cup pumpkin seeds", "1 tsp olive oil", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Preheat the oven to 160°C.", "Pat the pumpkin seeds dry if needed.", "Toss them with olive oil, turmeric, cumin, paprika and salt.", "Spread in a single layer on a baking tray.", "Roast until crisp, stirring once during cooking.", "Cool completely before serving."]
},
{
  id: 529,
  name: "Banana Peanut Butter Breakfast Toast",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍌",
  description: "Whole grain toast topped with creamy peanut butter and fresh banana.",
  ingredients: ["2 whole grain bread slices", "2 tbsp peanut butter", "1 banana, sliced", "1 tsp chia seeds", "1/4 tsp cinnamon powder"],
  instructions: ["Toast the bread slices until crisp.", "Spread peanut butter evenly over each slice.", "Arrange banana slices on top.", "Sprinkle with chia seeds and cinnamon.", "Serve immediately."]
},
{
  id: 530,
  name: "Savory Tomato Paneer Oats",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥣",
  description: "A warm savoury oat bowl with tomatoes, paneer and mild Indian spices.",
  ingredients: ["1/2 cup rolled oats", "50 g crumbled paneer", "1 medium tomato, chopped", "2 tbsp chopped onion", "1/4 tsp cumin seeds", "1/4 tsp turmeric", "1 1/4 cups water", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a saucepan and add cumin seeds.", "Add onion and tomato and cook until softened.", "Stir in turmeric and salt.", "Add oats and water.", "Cook until the oats become creamy.", "Mix in crumbled paneer and serve warm."]
},
{
  id: 531,
  name: "Papaya Mango Yogurt Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🥭",
  description: "A refreshing tropical smoothie made with papaya, mango and plain yogurt.",
  ingredients: ["1/2 cup diced papaya", "1/2 cup diced mango", "1/2 cup plain yogurt", "1/4 cup milk", "1 tsp honey", "2 ice cubes"],
  instructions: ["Add papaya, mango, yogurt and milk to a blender.", "Add honey and ice cubes.", "Blend until smooth and creamy.", "Pour into a glass and serve chilled."]
},
{
  id: 532,
  name: "Chickpea Cucumber Pita Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🥒",
  description: "A Mediterranean-style salad with chickpeas, cucumber and a lemon herb dressing.",
  ingredients: ["1 cup cooked chickpeas", "1/2 cup chopped cucumber", "1/2 cup chopped tomato", "2 tbsp chopped parsley", "1 tbsp lemon juice", "1 tsp olive oil", "1/4 tsp dried oregano", "Salt and pepper to taste"],
  instructions: ["Place chickpeas, cucumber and tomato in a bowl.", "Add chopped parsley.", "Whisk lemon juice, olive oil, oregano, salt and pepper.", "Pour the dressing over the salad.", "Toss gently and serve with pita bread."]
},
{
  id: 533,
  name: "Roasted Vegetable Hummus Sandwich",
  category: "Lunch",
  time: "20 min",
  emoji: "🥪",
  description: "A hearty sandwich filled with roasted vegetables and smooth homemade-style hummus.",
  ingredients: ["4 whole wheat bread slices", "1/2 cup hummus", "1/2 cup sliced zucchini", "1/2 cup sliced bell pepper", "1/4 cup sliced onion", "1 tsp olive oil", "1/4 tsp black pepper"],
  instructions: ["Heat the oven to 200°C.", "Toss zucchini, bell pepper and onion with olive oil and pepper.", "Roast until the vegetables are tender.", "Spread hummus over the bread slices.", "Add the roasted vegetables and close the sandwiches.", "Toast lightly if desired and serve."]
},
{
  id: 534,
  name: "Creamy Broccoli Paneer Rice Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🍚",
  description: "A comforting rice bowl with broccoli, paneer and a mild creamy sauce.",
  ingredients: ["1 cup cooked rice", "1 cup broccoli florets", "80 g paneer cubes", "1/4 cup plain yogurt", "1 tbsp milk", "1/4 tsp garlic powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Steam broccoli until just tender.", "Heat olive oil in a pan and lightly cook the paneer cubes.", "Mix yogurt, milk, garlic powder, salt and pepper.", "Add broccoli and the yogurt mixture to the pan.", "Warm gently without boiling the sauce.", "Serve over cooked rice."]
},
{
  id: 535,
  name: "Vegetable Moong Dal Khichdi",
  category: "Dinner",
  time: "30 min",
  emoji: "🍲",
  description: "A soothing one-pot meal of rice, moong dal and mixed vegetables.",
  ingredients: ["1/2 cup rice", "1/2 cup yellow moong dal", "1/2 cup chopped carrot", "1/2 cup green peas", "1/4 tsp turmeric", "1/2 tsp cumin seeds", "1 tsp ghee or oil", "4 cups water", "Salt to taste"],
  instructions: ["Rinse rice and moong dal thoroughly.", "Heat ghee or oil in a pressure cooker and add cumin seeds.", "Add carrot, peas and turmeric.", "Stir in rice, dal, water and salt.", "Cook until the rice and dal are soft.", "Allow the pressure to release naturally and mix before serving."]
},
{
  id: 536,
  name: "Paneer Capsicum Coconut Stir-Fry",
  category: "Dinner",
  time: "20 min",
  emoji: "🫑",
  description: "Paneer and colourful capsicum tossed with coconut and gentle spices.",
  ingredients: ["150 g paneer cubes", "1 cup sliced capsicum", "2 tbsp grated coconut", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1/4 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add sliced capsicum and cook until slightly tender.", "Stir in turmeric, coriander powder and salt.", "Add paneer cubes and grated coconut.", "Toss gently for a few minutes.", "Serve with rice or chapati."]
},
{
  id: 537,
  name: "Tomato Lentil Vegetable Soup",
  category: "Dinner",
  time: "30 min",
  emoji: "🍅",
  description: "A hearty tomato soup with lentils, carrots and warming herbs.",
  ingredients: ["1/2 cup cooked red lentils", "2 medium tomatoes, chopped", "1/2 cup diced carrot", "1/4 cup chopped onion", "2 cups vegetable stock or water", "1/4 tsp dried basil", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a saucepan.", "Add onion and carrot and cook until slightly softened.", "Add tomatoes, basil and vegetable stock.", "Simmer until the vegetables are tender.", "Stir in cooked lentils and simmer for another 5 minutes.", "Season and serve warm."]
},
{
  id: 538,
  name: "Baked Spinach Corn Cheese Rolls",
  category: "Snack",
  time: "25 min",
  emoji: "🌽",
  description: "Golden baked rolls filled with spinach, sweet corn and melted cheese.",
  ingredients: ["4 whole wheat bread slices", "1/2 cup chopped spinach", "1/2 cup sweet corn", "1/4 cup grated cheese", "2 tbsp plain yogurt", "1/4 tsp black pepper", "1 tsp olive oil"],
  instructions: ["Preheat the oven to 190°C.", "Cook spinach and corn in a pan until tender.", "Mix with cheese, yogurt and black pepper.", "Flatten the bread slices gently with a rolling pin.", "Add the filling and roll each slice tightly.", "Brush lightly with olive oil and bake until golden."]
},
{
  id: 539,
  name: "Crispy Baked Sweet Corn Fritters",
  category: "Snack",
  time: "25 min",
  emoji: "🌽",
  description: "Lightly spiced corn fritters baked until golden and served with yogurt dip.",
  ingredients: ["1 cup sweet corn", "1/4 cup besan", "2 tbsp chopped coriander", "2 tbsp chopped onion", "1/4 tsp cumin powder", "1/4 tsp paprika", "2 tbsp water", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Lightly mash half of the sweet corn.", "Mix with besan, coriander, onion and spices.", "Add water gradually to make a thick mixture.", "Shape into small fritters and place on a lined tray.", "Brush lightly with oil and bake until golden, turning once."]
},
{
  id: 540,
  name: "Coconut Date Sesame Bites",
  category: "Snack",
  time: "15 min",
  emoji: "🥥",
  description: "Small no-bake bites made with dates, sesame seeds and coconut.",
  ingredients: ["1 cup soft seedless dates", "1/2 cup rolled oats", "2 tbsp sesame seeds", "2 tbsp desiccated coconut", "1 tbsp peanut butter", "1/4 tsp cardamom powder"],
  instructions: ["Blend dates into a thick paste.", "Add oats, sesame seeds, coconut and cardamom.", "Mix in peanut butter until the mixture holds together.", "Roll into small bite-sized balls.", "Refrigerate for 15 minutes before serving."]
},

  
  {
  id: 541,
  name: "Carrot Walnut Breakfast Muffins",
  category: "Breakfast",
  time: "30 min",
  emoji: "🥕",
  description: "Soft baked breakfast muffins with grated carrot, oats and crunchy walnuts.",
  ingredients: ["1 cup rolled oats", "1/2 cup grated carrot", "1 ripe banana, mashed", "1/4 cup milk", "2 tbsp chopped walnuts", "1/2 tsp cinnamon powder", "1/2 tsp baking powder"],
  instructions: ["Preheat the oven to 180°C.", "Mix mashed banana, milk and grated carrot.", "Add oats, cinnamon and baking powder.", "Fold in the chopped walnuts.", "Divide the mixture into greased muffin cups.", "Bake until set and lightly golden."]
},
{
  id: 542,
  name: "Spinach Cheese Breakfast Quesadilla",
  category: "Breakfast",
  time: "15 min",
  emoji: "🧀",
  description: "A toasted tortilla filled with spinach and melted cheese.",
  ingredients: ["2 whole wheat tortillas", "1 cup chopped spinach", "1/3 cup grated cheese", "2 tbsp chopped onion", "1/4 tsp black pepper", "1 tsp olive oil"],
  instructions: ["Heat olive oil in a pan and cook onion until soft.", "Add spinach and cook until wilted.", "Place one tortilla in a pan.", "Spread spinach and cheese over half of it.", "Fold the tortilla and toast both sides until crisp.", "Cut into wedges and serve."]
},
{
  id: 543,
  name: "Strawberry Banana Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍓",
  description: "Creamy overnight oats layered with fresh strawberries and banana.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1/4 cup plain yogurt", "1/2 banana, sliced", "1/2 cup chopped strawberries", "1 tsp chia seeds", "1 tsp honey"],
  instructions: ["Combine oats, milk, yogurt, chia seeds and honey.", "Mix until evenly combined.", "Cover and refrigerate overnight.", "Add strawberries and banana before serving.", "Stir gently and enjoy chilled."]
},
{
  id: 544,
  name: "Roasted Sweet Potato Chickpea Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "A filling salad with roasted sweet potato, chickpeas and fresh herbs.",
  ingredients: ["1 medium sweet potato, cubed", "1 cup cooked chickpeas", "1/2 cup chopped cucumber", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss sweet potato cubes with half the olive oil and cumin.", "Roast until tender.", "Combine chickpeas, cucumber and coriander in a bowl.", "Add roasted sweet potato.", "Dress with lemon juice, remaining olive oil and salt."]
},
{
  id: 545,
  name: "Creamy Avocado Corn Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥑",
  description: "A fresh sandwich with mashed avocado, sweet corn and crunchy vegetables.",
  ingredients: ["4 whole wheat bread slices", "1 ripe avocado", "1/2 cup cooked sweet corn", "1/4 cup chopped capsicum", "1 tbsp lemon juice", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Mash the avocado in a bowl.", "Mix in lemon juice, black pepper and salt.", "Add sweet corn and chopped capsicum.", "Spread the mixture over two bread slices.", "Cover with the remaining slices.", "Toast lightly or serve fresh."]
},
{
  id: 546,
  name: "Lemon Coriander Vegetable Quinoa",
  category: "Lunch",
  time: "25 min",
  emoji: "🍋",
  description: "Fluffy quinoa tossed with vegetables, fresh coriander and lemon.",
  ingredients: ["1 cup cooked quinoa", "1/2 cup diced carrot", "1/2 cup green peas", "1/4 cup chopped capsicum", "1 tbsp lemon juice", "1 tbsp chopped coriander", "1 tsp olive oil", "1/4 tsp cumin powder", "Salt to taste"],
  instructions: ["Heat olive oil in a pan.", "Add carrot, peas and capsicum.", "Cook until the vegetables are tender.", "Add cooked quinoa and cumin powder.", "Stir in lemon juice and coriander.", "Mix well and serve warm."]
},
{
  id: 547,
  name: "Mushroom Paneer Tomato Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "A mild tomato-based curry with mushrooms and soft paneer cubes.",
  ingredients: ["100 g paneer cubes", "1 cup sliced mushrooms", "2 medium tomatoes, pureed", "1 small onion, chopped", "1/4 cup plain yogurt", "1/2 tsp coriander powder", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté the onion.", "Add tomato puree, turmeric and coriander powder.", "Cook until the tomato mixture thickens.", "Add mushrooms and cook until tender.", "Lower the heat and stir in yogurt.", "Add paneer cubes and simmer gently for a few minutes."]
},
{
  id: 548,
  name: "Vegetable Coconut Millet Pulao",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A fragrant millet pulao cooked with mixed vegetables and coconut.",
  ingredients: ["1 cup cooked millet", "1/2 cup diced carrot", "1/2 cup green beans", "1/4 cup green peas", "2 tbsp grated coconut", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add carrot, beans and peas.", "Stir in turmeric and salt.", "Cook until the vegetables are tender.", "Add cooked millet and grated coconut.", "Mix gently and heat through before serving."]
},
{
  id: 549,
  name: "Baked Tomato Paneer Stuffed Zucchini",
  category: "Dinner",
  time: "30 min",
  emoji: "🥒",
  description: "Zucchini halves filled with spiced paneer and tomato, then baked until tender.",
  ingredients: ["2 medium zucchini", "100 g crumbled paneer", "1 small tomato, chopped", "2 tbsp chopped onion", "2 tbsp grated cheese", "1/4 tsp oregano", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cut zucchini lengthwise and scoop out the centres.", "Chop the scooped zucchini and mix with paneer, tomato and onion.", "Season with oregano, salt and pepper.", "Fill the zucchini halves with the mixture.", "Sprinkle cheese on top and bake until tender."]
},
{
  id: 550,
  name: "Herbed Chickpea Potato Croquettes",
  category: "Snack",
  time: "25 min",
  emoji: "🥔",
  description: "Crispy baked croquettes made with mashed potato, chickpeas and fresh herbs.",
  ingredients: ["1 cup mashed cooked potato", "1/2 cup mashed chickpeas", "2 tbsp breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Combine mashed potato and chickpeas.", "Add breadcrumbs, coriander and spices.", "Mix until the mixture holds together.", "Shape into small croquettes.", "Brush with olive oil and bake until golden, turning once."]
},
{
  id: 551,
  name: "Apple Cinnamon Peanut Yogurt Dip",
  category: "Snack",
  time: "10 min",
  emoji: "🍎",
  description: "A creamy peanut yogurt dip served with crisp apple slices.",
  ingredients: ["1/2 cup plain yogurt", "1 tbsp peanut butter", "1 tsp honey", "1/4 tsp cinnamon powder", "1 large apple, sliced"],
  instructions: ["Add yogurt and peanut butter to a small bowl.", "Mix until smooth.", "Stir in honey and cinnamon.", "Slice the apple into wedges.", "Serve the dip alongside the apple slices."]
},
{
  id: 552,
  name: "Crispy Spiced Roasted Chickpeas",
  category: "Snack",
  time: "25 min",
  emoji: "🫘",
  description: "Crunchy oven-roasted chickpeas seasoned with cumin and paprika.",
  ingredients: ["1 cup cooked chickpeas", "1 tsp olive oil", "1/4 tsp cumin powder", "1/4 tsp paprika", "1/4 tsp garlic powder", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Drain and dry the chickpeas thoroughly.", "Toss with olive oil, cumin, paprika, garlic powder and salt.", "Spread evenly on a baking tray.", "Roast until crisp, stirring once during cooking.", "Cool before serving."]
},
{
  id: 553,
  name: "Mango Coconut Breakfast Chia Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🥭",
  description: "A creamy chia bowl topped with juicy mango and toasted coconut.",
  ingredients: ["2 tbsp chia seeds", "3/4 cup milk", "1/2 cup diced mango", "2 tbsp plain yogurt", "1 tbsp grated coconut", "1 tsp honey"],
  instructions: ["Mix chia seeds, milk, yogurt and honey.", "Refrigerate for at least 3 hours or overnight.", "Stir the pudding until creamy.", "Top with diced mango and grated coconut.", "Serve chilled."]
},
{
  id: 554,
  name: "Vegetable Paneer Semolina Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savoury pancakes made with semolina, paneer and finely chopped vegetables.",
  ingredients: ["1/2 cup semolina", "1/4 cup crumbled paneer", "1/4 cup grated carrot", "2 tbsp chopped capsicum", "1/4 cup plain yogurt", "1/4 cup water", "1/4 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix semolina and yogurt in a bowl.", "Add water and rest the mixture for 10 minutes.", "Stir in paneer, carrot, capsicum, cumin and salt.", "Add a little water if the batter is too thick.", "Pour small portions onto a lightly oiled pan.", "Cook both sides until golden and serve."]
},
{
  id: 555,
  name: "Blueberry Banana Yogurt Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🫐",
  description: "A quick breakfast bowl combining oats, yogurt, banana and blueberries.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup plain yogurt", "1/4 cup milk", "1/2 banana, sliced", "1/3 cup blueberries", "1 tsp honey", "1 tsp pumpkin seeds"],
  instructions: ["Combine oats, yogurt and milk in a bowl.", "Stir in honey.", "Let the mixture rest for 5 minutes.", "Arrange banana and blueberries on top.", "Finish with pumpkin seeds and serve."]
},
{
  id: 556,
  name: "Roasted Beetroot Chickpea Wrap",
  category: "Lunch",
  time: "25 min",
  emoji: "🌯",
  description: "A colourful whole wheat wrap filled with roasted beetroot and seasoned chickpeas.",
  ingredients: ["2 whole wheat tortillas", "1 medium beetroot, cubed", "1/2 cup cooked chickpeas", "2 tbsp plain yogurt", "1 tbsp lemon juice", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Roast beetroot cubes with olive oil until tender.", "Lightly mash the chickpeas with cumin and salt.", "Mix yogurt with lemon juice and coriander.", "Spread the yogurt dressing over the tortillas.", "Add chickpeas and roasted beetroot.", "Roll tightly and serve."]
},
{
  id: 557,
  name: "Creamy Cucumber Corn Pasta Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥒",
  description: "A chilled pasta salad with cucumber, sweet corn and a light yogurt dressing.",
  ingredients: ["1 cup cooked pasta", "1/2 cup diced cucumber", "1/2 cup sweet corn", "1/4 cup plain yogurt", "1 tsp lemon juice", "1/4 tsp black pepper", "1 tbsp chopped parsley", "Salt to taste"],
  instructions: ["Allow the cooked pasta to cool.", "Add cucumber and sweet corn to a bowl.", "Mix yogurt, lemon juice, pepper and salt separately.", "Add pasta to the vegetables.", "Pour over the dressing and toss gently.", "Garnish with parsley and serve chilled."]
},
{
  id: 558,
  name: "Lemon Garlic White Bean Rice Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "A satisfying rice bowl with white beans, garlic and fresh lemon.",
  ingredients: ["1 cup cooked rice", "3/4 cup cooked white beans", "1/2 cup chopped spinach", "2 garlic cloves, minced", "1 tbsp lemon juice", "1 tsp olive oil", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Heat olive oil in a pan.", "Add minced garlic and cook briefly.", "Stir in white beans and black pepper.", "Add spinach and cook until wilted.", "Mix in lemon juice and salt.", "Serve the bean mixture over warm rice."]
},
{
  id: 559,
  name: "Vegetable Paneer Tomato Pulao",
  category: "Dinner",
  time: "30 min",
  emoji: "🍅",
  description: "A fragrant one-pot-style rice dish with paneer, tomatoes and mixed vegetables.",
  ingredients: ["1 cup cooked rice", "100 g paneer cubes", "1 medium tomato, chopped", "1/2 cup mixed vegetables", "1/2 onion, sliced", "1/4 tsp turmeric", "1/2 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add onion and cook until soft.", "Stir in tomato, turmeric and salt.", "Add mixed vegetables and cook until tender.", "Add paneer and cooked rice.", "Mix gently and heat through before serving."]
},
{
  id: 560,
  name: "Spinach Chickpea Coconut Stew",
  category: "Dinner",
  time: "30 min",
  emoji: "🥬",
  description: "A comforting stew of chickpeas and spinach simmered in mild coconut milk.",
  ingredients: ["1 cup cooked chickpeas", "1 cup chopped spinach", "1/2 cup coconut milk", "1 small onion, chopped", "1 tomato, chopped", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a saucepan and sauté the onion.", "Add tomato, turmeric and coriander powder.", "Cook until the tomato softens.", "Add chickpeas and coconut milk.", "Simmer for 8 minutes.", "Stir in spinach and cook until wilted."]
},
{
  id: 561,
  name: "Mushroom Broccoli Whole Wheat Pasta",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Whole wheat pasta tossed with mushrooms, broccoli and a light creamy sauce.",
  ingredients: ["1 cup cooked whole wheat pasta", "1/2 cup sliced mushrooms", "1/2 cup broccoli florets", "1/4 cup milk", "2 tbsp grated cheese", "1 garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Steam broccoli until just tender.", "Heat olive oil in a pan and sauté garlic.", "Add mushrooms and cook until softened.", "Stir in broccoli and milk.", "Add cheese, salt and pepper.", "Toss with cooked pasta and serve warm."]
},
{
  id: 562,
  name: "Baked Cauliflower Chickpea Nuggets",
  category: "Snack",
  time: "30 min",
  emoji: "🥦",
  description: "Golden baked nuggets made with cauliflower, chickpeas and mild spices.",
  ingredients: ["1 cup finely chopped cooked cauliflower", "1/2 cup mashed chickpeas", "1/4 cup breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Combine cauliflower and mashed chickpeas.", "Add breadcrumbs, coriander and spices.", "Mix until the mixture holds its shape.", "Form small nuggets and place on a lined tray.", "Brush lightly with olive oil and bake until golden."]
},
{
  id: 563,
  name: "Cinnamon Baked Pear Oat Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🍐",
  description: "Small baked oat bites with juicy pear, cinnamon and a touch of honey.",
  ingredients: ["1 ripe pear, finely diced", "3/4 cup rolled oats", "1/2 ripe banana, mashed", "2 tbsp milk", "1/4 tsp cinnamon powder", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Preheat the oven to 180°C.", "Mix oats, mashed banana and milk.", "Fold in diced pear, cinnamon and honey.", "Add chopped almonds and mix well.", "Shape into small bites on a lined tray.", "Bake until firm and lightly golden."]
},
{
  id: 564,
  name: "Masala Coconut Roasted Makhana",
  category: "Snack",
  time: "10 min",
  emoji: "🥥",
  description: "Crunchy fox nuts roasted with coconut and a mild savoury spice blend.",
  ingredients: ["2 cups makhana", "1 tsp ghee or oil", "1 tbsp desiccated coconut", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Heat ghee or oil in a wide pan.", "Add makhana and roast over low heat until crisp.", "Stir in turmeric, cumin, black pepper and salt.", "Add desiccated coconut and toss briefly.", "Allow to cool before serving."]
},
{
  id: 565,
  name: "Ragi Banana Breakfast Porridge",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥣",
  description: "A smooth finger millet porridge naturally sweetened with banana.",
  ingredients: ["3 tbsp ragi flour", "1 cup milk", "1 ripe banana, mashed", "1 tsp chopped almonds", "1/4 tsp cardamom powder", "1 tsp honey"],
  instructions: ["Mix ragi flour with a little water to make a smooth paste.", "Heat milk in a saucepan.", "Add the ragi paste while stirring continuously.", "Cook over low heat until thick and smooth.", "Stir in mashed banana and cardamom.", "Top with almonds and honey before serving."]
},
{
  id: 566,
  name: "Vegetable Cheese Breakfast Idli",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍘",
  description: "Soft mini idlis tossed with colourful vegetables and a little cheese.",
  ingredients: ["8 mini idlis", "1/4 cup grated carrot", "1/4 cup chopped capsicum", "2 tbsp sweet corn", "2 tbsp grated cheese", "1/4 tsp mustard seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add mustard seeds.", "Add carrot, capsicum and sweet corn.", "Cook until the vegetables are slightly tender.", "Add the mini idlis and salt.", "Toss gently until heated through.", "Sprinkle cheese on top and serve."]
},
{
  id: 567,
  name: "Peach Almond Yogurt Breakfast Bowl",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍑",
  description: "A refreshing yogurt bowl topped with juicy peaches, almonds and oats.",
  ingredients: ["3/4 cup plain yogurt", "1 ripe peach, sliced", "2 tbsp rolled oats", "1 tbsp chopped almonds", "1 tsp honey", "1/4 tsp cinnamon powder"],
  instructions: ["Add yogurt to a serving bowl.", "Arrange peach slices over the yogurt.", "Sprinkle oats and chopped almonds.", "Drizzle with honey.", "Finish with cinnamon and serve."]
},
{
  id: 568,
  name: "Herbed Paneer Chickpea Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🥗",
  description: "A protein-rich salad with paneer, chickpeas and fresh herbs.",
  ingredients: ["1/2 cup cooked chickpeas", "100 g paneer cubes", "1/2 cup chopped cucumber", "1/2 cup chopped tomato", "1 tbsp lemon juice", "1 tbsp chopped coriander", "1 tsp olive oil", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Place chickpeas, paneer, cucumber and tomato in a bowl.", "Mix lemon juice, olive oil, coriander, pepper and salt.", "Pour the dressing over the salad.", "Toss gently to combine.", "Serve fresh."]
},
{
  id: 569,
  name: "Roasted Pumpkin Hummus Sandwich",
  category: "Lunch",
  time: "20 min",
  emoji: "🎃",
  description: "A wholesome sandwich with roasted pumpkin, hummus and crunchy greens.",
  ingredients: ["4 whole wheat bread slices", "1 cup diced pumpkin", "1/3 cup hummus", "1/2 cup lettuce leaves", "1 tsp olive oil", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss pumpkin with olive oil, paprika and salt.", "Roast until soft and lightly golden.", "Spread hummus over the bread slices.", "Add roasted pumpkin and lettuce.", "Close the sandwiches and serve."]
},
{
  id: 570,
  name: "Lemon Vegetable Barley Bowl",
  category: "Lunch",
  time: "30 min",
  emoji: "🍋",
  description: "Chewy barley combined with fresh vegetables and a bright lemon dressing.",
  ingredients: ["1 cup cooked barley", "1/2 cup diced cucumber", "1/2 cup chopped tomato", "1/4 cup grated carrot", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Allow the cooked barley to cool slightly.", "Add cucumber, tomato and carrot.", "Whisk lemon juice, olive oil, salt and pepper.", "Pour the dressing over the barley mixture.", "Add parsley and toss well.", "Serve warm or chilled."]
},
{
  id: 571,
  name: "Paneer Methi Vegetable Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "A mild curry with paneer, fresh fenugreek leaves and mixed vegetables.",
  ingredients: ["120 g paneer cubes", "1 cup chopped fresh methi leaves", "1/2 cup green peas", "1 tomato, pureed", "1/2 onion, chopped", "1/4 cup plain yogurt", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté the onion.", "Add tomato puree, turmeric and coriander powder.", "Cook until the mixture thickens.", "Add methi leaves and green peas.", "Cook until the peas are tender.", "Lower the heat and stir in yogurt and paneer.", "Simmer gently for a few minutes."]
},
{
  id: 572,
  name: "Sweet Potato Black Bean Rice Skillet",
  category: "Dinner",
  time: "30 min",
  emoji: "🍠",
  description: "A hearty skillet combining sweet potato, black beans and rice with gentle spices.",
  ingredients: ["1 cup cooked rice", "1/2 cup cooked black beans", "1 medium sweet potato, diced", "1/2 cup chopped capsicum", "1/2 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Heat olive oil in a pan.", "Add sweet potato and cook until tender.", "Stir in capsicum, cumin and paprika.", "Add black beans and cooked rice.", "Season with salt and mix gently.", "Cook until everything is heated through."]
},
{
  id: 573,
  name: "Creamy Tomato Spinach Gnocchi",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Soft potato gnocchi coated in a creamy tomato and spinach sauce.",
  ingredients: ["1 cup potato gnocchi", "1 cup chopped spinach", "1/2 cup tomato puree", "1/4 cup milk", "2 tbsp grated cheese", "1 garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Cook gnocchi according to package instructions.", "Heat olive oil in a pan and sauté garlic.", "Add tomato puree and simmer for 5 minutes.", "Stir in milk, salt and pepper.", "Add spinach and cook until wilted.", "Mix in cooked gnocchi and grated cheese.", "Serve warm."]
},
{
  id: 574,
  name: "Baked Broccoli Paneer Tots",
  category: "Snack",
  time: "25 min",
  emoji: "🥦",
  description: "Small golden bites made with broccoli, paneer and breadcrumbs.",
  ingredients: ["1 cup finely chopped cooked broccoli", "1/2 cup crumbled paneer", "1/4 cup breadcrumbs", "2 tbsp grated cheese", "1/4 tsp garlic powder", "1/4 tsp black pepper", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Combine broccoli and crumbled paneer.", "Add breadcrumbs, cheese and seasonings.", "Mix until the mixture holds together.", "Shape into small tots and place on a lined tray.", "Brush lightly with olive oil and bake until golden."]
},
{
  id: 575,
  name: "Cocoa Banana Oat Energy Bites",
  category: "Snack",
  time: "15 min",
  emoji: "🍫",
  description: "No-bake oat bites combining banana, cocoa and peanut butter.",
  ingredients: ["1 ripe banana, mashed", "3/4 cup rolled oats", "1 tbsp cocoa powder", "1 tbsp peanut butter", "1 tbsp chopped walnuts", "1/4 tsp vanilla extract"],
  instructions: ["Mash the banana in a mixing bowl.", "Add oats, cocoa powder and peanut butter.", "Stir in walnuts and vanilla.", "Mix until the ingredients form a thick mixture.", "Shape into small balls.", "Refrigerate until firm."]
},
{
  id: 576,
  name: "Crispy Baked Zucchini Oat Sticks",
  category: "Snack",
  time: "25 min",
  emoji: "🥒",
  description: "Oven-baked zucchini sticks coated with oats and mild herbs.",
  ingredients: ["1 medium zucchini, cut into sticks", "1/2 cup finely ground rolled oats", "2 tbsp plain yogurt", "1/4 tsp garlic powder", "1/4 tsp dried oregano", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 200°C.", "Mix ground oats with garlic powder, oregano, salt and pepper.", "Lightly coat zucchini sticks with yogurt.", "Roll each stick in the oat mixture.", "Arrange on a lined baking tray and brush lightly with olive oil.", "Bake until crisp and golden, turning once."]
},
{
  id: 577,
  name: "Apple Cinnamon Millet Breakfast Bowl",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍎",
  description: "A warm millet bowl with tender apples, cinnamon and crunchy almonds.",
  ingredients: ["1/2 cup cooked millet", "1 small apple, diced", "1/2 cup milk", "1 tbsp chopped almonds", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Heat milk in a saucepan.", "Add cooked millet and diced apple.", "Cook gently until the apple softens.", "Stir in cinnamon and honey.", "Top with chopped almonds and serve warm."]
},
{
  id: 578,
  name: "Spinach Corn Besan Breakfast Chilla",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥬",
  description: "Savoury gram flour pancakes filled with spinach and sweet corn.",
  ingredients: ["1/2 cup besan", "1/2 cup chopped spinach", "1/4 cup sweet corn", "2 tbsp chopped onion", "1/4 tsp cumin powder", "1/3 cup water", "1 tsp oil", "Salt to taste"],
  instructions: ["Combine besan, cumin powder and salt.", "Gradually add water to make a smooth batter.", "Mix in spinach, corn and onion.", "Heat a lightly oiled pan.", "Pour a portion of batter and spread gently.", "Cook both sides until golden."]
},
{
  id: 579,
  name: "Pineapple Coconut Yogurt Parfait",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍍",
  description: "Layers of creamy yogurt, juicy pineapple and crunchy coconut oats.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup diced pineapple", "1/4 cup rolled oats", "1 tbsp desiccated coconut", "1 tsp honey", "1 tbsp chopped cashews"],
  instructions: ["Lightly toast oats and coconut in a dry pan.", "Allow the mixture to cool.", "Add a layer of yogurt to a serving glass.", "Add pineapple and toasted oats.", "Repeat the layers.", "Finish with honey and chopped cashews."]
},
{
  id: 580,
  name: "Mediterranean White Bean Pita Pockets",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "Soft pita pockets filled with white beans, cucumber and lemon herb dressing.",
  ingredients: ["2 whole wheat pita breads", "3/4 cup cooked white beans", "1/2 cup chopped cucumber", "1/2 cup chopped tomato", "2 tbsp plain yogurt", "1 tbsp lemon juice", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Mix yogurt, lemon juice, parsley, salt and pepper.", "Add white beans, cucumber and tomato to a bowl.", "Pour the dressing over the filling and mix gently.", "Cut pita breads in half to form pockets.", "Fill each pocket with the bean mixture.", "Serve fresh."]
},
{
  id: 581,
  name: "Roasted Carrot Hummus Couscous Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥕",
  description: "Fluffy couscous served with roasted carrots, hummus and fresh herbs.",
  ingredients: ["1 cup cooked couscous", "1 cup carrot sticks", "1/3 cup hummus", "1 tbsp olive oil", "1 tbsp lemon juice", "1/4 tsp cumin powder", "1 tbsp chopped coriander", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss carrot sticks with olive oil, cumin and salt.", "Roast until tender and lightly golden.", "Prepare couscous according to package instructions.", "Arrange couscous and carrots in a bowl.", "Add hummus, lemon juice and coriander."]
},
{
  id: 582,
  name: "Creamy Avocado Peas Pasta",
  category: "Lunch",
  time: "20 min",
  emoji: "🥑",
  description: "A fresh pasta dish coated in a smooth avocado and green pea sauce.",
  ingredients: ["1 cup cooked pasta", "1/2 ripe avocado", "1/2 cup cooked green peas", "1 tbsp lemon juice", "1 tbsp plain yogurt", "1 garlic clove", "1 tbsp chopped coriander", "Salt and pepper to taste"],
  instructions: ["Mash the avocado in a bowl.", "Blend half the peas with avocado, yogurt, garlic and lemon juice.", "Season the sauce with salt and pepper.", "Toss cooked pasta with the avocado sauce.", "Add the remaining peas.", "Garnish with coriander and serve."]
},
{
  id: 583,
  name: "Vegetable Paneer Coconut Korma",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A mild and creamy curry with paneer, vegetables and coconut.",
  ingredients: ["100 g paneer cubes", "1/2 cup diced carrot", "1/2 cup green peas", "1/2 cup cauliflower florets", "1/2 cup coconut milk", "1 small onion, chopped", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté the onion.", "Add turmeric and coriander powder.", "Add carrot, peas and cauliflower.", "Stir in coconut milk and simmer until vegetables are tender.", "Add paneer cubes and salt.", "Cook gently for a few more minutes and serve."]
},
{
  id: 584,
  name: "Lemon Herb Mushroom Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🍄",
  description: "A fragrant rice dish with sautéed mushrooms, garlic and fresh lemon.",
  ingredients: ["1 cup cooked rice", "1 cup sliced mushrooms", "1 garlic clove, minced", "1 tbsp lemon juice", "1 tbsp chopped parsley", "1/4 tsp black pepper", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Heat olive oil in a pan.", "Add garlic and sauté briefly.", "Add mushrooms and cook until tender.", "Stir in cooked rice and black pepper.", "Add lemon juice and parsley.", "Mix gently and serve warm."]
},
{
  id: 585,
  name: "Baked Spinach Ricotta Stuffed Shells",
  category: "Dinner",
  time: "35 min",
  emoji: "🍝",
  description: "Pasta shells filled with spinach and ricotta, baked in a tomato sauce.",
  ingredients: ["8 large pasta shells", "1/2 cup ricotta cheese", "1 cup chopped spinach", "1/2 cup tomato sauce", "2 tbsp grated mozzarella", "1/4 tsp oregano", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cook pasta shells according to package instructions.", "Mix ricotta with spinach, oregano, salt and pepper.", "Spread tomato sauce in a baking dish.", "Fill the pasta shells with the spinach mixture.", "Arrange in the dish and sprinkle mozzarella on top.", "Bake until heated through and lightly golden."]
},
{
  id: 586,
  name: "Baked Sweet Potato Chickpea Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🍠",
  description: "Soft-centred baked bites combining sweet potato, chickpeas and herbs.",
  ingredients: ["1 cup mashed cooked sweet potato", "1/2 cup mashed chickpeas", "1/4 cup breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Combine sweet potato and mashed chickpeas.", "Add breadcrumbs, coriander and spices.", "Mix until the mixture holds together.", "Shape into small bite-sized pieces.", "Brush lightly with olive oil and bake until golden."]
},
{
  id: 587,
  name: "Cinnamon Apple Peanut Butter Bites",
  category: "Snack",
  time: "10 min",
  emoji: "🍏",
  description: "Fresh apple rounds topped with peanut butter, oats and cinnamon.",
  ingredients: ["1 large apple", "2 tbsp peanut butter", "2 tbsp rolled oats", "1 tbsp chopped walnuts", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Wash and slice the apple into rounds.", "Spread a little peanut butter over each slice.", "Sprinkle rolled oats and chopped walnuts.", "Add cinnamon and a light drizzle of honey.", "Serve immediately."]
},
{
  id: 588,
  name: "Savoury Roasted Soybean Crunch",
  category: "Snack",
  time: "20 min",
  emoji: "🫘",
  description: "Crunchy roasted soybeans seasoned with mild spices for a savoury snack.",
  ingredients: ["1 cup cooked soybeans", "1 tsp olive oil", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Drain and dry the cooked soybeans thoroughly.", "Toss with olive oil, turmeric, cumin, paprika and salt.", "Spread in a single layer on a baking tray.", "Roast until crisp, stirring occasionally.", "Cool before serving."]
},
{
  id: 589,
  name: "Chocolate Peanut Banana Oat Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft banana oat pancakes with cocoa and a creamy peanut butter topping.",
  ingredients: ["1 ripe banana", "1/2 cup rolled oats", "1/4 cup milk", "1 tbsp cocoa powder", "1/2 tsp baking powder", "1 tbsp peanut butter", "1 tsp oil"],
  instructions: ["Blend banana, oats, milk, cocoa and baking powder.", "Heat a lightly oiled pan.", "Pour small portions of batter into the pan.", "Cook both sides until set.", "Serve with peanut butter spread on top."]
},
{
  id: 590,
  name: "Vegetable Paneer Dosa Rolls",
  category: "Breakfast",
  time: "20 min",
  emoji: "🌯",
  description: "Crispy dosa rolls filled with lightly spiced paneer and vegetables.",
  ingredients: ["2 dosa batter portions", "100 g crumbled paneer", "1/4 cup grated carrot", "1/4 cup chopped capsicum", "2 tbsp chopped onion", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion.", "Add carrot, capsicum, paneer and cumin powder.", "Cook the filling for a few minutes and season with salt.", "Spread dosa batter thinly on a hot pan.", "Cook until the dosa is crisp.", "Add the filling, roll and serve."]
},
{
  id: 591,
  name: "Kiwi Strawberry Chia Yogurt Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🥝",
  description: "A colourful yogurt bowl with kiwi, strawberries and chia seeds.",
  ingredients: ["3/4 cup plain yogurt", "1 kiwi, diced", "1/2 cup chopped strawberries", "1 tbsp chia seeds", "2 tbsp rolled oats", "1 tsp honey"],
  instructions: ["Add yogurt to a serving bowl.", "Stir in chia seeds and honey.", "Arrange kiwi and strawberries on top.", "Sprinkle with rolled oats.", "Let it rest briefly and serve."]
},
{
  id: 592,
  name: "Roasted Vegetable Lentil Pita Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥙",
  description: "A filling bowl of lentils, roasted vegetables and warm pita pieces.",
  ingredients: ["3/4 cup cooked lentils", "1/2 cup diced zucchini", "1/2 cup diced bell pepper", "1/2 cup chopped carrot", "1 small whole wheat pita", "1 tbsp lemon juice", "1 tsp olive oil", "1/4 tsp oregano", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss zucchini, bell pepper and carrot with olive oil and oregano.", "Roast until tender.", "Warm the pita and cut into pieces.", "Arrange lentils and roasted vegetables in a bowl.", "Add pita pieces and drizzle with lemon juice."]
},
{
  id: 593,
  name: "Creamy Beetroot Paneer Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A colourful sandwich filled with grated beetroot, paneer and creamy yogurt.",
  ingredients: ["4 whole wheat bread slices", "1/2 cup grated beetroot", "80 g crumbled paneer", "2 tbsp plain yogurt", "1 tbsp chopped coriander", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Combine beetroot and crumbled paneer in a bowl.", "Add yogurt, coriander, pepper and salt.", "Mix until evenly combined.", "Spread the filling over two bread slices.", "Cover with the remaining slices.", "Toast lightly and serve."]
},
{
  id: 594,
  name: "Lemon Sesame Vegetable Noodles",
  category: "Lunch",
  time: "20 min",
  emoji: "🍜",
  description: "Noodles tossed with crunchy vegetables, sesame seeds and a light lemon dressing.",
  ingredients: ["1 cup cooked noodles", "1/2 cup shredded cabbage", "1/2 cup sliced carrot", "1/4 cup sliced capsicum", "1 tsp sesame seeds", "1 tbsp lemon juice", "1 tsp sesame oil", "1 tbsp soy sauce"],
  instructions: ["Heat sesame oil in a pan.", "Add cabbage, carrot and capsicum.", "Stir-fry until slightly tender.", "Add cooked noodles and soy sauce.", "Toss with lemon juice and sesame seeds.", "Serve warm."]
},
{
  id: 595,
  name: "Coconut Vegetable Chickpea Biryani",
  category: "Dinner",
  time: "35 min",
  emoji: "🍛",
  description: "A fragrant rice dish with chickpeas, mixed vegetables and mild coconut flavour.",
  ingredients: ["1 cup cooked basmati rice", "1/2 cup cooked chickpeas", "1/2 cup mixed vegetables", "1/4 cup coconut milk", "1/2 onion, sliced", "1/4 tsp turmeric", "1/2 tsp biryani masala", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion.", "Add mixed vegetables, turmeric and biryani masala.", "Cook until the vegetables are tender.", "Add chickpeas and coconut milk.", "Stir in cooked rice and salt.", "Cover and cook gently for a few minutes."]
},
{
  id: 596,
  name: "Spinach Paneer Millet Curry Bowl",
  category: "Dinner",
  time: "30 min",
  emoji: "🥬",
  description: "A nourishing bowl of cooked millet topped with spinach and paneer curry.",
  ingredients: ["1 cup cooked millet", "100 g paneer cubes", "1 cup chopped spinach", "1 tomato, chopped", "1/2 onion, chopped", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion.", "Add tomato, turmeric and coriander powder.", "Cook until the tomato softens.", "Add spinach and cook until wilted.", "Stir in paneer cubes and salt.", "Serve the curry over cooked millet."]
},
{
  id: 597,
  name: "Baked Cauliflower Cheese Tots",
  category: "Snack",
  time: "25 min",
  emoji: "🧀",
  description: "Golden little cauliflower bites mixed with cheese and herbs.",
  ingredients: ["1 cup finely chopped cooked cauliflower", "1/3 cup grated cheese", "1/4 cup breadcrumbs", "1 tbsp chopped parsley", "1/4 tsp garlic powder", "1/4 tsp black pepper", "1 tsp olive oil"],
  instructions: ["Preheat the oven to 200°C.", "Combine cauliflower, cheese and breadcrumbs.", "Add parsley, garlic powder and black pepper.", "Mix and shape into small tots.", "Arrange on a lined baking tray.", "Brush lightly with olive oil and bake until golden."]
},
{
  id: 598,
  name: "Mango Coconut Oat Snack Squares",
  category: "Snack",
  time: "20 min",
  emoji: "🥭",
  description: "Soft no-bake snack squares with mango, oats and coconut.",
  ingredients: ["1/2 cup mango puree", "1 cup rolled oats", "1/4 cup desiccated coconut", "2 tbsp peanut butter", "1 tbsp chia seeds", "1 tsp honey"],
  instructions: ["Mix mango puree and peanut butter in a bowl.", "Add oats, coconut and chia seeds.", "Stir in honey until combined.", "Press the mixture into a lined small container.", "Refrigerate until firm.", "Cut into small squares and serve."]
},
{
  id: 599,
  name: "Crispy Masala Green Bean Fries",
  category: "Snack",
  time: "25 min",
  emoji: "🥬",
  description: "Oven-baked green beans coated in seasoned breadcrumbs.",
  ingredients: ["1 cup fresh green beans", "1/4 cup breadcrumbs", "2 tbsp plain yogurt", "1/4 tsp paprika", "1/4 tsp garlic powder", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Wash and dry the green beans.", "Mix breadcrumbs with paprika, garlic powder, cumin and salt.", "Lightly coat the beans with yogurt.", "Roll them in the breadcrumb mixture.", "Arrange on a tray, brush lightly with olive oil and bake until crisp."]
},
{
  id: 600,
  name: "Cinnamon Pear Almond Yogurt Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🍐",
  description: "Creamy yogurt cups topped with cinnamon pears and crunchy almonds.",
  ingredients: ["3/4 cup plain yogurt", "1 ripe pear, diced", "1 tbsp chopped almonds", "1/4 tsp cinnamon powder", "1 tsp honey", "1 tbsp rolled oats"],
  instructions: ["Place yogurt into two small serving cups.", "Mix diced pear with cinnamon and honey.", "Spoon the pear mixture over the yogurt.", "Sprinkle chopped almonds and oats on top.", "Serve immediately or chill briefly."]
},
{
  id: 601,
  name: "Spinach Paneer Breakfast Quesadilla",
  category: "Breakfast",
  time: "20 min",
  emoji: "🌯",
  description: "A warm whole-wheat quesadilla filled with spinach, paneer and mild spices.",
  ingredients: ["2 whole-wheat tortillas", "100g crumbled paneer", "1 cup chopped spinach", "1/4 cup chopped onion", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion until soft.", "Add spinach, paneer, cumin powder and salt.", "Cook for 3–4 minutes until the spinach softens.", "Spread the filling over one tortilla and cover with the second.", "Toast on both sides until lightly crisp, then slice and serve."]
},
{
  id: 602,
  name: "Banana Coconut Chia Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🥣",
  description: "Creamy overnight oats with banana, chia seeds and coconut.",
  ingredients: ["1/2 cup rolled oats", "1 small banana", "1 tbsp chia seeds", "1/2 cup milk", "1 tbsp grated coconut", "1 tsp honey"],
  instructions: ["Mash half the banana in a bowl.", "Add oats, chia seeds, milk and grated coconut.", "Mix well and refrigerate overnight.", "Stir the oats in the morning.", "Top with the remaining banana and honey."]
},
{
  id: 603,
  name: "Peach Cinnamon Yogurt Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍑",
  description: "A refreshing smoothie made with peaches, yogurt and a hint of cinnamon.",
  ingredients: ["1 ripe peach", "1/2 cup plain yogurt", "1/2 cup milk", "1 tsp honey", "1 pinch cinnamon powder", "3 ice cubes"],
  instructions: ["Wash, remove the peach pit and chop the peach.", "Add peach, yogurt, milk and honey to a blender.", "Sprinkle in cinnamon powder.", "Add ice cubes and blend until smooth.", "Pour into a glass and serve chilled."]
},
{
  id: 604,
  name: "Lemon Chickpea Avocado Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🥑",
  description: "A fresh chickpea salad with creamy avocado and a bright lemon dressing.",
  ingredients: ["1 cup cooked chickpeas", "1 ripe avocado", "1/2 cup chopped cucumber", "1/4 cup chopped tomato", "2 tbsp chopped coriander", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and black pepper to taste"],
  instructions: ["Place cooked chickpeas in a mixing bowl.", "Add chopped cucumber, tomato and coriander.", "Dice the avocado and gently fold it into the salad.", "Mix lemon juice, olive oil, salt and pepper separately.", "Pour the dressing over the salad, toss gently and serve."]
},
{
  id: 605,
  name: "Creamy Corn Paneer Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A toasted sandwich filled with sweet corn, paneer and a creamy yogurt mixture.",
  ingredients: ["4 bread slices", "1/2 cup boiled sweet corn", "80g crumbled paneer", "2 tbsp thick yogurt", "1 tbsp chopped capsicum", "1/4 tsp black pepper", "1/4 tsp mixed herbs", "1 tsp butter"],
  instructions: ["Mix corn, paneer, yogurt and chopped capsicum in a bowl.", "Add black pepper and mixed herbs.", "Spread the filling evenly over two bread slices.", "Cover with the remaining bread slices.", "Toast with butter until golden on both sides and serve."]
},
{
  id: 606,
  name: "Vegetable Lemon Rice Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "A colourful rice bowl with sautéed vegetables and fresh lemon flavour.",
  ingredients: ["1 cup cooked rice", "1/4 cup chopped carrots", "1/4 cup green peas", "1/4 cup chopped beans", "1 tbsp roasted peanuts", "1 tbsp lemon juice", "1/4 tsp turmeric", "1/2 tsp mustard seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add mustard seeds.", "Add carrots, beans and peas, then sauté until tender.", "Stir in turmeric and salt.", "Add cooked rice and mix gently.", "Turn off the heat, add lemon juice and peanuts, then serve."]
},
{
  id: 607,
  name: "Paneer Spinach Tomato Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "A comforting one-pot style rice dish with paneer, spinach and tomatoes.",
  ingredients: ["1 cup cooked rice", "100g paneer cubes", "1 cup chopped spinach", "1 medium tomato", "1/2 onion", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add chopped onion and cook until soft.", "Add tomato, turmeric, coriander powder and salt.", "Stir in spinach and cook until wilted.", "Add paneer cubes and cooked rice.", "Mix gently and cook for another 3 minutes before serving."]
},
{
  id: 608,
  name: "Coconut Vegetable Lentil Curry",
  category: "Dinner",
  time: "35 min",
  emoji: "🥥",
  description: "A mild and creamy lentil curry with vegetables and coconut milk.",
  ingredients: ["1/2 cup red lentils", "1/2 cup chopped carrots", "1/2 cup cauliflower florets", "1/2 cup coconut milk", "1 small tomato", "1/2 tsp cumin powder", "1/4 tsp turmeric", "2 cups water", "1 tsp oil", "Salt to taste"],
  instructions: ["Rinse the lentils thoroughly.", "Heat oil in a pot and add chopped tomato, turmeric and cumin powder.", "Add carrots, cauliflower, lentils and water.", "Simmer until the lentils and vegetables are tender.", "Stir in coconut milk and salt.", "Cook gently for another 4–5 minutes and serve warm."]
},
{
  id: 609,
  name: "Mushroom Peas Whole Wheat Pasta",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Whole wheat pasta tossed with mushrooms, green peas and a light tomato sauce.",
  ingredients: ["1 cup whole wheat pasta", "1/2 cup sliced mushrooms", "1/4 cup green peas", "1/2 cup tomato puree", "2 garlic cloves", "1 tbsp olive oil", "1/2 tsp dried oregano", "Salt and black pepper to taste"],
  instructions: ["Cook pasta according to the package instructions and drain.", "Heat olive oil in a pan and sauté chopped garlic.", "Add mushrooms and peas, then cook until tender.", "Pour in tomato puree and add oregano, salt and pepper.", "Simmer the sauce for 5 minutes.", "Add pasta, toss well and serve warm."]
},
{
  id: 610,
  name: "Baked Carrot Paneer Patties",
  category: "Snack",
  time: "30 min",
  emoji: "🥕",
  description: "Soft carrot and paneer patties baked with herbs and mild spices.",
  ingredients: ["1 cup grated carrot", "100g crumbled paneer", "1/4 cup breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp black pepper", "1 tbsp oil", "Salt to taste"],
  instructions: ["Squeeze excess moisture from the grated carrot.", "Combine carrot, paneer, breadcrumbs and coriander in a bowl.", "Add cumin powder, pepper and salt.", "Shape the mixture into small flat patties.", "Brush lightly with oil and arrange on a lined baking tray.", "Bake at 200°C for 15–20 minutes, turning once halfway through."]
},
{
  id: 611,
  name: "Crispy Roasted Spiced Makhana",
  category: "Snack",
  time: "12 min",
  emoji: "🍿",
  description: "Crunchy roasted fox nuts seasoned with turmeric and mild spices.",
  ingredients: ["2 cups makhana", "1 tsp ghee", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Heat ghee in a wide pan over low heat.", "Add makhana and roast while stirring continuously.", "Continue roasting until the makhana becomes crisp.", "Add turmeric, cumin powder, pepper and salt.", "Toss until evenly coated and allow to cool before serving."]
},
{
  id: 612,
  name: "Strawberry Coconut Yogurt Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🍓",
  description: "Layered yogurt cups with fresh strawberries, coconut and crunchy oats.",
  ingredients: ["1/2 cup plain yogurt", "1/2 cup chopped strawberries", "2 tbsp rolled oats", "1 tbsp grated coconut", "1 tsp honey", "1/4 tsp vanilla extract"],
  instructions: ["Mix yogurt with honey and vanilla extract.", "Lightly toast the oats in a dry pan and let them cool.", "Add a layer of yogurt to a serving cup.", "Top with strawberries, toasted oats and grated coconut.", "Repeat the layers and serve chilled."]
},
{
  id: 613,
  name: "Savory Broccoli Paneer Breakfast Bowl",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥦",
  description: "A warm breakfast bowl with broccoli, paneer and lightly seasoned grains.",
  ingredients: ["1/2 cup cooked quinoa", "1/2 cup chopped broccoli", "80g paneer cubes", "1 tbsp chopped onion", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a pan.", "Add onion and broccoli and sauté until tender.", "Add paneer, cumin powder, salt and pepper.", "Place cooked quinoa in a bowl.", "Top with the broccoli and paneer mixture and serve warm."]
},
{
  id: 614,
  name: "Apple Peanut Butter Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍎",
  description: "Creamy oats topped with apple pieces and peanut butter.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1 small apple", "1 tbsp peanut butter", "1 tsp chia seeds", "1/4 tsp cinnamon powder"],
  instructions: ["Add oats, milk and chia seeds to a bowl or jar.", "Stir well and refrigerate overnight.", "Chop the apple into small pieces.", "Stir the oats and add cinnamon powder.", "Top with apple and peanut butter before serving."]
},
{
  id: 615,
  name: "Mango Cardamom Smoothie Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🥭",
  description: "A thick mango and yogurt bowl with a gentle cardamom flavour.",
  ingredients: ["1 cup chopped mango", "1/2 cup plain yogurt", "1/4 cup milk", "1 tbsp rolled oats", "1 pinch cardamom powder", "1 tbsp chopped almonds"],
  instructions: ["Add mango, yogurt and milk to a blender.", "Add cardamom powder and blend until thick and smooth.", "Pour into a serving bowl.", "Sprinkle rolled oats and chopped almonds on top.", "Serve immediately."]
},
{
  id: 616,
  name: "Roasted Sweet Potato Hummus Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A wholesome wrap filled with roasted sweet potato, hummus and crunchy vegetables.",
  ingredients: ["2 whole-wheat tortillas", "1 small sweet potato", "3 tbsp hummus", "1/2 cup shredded lettuce", "1/4 cup chopped cucumber", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Peel and dice the sweet potato.", "Toss with olive oil, paprika and salt.", "Roast at 200°C until tender.", "Spread hummus over each tortilla.", "Add lettuce, cucumber and roasted sweet potato.", "Roll tightly and serve."]
},
{
  id: 617,
  name: "Creamy Chickpea Cucumber Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A refreshing sandwich with mashed chickpeas, cucumber and yogurt dressing.",
  ingredients: ["4 bread slices", "1 cup cooked chickpeas", "1/4 cup finely chopped cucumber", "2 tbsp thick yogurt", "1 tbsp chopped coriander", "1/4 tsp black pepper", "1 tsp lemon juice", "Salt to taste"],
  instructions: ["Mash the cooked chickpeas with a fork.", "Add cucumber, yogurt, coriander and lemon juice.", "Season with black pepper and salt.", "Spread the mixture over two bread slices.", "Cover with the remaining slices, cut and serve."]
},
{
  id: 618,
  name: "Vegetable Barley Chickpea Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "A hearty salad combining chewy barley, chickpeas and fresh vegetables.",
  ingredients: ["1/2 cup cooked barley", "1/2 cup cooked chickpeas", "1/4 cup chopped bell pepper", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Allow the cooked barley to cool.", "Combine barley and chickpeas in a bowl.", "Add bell pepper, cucumber and tomato.", "Mix lemon juice, olive oil, parsley, salt and pepper.", "Pour the dressing over the salad and toss gently.", "Serve chilled or at room temperature."]
},
{
  id: 619,
  name: "Paneer Vegetable Tomato Pulao",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "Fragrant rice cooked with paneer, tomatoes and mixed vegetables.",
  ingredients: ["1 cup basmati rice", "100g paneer cubes", "1/2 cup chopped mixed vegetables", "1 medium tomato", "1/2 onion", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1/2 tsp garam masala", "2 cups water", "1 tsp oil", "Salt to taste"],
  instructions: ["Rinse the rice and set aside.", "Heat oil in a pot and add cumin seeds.", "Add onion and cook until soft.", "Add tomato, turmeric and garam masala.", "Stir in vegetables, rice, water and salt.", "Cover and cook until the rice is tender.", "Gently fold in paneer and serve warm."]
},
{
  id: 620,
  name: "Pumpkin Spinach Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🎃",
  description: "A mild vegetable curry made with pumpkin, spinach and creamy coconut milk.",
  ingredients: ["1 cup pumpkin cubes", "1 cup chopped spinach", "1/2 cup coconut milk", "1 small onion", "1 small tomato", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "1/2 cup water", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté chopped onion.", "Add tomato, turmeric and coriander powder.", "Add pumpkin cubes and water.", "Cover and cook until the pumpkin becomes tender.", "Stir in spinach and coconut milk.", "Simmer gently for 4–5 minutes and serve."]
},
{
  id: 621,
  name: "Lemon Garlic Mushroom Couscous",
  category: "Dinner",
  time: "20 min",
  emoji: "🍄",
  description: "Fluffy couscous mixed with sautéed mushrooms, garlic and lemon.",
  ingredients: ["1 cup couscous", "1 cup sliced mushrooms", "2 garlic cloves", "1 tbsp olive oil", "1 tbsp lemon juice", "1 tbsp chopped parsley", "1 cup hot vegetable broth", "Salt and pepper to taste"],
  instructions: ["Place couscous in a bowl and pour over hot vegetable broth.", "Cover and let it stand for 5 minutes.", "Heat olive oil in a pan and sauté chopped garlic.", "Add mushrooms and cook until tender.", "Fluff the couscous with a fork.", "Mix in mushrooms, lemon juice, parsley, salt and pepper."]
},
{
  id: 622,
  name: "Baked Spinach Chickpea Fritters",
  category: "Snack",
  time: "25 min",
  emoji: "🥬",
  description: "Oven-baked fritters made with chickpeas, spinach and aromatic spices.",
  ingredients: ["1 cup cooked chickpeas", "1 cup chopped spinach", "2 tbsp chickpea flour", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Mash the chickpeas in a mixing bowl.", "Add spinach, chickpea flour and coriander.", "Mix in cumin powder, paprika and salt.", "Shape the mixture into small fritters.", "Place on a lined baking tray and brush lightly with oil.", "Bake at 200°C for 15–18 minutes, turning once."]
},
{
  id: 623,
  name: "Cinnamon Banana Yogurt Parfait",
  category: "Snack",
  time: "10 min",
  emoji: "🍌",
  description: "A simple layered snack with banana, yogurt, toasted oats and cinnamon.",
  ingredients: ["1 banana", "1/2 cup plain yogurt", "2 tbsp rolled oats", "1 tsp honey", "1/4 tsp cinnamon powder", "1 tbsp chopped walnuts"],
  instructions: ["Toast the rolled oats in a dry pan until lightly golden.", "Slice the banana.", "Mix cinnamon powder into the yogurt.", "Layer yogurt, banana and toasted oats in a glass.", "Drizzle with honey and sprinkle walnuts on top."]
},
{
  id: 624,
  name: "Herbed Roasted Chickpea Snack Mix",
  category: "Snack",
  time: "25 min",
  emoji: "🫘",
  description: "Crunchy roasted chickpeas seasoned with herbs and mild spices.",
  ingredients: ["1 cup cooked chickpeas", "1 tsp olive oil", "1/2 tsp dried oregano", "1/4 tsp garlic powder", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Drain and pat the chickpeas dry.", "Toss them with olive oil, oregano, garlic powder, paprika and salt.", "Spread them in a single layer on a baking tray.", "Bake at 200°C for 20–25 minutes, stirring once halfway through.", "Cool before serving so they become crisp."]
},
{
  id: 625,
  name: "Carrot Paneer Breakfast Paratha",
  category: "Breakfast",
  time: "25 min",
  emoji: "🫓",
  description: "A soft whole-wheat paratha stuffed with grated carrot, paneer and mild spices.",
  ingredients: ["1 cup whole-wheat flour", "1/2 cup grated carrot", "80g crumbled paneer", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp garam masala", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix whole-wheat flour with water and knead into a soft dough.", "Combine carrot, paneer, coriander and spices in a bowl.", "Divide the dough into small portions and roll each into a circle.", "Add the filling and seal the edges.", "Roll gently into a paratha.", "Cook on a heated pan with a little oil until both sides are golden."]
},
{
  id: 626,
  name: "Blueberry Almond Chia Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🫐",
  description: "Overnight oats with blueberries, chia seeds and crunchy almonds.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1 tbsp chia seeds", "1/4 cup blueberries", "1 tbsp chopped almonds", "1 tsp honey", "1/4 tsp vanilla extract"],
  instructions: ["Combine oats, milk, chia seeds and vanilla in a jar.", "Stir well and refrigerate overnight.", "Stir the oats again before serving.", "Add blueberries and chopped almonds.", "Drizzle with honey and enjoy chilled."]
},
{
  id: 627,
  name: "Savory Vegetable Yogurt Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savory pancakes made with yogurt, flour and finely chopped vegetables.",
  ingredients: ["1/2 cup whole-wheat flour", "1/4 cup plain yogurt", "1/4 cup grated carrot", "2 tbsp chopped capsicum", "2 tbsp chopped onion", "1/4 tsp cumin powder", "1/4 cup water", "1 tsp oil", "Salt to taste"],
  instructions: ["Combine flour, yogurt and water to make a smooth batter.", "Add carrot, capsicum, onion, cumin powder and salt.", "Mix until the vegetables are evenly distributed.", "Heat a lightly oiled pan.", "Pour small portions of batter and spread gently.", "Cook both sides until golden and serve warm."]
},
{
  id: 628,
  name: "Mediterranean Lentil Vegetable Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A colourful bowl of lentils, fresh vegetables and lemon herb dressing.",
  ingredients: ["1 cup cooked brown lentils", "1/2 cup chopped cucumber", "1/4 cup chopped tomato", "1/4 cup chopped bell pepper", "2 tbsp crumbled feta cheese", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Place cooked lentils in a serving bowl.", "Add cucumber, tomato and bell pepper.", "Sprinkle crumbled feta and parsley over the vegetables.", "Mix lemon juice, olive oil, salt and pepper.", "Pour the dressing over the bowl and toss gently."]
},
{
  id: 629,
  name: "Creamy Pumpkin Chickpea Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A filling sandwich with mashed chickpeas and seasoned pumpkin.",
  ingredients: ["4 whole-wheat bread slices", "1/2 cup cooked pumpkin", "1/2 cup cooked chickpeas", "2 tbsp plain yogurt", "1/4 tsp cumin powder", "1 tbsp chopped coriander", "1 tsp lemon juice", "Salt and pepper to taste"],
  instructions: ["Mash the cooked pumpkin and chickpeas together.", "Add yogurt, cumin powder, coriander and lemon juice.", "Season with salt and pepper.", "Spread the mixture over two bread slices.", "Cover with the remaining slices and toast lightly if desired."]
},
{
  id: 630,
  name: "Lemon Herb Paneer Couscous",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "Fluffy couscous with golden paneer cubes and fresh lemon herbs.",
  ingredients: ["1 cup cooked couscous", "100g paneer cubes", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "1 tbsp lemon juice", "1 tbsp chopped mint", "1 tsp olive oil", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Heat olive oil in a pan and lightly brown the paneer cubes.", "Place cooked couscous in a bowl.", "Add cucumber, tomato and mint.", "Add the paneer cubes.", "Mix lemon juice, black pepper and salt.", "Pour the dressing over the couscous and toss gently."]
},
{
  id: 631,
  name: "Vegetable Spinach Coconut Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🥥",
  description: "A fragrant rice dish with spinach, vegetables and a mild coconut flavour.",
  ingredients: ["1 cup cooked rice", "1 cup chopped spinach", "1/4 cup chopped carrots", "1/4 cup green peas", "1/4 cup coconut milk", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add carrots and peas and sauté until nearly tender.", "Stir in spinach and turmeric.", "Add coconut milk and cook gently for 2 minutes.", "Fold in cooked rice and salt.", "Heat through and serve."]
},
{
  id: 632,
  name: "Paneer Sweet Potato Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "A comforting curry combining tender sweet potato, paneer and coconut milk.",
  ingredients: ["100g paneer cubes", "1 medium sweet potato", "1/2 cup coconut milk", "1 small tomato", "1/2 onion", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "1/2 cup water", "Salt to taste"],
  instructions: ["Peel and dice the sweet potato.", "Heat oil in a pan and sauté chopped onion.", "Add tomato, turmeric and coriander powder.", "Add sweet potato and water, then cover and cook until tender.", "Stir in coconut milk and paneer cubes.", "Simmer gently for 4–5 minutes and serve."]
},
{
  id: 633,
  name: "Broccoli Mushroom Barley Risotto",
  category: "Dinner",
  time: "35 min",
  emoji: "🍄",
  description: "A creamy barley dish with mushrooms, broccoli and a little cheese.",
  ingredients: ["1/2 cup pearl barley", "1/2 cup sliced mushrooms", "1/2 cup chopped broccoli", "2 cups vegetable broth", "2 tbsp grated cheese", "1 tbsp chopped onion", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Rinse the barley under running water.", "Heat olive oil in a pot and sauté onion.", "Add mushrooms and cook until softened.", "Stir in barley and gradually add vegetable broth.", "Simmer, stirring occasionally, until the barley is tender.", "Add broccoli and cook until soft.", "Stir in grated cheese, season and serve."]
},
{
  id: 634,
  name: "Baked Sweet Potato Paneer Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🍠",
  description: "Small baked bites combining sweet potato, paneer and gentle seasoning.",
  ingredients: ["1 cup mashed cooked sweet potato", "80g crumbled paneer", "1/4 cup breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp oil", "Salt to taste"],
  instructions: ["Combine mashed sweet potato and paneer in a bowl.", "Add breadcrumbs, coriander, cumin powder, paprika and salt.", "Mix until the mixture holds together.", "Shape into small bite-sized pieces.", "Arrange on a lined baking tray and brush lightly with oil.", "Bake at 200°C for 15–18 minutes until lightly golden."]
},
{
  id: 635,
  name: "Cucumber Mint Yogurt Snack Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🥒",
  description: "Cool cucumber cups filled with refreshing mint yogurt.",
  ingredients: ["1 large cucumber", "1/2 cup thick yogurt", "1 tbsp chopped mint", "1/4 tsp roasted cumin powder", "1 tsp lemon juice", "1 tbsp pomegranate seeds", "Salt to taste"],
  instructions: ["Wash the cucumber and cut it into thick rounds.", "Scoop a small hollow into the centre of each round.", "Mix yogurt with mint, cumin powder, lemon juice and salt.", "Spoon the yogurt mixture into the cucumber rounds.", "Garnish with pomegranate seeds and serve chilled."]
},
{
  id: 636,
  name: "Cocoa Banana Peanut Oat Bites",
  category: "Snack",
  time: "15 min",
  emoji: "🍫",
  description: "No-bake snack bites made with banana, oats, peanut butter and cocoa.",
  ingredients: ["1 ripe banana", "1/2 cup rolled oats", "2 tbsp peanut butter", "1 tbsp unsweetened cocoa powder", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Mash the banana in a mixing bowl.", "Add oats, peanut butter and cocoa powder.", "Stir in chopped almonds and honey.", "Mix until a thick mixture forms.", "Shape into small balls and refrigerate for 20 minutes before serving."]
},
{
  id: 637,
  name: "Spinach Corn Cheese Breakfast Toast",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍞",
  description: "Toasted whole-wheat bread topped with spinach, sweet corn and melted cheese.",
  ingredients: ["2 whole-wheat bread slices", "1/2 cup chopped spinach", "1/4 cup boiled sweet corn", "2 tbsp grated cheese", "1 tbsp chopped onion", "1/4 tsp black pepper", "1 tsp butter", "Salt to taste"],
  instructions: ["Heat butter in a pan and sauté onion.", "Add spinach and sweet corn and cook until the spinach softens.", "Season with black pepper and salt.", "Spread the mixture over the bread slices.", "Sprinkle grated cheese on top.", "Toast until the bread is crisp and the cheese melts."]
},
{
  id: 638,
  name: "Pear Cinnamon Walnut Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍐",
  description: "Soft overnight oats with sweet pear, cinnamon and crunchy walnuts.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1 small pear", "1 tbsp chopped walnuts", "1 tsp chia seeds", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Combine oats, milk and chia seeds in a jar.", "Stir well and refrigerate overnight.", "Dice the pear into small pieces.", "Stir cinnamon powder into the oats.", "Top with pear, walnuts and honey before serving."]
},
{
  id: 639,
  name: "Vegetable Moong Dal Breakfast Pancakes",
  category: "Breakfast",
  time: "25 min",
  emoji: "🥞",
  description: "Protein-rich savory pancakes made with moong dal and finely chopped vegetables.",
  ingredients: ["1/2 cup yellow moong dal", "1/4 cup grated carrot", "2 tbsp chopped capsicum", "1 tbsp chopped coriander", "1/4 tsp cumin seeds", "1 small green chilli", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Soak moong dal for 2–3 hours and drain.", "Blend it with a little water into a smooth batter.", "Add carrot, capsicum, coriander, cumin seeds, chilli and salt.", "Heat a lightly oiled pan.", "Pour a ladle of batter and spread into a pancake.", "Cook both sides until golden and serve."]
},
{
  id: 640,
  name: "Roasted Vegetable Hummus Pita Pockets",
  category: "Lunch",
  time: "25 min",
  emoji: "🥙",
  description: "Pita pockets filled with roasted vegetables, hummus and fresh greens.",
  ingredients: ["2 whole-wheat pita breads", "1/2 cup chopped zucchini", "1/2 cup chopped bell pepper", "1/4 cup chopped onion", "4 tbsp hummus", "1 tsp olive oil", "1/4 tsp paprika", "1/2 cup shredded lettuce", "Salt to taste"],
  instructions: ["Toss zucchini, bell pepper and onion with olive oil, paprika and salt.", "Roast at 200°C until the vegetables are tender.", "Warm the pita breads and cut them in half.", "Spread hummus inside each pocket.", "Fill with lettuce and roasted vegetables.", "Serve while the vegetables are warm."]
},
{
  id: 641,
  name: "Creamy Avocado Chickpea Pasta Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥑",
  description: "A chilled pasta salad with chickpeas and a smooth avocado dressing.",
  ingredients: ["1 cup cooked pasta", "1/2 cup cooked chickpeas", "1/2 ripe avocado", "1/4 cup chopped cucumber", "1/4 cup chopped cherry tomatoes", "1 tbsp lemon juice", "1 tbsp plain yogurt", "Salt and pepper to taste"],
  instructions: ["Cook pasta according to package instructions and allow it to cool.", "Mash avocado with lemon juice and yogurt.", "Season the dressing with salt and pepper.", "Combine pasta, chickpeas, cucumber and tomatoes.", "Add the avocado dressing and toss until coated.", "Serve chilled."]
},
{
  id: 642,
  name: "Lemon Coriander Vegetable Quinoa",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "A light quinoa bowl with colourful vegetables and fresh coriander.",
  ingredients: ["1 cup cooked quinoa", "1/4 cup chopped carrots", "1/4 cup green peas", "1/4 cup chopped bell pepper", "1 tbsp lemon juice", "1 tbsp chopped coriander", "1/2 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Heat olive oil in a pan.", "Add carrots, peas and bell pepper and sauté until tender.", "Add cumin powder and salt.", "Stir in the cooked quinoa.", "Turn off the heat and add lemon juice and coriander.", "Mix gently and serve warm."]
},
{
  id: 643,
  name: "Mushroom Spinach Paneer Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "A comforting curry with mushrooms, paneer and spinach in a tomato-based gravy.",
  ingredients: ["100g paneer cubes", "1 cup sliced mushrooms", "1 cup chopped spinach", "1 medium tomato", "1/2 onion", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "1/2 cup water", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté chopped onion.", "Add tomato, turmeric and coriander powder.", "Cook until the tomato softens.", "Add mushrooms and water, then simmer until tender.", "Stir in spinach and cook until wilted.", "Add paneer cubes and salt.", "Simmer for 3 minutes and serve."]
},
{
  id: 644,
  name: "Sweet Potato Black Bean Coconut Stew",
  category: "Dinner",
  time: "35 min",
  emoji: "🍲",
  description: "A hearty stew with sweet potato, black beans and a mild coconut broth.",
  ingredients: ["1 medium sweet potato", "1/2 cup cooked black beans", "1/2 cup coconut milk", "1/2 cup chopped tomato", "1/4 cup chopped onion", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 cup vegetable broth", "1 tsp oil", "Salt to taste"],
  instructions: ["Peel and dice the sweet potato.", "Heat oil in a pot and sauté onion.", "Add tomato, cumin powder and paprika.", "Stir in sweet potato and vegetable broth.", "Cover and simmer until the sweet potato is tender.", "Add black beans and coconut milk.", "Cook gently for 5 minutes and serve."]
},
{
  id: 645,
  name: "Baked Broccoli Paneer Cheese Cups",
  category: "Snack",
  time: "25 min",
  emoji: "🥦",
  description: "Small baked cups filled with broccoli, paneer and melted cheese.",
  ingredients: ["1 cup finely chopped broccoli", "80g crumbled paneer", "1/4 cup grated cheese", "2 tbsp breadcrumbs", "1 tbsp plain yogurt", "1/4 tsp black pepper", "1/4 tsp garlic powder", "Salt to taste"],
  instructions: ["Steam broccoli until just tender and allow it to cool.", "Mix broccoli, paneer, cheese, breadcrumbs and yogurt.", "Add black pepper, garlic powder and salt.", "Divide the mixture into lightly greased muffin cups.", "Bake at 190°C for 15–18 minutes until set and lightly golden.", "Cool slightly before removing and serving."]
},
{
  id: 646,
  name: "Crispy Baked Chickpea Carrot Nuggets",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Golden baked nuggets made with chickpeas, grated carrot and herbs.",
  ingredients: ["1 cup cooked chickpeas", "1/2 cup grated carrot", "1/4 cup breadcrumbs", "1 tbsp chopped parsley", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Mash the chickpeas in a bowl.", "Add grated carrot, breadcrumbs and parsley.", "Mix in cumin powder, paprika and salt.", "Shape into small nuggets.", "Place on a lined baking tray and brush lightly with olive oil.", "Bake at 200°C for 18–20 minutes, turning halfway through."]
},
{
  id: 647,
  name: "Apple Cinnamon Cottage Cheese Bowl",
  category: "Snack",
  time: "10 min",
  emoji: "🍎",
  description: "A simple snack bowl with creamy cottage cheese, fresh apple and cinnamon.",
  ingredients: ["1/2 cup cottage cheese", "1 small apple", "1 tbsp chopped walnuts", "1/4 tsp cinnamon powder", "1 tsp honey", "1 tbsp rolled oats"],
  instructions: ["Spoon cottage cheese into a serving bowl.", "Wash and dice the apple.", "Arrange apple pieces over the cottage cheese.", "Sprinkle with cinnamon and rolled oats.", "Add chopped walnuts and drizzle with honey."]
},
{
  id: 648,
  name: "Masala Roasted Pumpkin Seeds",
  category: "Snack",
  time: "15 min",
  emoji: "🎃",
  description: "Crunchy pumpkin seeds roasted with a mild blend of Indian spices.",
  ingredients: ["1/2 cup pumpkin seeds", "1 tsp olive oil", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/4 tsp paprika", "A pinch of black pepper", "Salt to taste"],
  instructions: ["Pat the pumpkin seeds dry if they are freshly removed from a pumpkin.", "Toss the seeds with olive oil, turmeric, cumin powder, paprika, pepper and salt.", "Spread them in a single layer on a baking tray.", "Bake at 170°C for 10–12 minutes, stirring once.", "Allow to cool before serving."]
},
{
  id: 649,
  name: "Ragi Banana Breakfast Waffles",
  category: "Breakfast",
  time: "20 min",
  emoji: "🧇",
  description: "Soft, lightly sweet waffles made with nutritious ragi flour and ripe banana.",
  ingredients: ["1/2 cup ragi flour", "1/4 cup whole-wheat flour", "1 ripe banana", "1/2 cup milk", "1/2 tsp baking powder", "1 tsp honey", "1/4 tsp cinnamon powder", "1 tsp oil"],
  instructions: ["Mash the banana in a mixing bowl.", "Add ragi flour, whole-wheat flour and baking powder.", "Pour in milk and add honey and cinnamon.", "Mix into a smooth, thick batter.", "Lightly grease a waffle maker and add the batter.", "Cook until the waffles are set and lightly crisp."]
},
{
  id: 650,
  name: "Tomato Paneer Breakfast Poha",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍅",
  description: "A colourful poha breakfast with tomatoes, paneer and fresh coriander.",
  ingredients: ["1 cup thick poha", "80g crumbled paneer", "1 medium tomato", "1/4 cup chopped onion", "1/4 tsp turmeric", "1/2 tsp mustard seeds", "1 tbsp chopped coriander", "1 tsp oil", "Salt to taste"],
  instructions: ["Rinse poha briefly and allow it to soften.", "Heat oil in a pan and add mustard seeds.", "Add onion and sauté until soft.", "Add chopped tomato, turmeric and salt.", "Stir in paneer and cook for 2 minutes.", "Add softened poha and mix gently.", "Garnish with coriander and serve."]
},
{
  id: 651,
  name: "Pineapple Coconut Chia Pudding",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍍",
  description: "A tropical chia pudding with pineapple pieces and creamy coconut milk.",
  ingredients: ["3 tbsp chia seeds", "1/2 cup coconut milk", "1/4 cup plain yogurt", "1/2 cup chopped pineapple", "1 tsp honey", "1 tbsp toasted coconut"],
  instructions: ["Combine chia seeds, coconut milk and yogurt.", "Add honey and stir thoroughly.", "Refrigerate for at least 3 hours or until thickened.", "Stir the pudding before serving.", "Top with pineapple and toasted coconut."]
},
{
  id: 652,
  name: "Roasted Beetroot Paneer Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "A vibrant salad with roasted beetroot, paneer and a refreshing lemon dressing.",
  ingredients: ["1 medium beetroot", "100g paneer cubes", "1/2 cup chopped cucumber", "1/4 cup chopped lettuce", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped mint", "Salt and pepper to taste"],
  instructions: ["Peel and dice the beetroot.", "Toss with a little olive oil and roast at 200°C until tender.", "Allow the beetroot to cool slightly.", "Arrange lettuce and cucumber in a bowl.", "Add roasted beetroot and paneer cubes.", "Mix lemon juice, mint, salt and pepper.", "Drizzle the dressing over the salad and serve."]
},
{
  id: 653,
  name: "Creamy Broccoli Corn Rice Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥦",
  description: "A comforting rice bowl with broccoli, sweet corn and a light yogurt sauce.",
  ingredients: ["1 cup cooked rice", "1/2 cup broccoli florets", "1/4 cup boiled sweet corn", "2 tbsp plain yogurt", "1 tbsp grated cheese", "1/4 tsp black pepper", "1/4 tsp garlic powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Steam broccoli until just tender.", "Heat olive oil in a pan and add sweet corn.", "Add broccoli, garlic powder, pepper and salt.", "Mix yogurt with grated cheese in a small bowl.", "Place cooked rice in a serving bowl.", "Add the vegetables and spoon the yogurt sauce over them."]
},
{
  id: 654,
  name: "Herbed White Bean Vegetable Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A filling wrap with mashed white beans, fresh vegetables and aromatic herbs.",
  ingredients: ["2 whole-wheat tortillas", "1 cup cooked white beans", "1/4 cup chopped cucumber", "1/4 cup grated carrot", "1/4 cup chopped bell pepper", "1 tbsp lemon juice", "1 tbsp chopped parsley", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Mash the white beans with a fork.", "Add lemon juice, parsley, olive oil, salt and pepper.", "Spread the bean mixture over the tortillas.", "Add cucumber, carrot and bell pepper.", "Roll each tortilla tightly.", "Cut in half and serve."]
},
{
  id: 655,
  name: "Vegetable Tofu Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A mild coconut curry with tofu and colourful vegetables.",
  ingredients: ["150g firm tofu", "1/2 cup chopped carrots", "1/2 cup cauliflower florets", "1/2 cup coconut milk", "1/2 onion", "1/2 tsp coriander powder", "1/4 tsp turmeric", "1 tsp oil", "1/2 cup water", "Salt to taste"],
  instructions: ["Cut tofu into bite-sized cubes.", "Heat oil in a pan and sauté chopped onion.", "Add turmeric and coriander powder.", "Add carrots, cauliflower and water.", "Cover and cook until the vegetables are tender.", "Stir in coconut milk and tofu.", "Simmer gently for 5 minutes and serve."]
},
{
  id: 656,
  name: "Spinach Lentil Tomato Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "A wholesome rice dish with lentils, spinach and a gently spiced tomato base.",
  ingredients: ["1/2 cup cooked rice", "1/2 cup cooked lentils", "1 cup chopped spinach", "1 medium tomato", "1/4 cup chopped onion", "1/4 tsp turmeric", "1/2 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion.", "Add chopped tomato, turmeric and cumin powder.", "Cook until the tomato becomes soft.", "Add cooked lentils and stir well.", "Mix in spinach and cook until wilted.", "Add cooked rice and salt.", "Stir gently and heat through before serving."]
},
{
  id: 657,
  name: "Roasted Vegetable Tomato Polenta",
  category: "Dinner",
  time: "35 min",
  emoji: "🍅",
  description: "Creamy polenta served with roasted vegetables and a simple tomato sauce.",
  ingredients: ["1/2 cup cornmeal", "2 cups vegetable broth", "1/2 cup chopped zucchini", "1/2 cup chopped bell pepper", "1/2 cup tomato puree", "1 tbsp grated cheese", "1 tsp olive oil", "1/2 tsp dried oregano", "Salt and pepper to taste"],
  instructions: ["Toss zucchini and bell pepper with olive oil and roast at 200°C until tender.", "Bring vegetable broth to a gentle boil.", "Gradually whisk in cornmeal.", "Cook over low heat, stirring until thick and creamy.", "Heat tomato puree with oregano, salt and pepper.", "Serve polenta topped with tomato sauce and roasted vegetables.", "Finish with grated cheese."]
},
{
  id: 658,
  name: "Baked Zucchini Paneer Croquettes",
  category: "Snack",
  time: "25 min",
  emoji: "🥒",
  description: "Golden baked croquettes made with zucchini, paneer and whole-wheat breadcrumbs.",
  ingredients: ["1 cup grated zucchini", "100g crumbled paneer", "1/4 cup breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1/4 tsp black pepper", "1 tsp oil", "Salt to taste"],
  instructions: ["Grate the zucchini and squeeze out excess moisture.", "Combine zucchini, paneer and breadcrumbs.", "Add coriander, cumin powder, pepper and salt.", "Shape the mixture into small croquettes.", "Place on a lined baking tray and brush lightly with oil.", "Bake at 200°C for 18–20 minutes, turning once."]
},
{
  id: 659,
  name: "Mango Peanut Yogurt Snack Bowl",
  category: "Snack",
  time: "10 min",
  emoji: "🥭",
  description: "A creamy yogurt bowl topped with mango pieces and crunchy roasted peanuts.",
  ingredients: ["1/2 cup plain yogurt", "1/2 cup chopped mango", "1 tbsp roasted peanuts", "1 tbsp rolled oats", "1 tsp honey", "1 pinch cardamom powder"],
  instructions: ["Spoon yogurt into a serving bowl.", "Stir in cardamom powder and honey.", "Arrange chopped mango over the yogurt.", "Sprinkle roasted peanuts and rolled oats on top.", "Serve immediately."]
},
{
  id: 660,
  name: "Crispy Baked Masala Lotus Stem",
  category: "Snack",
  time: "25 min",
  emoji: "🌱",
  description: "Thin lotus stem slices baked with a crunchy coating and mild Indian spices.",
  ingredients: ["1 cup thin lotus stem slices", "2 tbsp chickpea flour", "1 tsp rice flour", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp oil", "Salt to taste"],
  instructions: ["Wash the lotus stem slices thoroughly and pat dry.", "Mix chickpea flour, rice flour, turmeric, cumin powder, paprika and salt.", "Add the lotus stem slices and toss until coated.", "Arrange in a single layer on a lined baking tray.", "Brush lightly with oil.", "Bake at 200°C for 18–22 minutes, turning halfway through.", "Allow to cool slightly before serving."]
},
{
  id: 661,
  name: "Chocolate Ragi Banana Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft ragi pancakes with banana and cocoa for a naturally sweet breakfast.",
  ingredients: ["1/2 cup ragi flour", "1 ripe banana", "1 tbsp unsweetened cocoa powder", "1/4 cup milk", "1/4 tsp baking powder", "1 tsp honey", "1 tsp oil"],
  instructions: ["Mash the banana in a bowl.", "Add ragi flour, cocoa powder and baking powder.", "Pour in milk and honey, then mix into a smooth batter.", "Heat a lightly oiled pan.", "Pour small portions of batter into the pan.", "Cook both sides until set and serve warm."]
},
{
  id: 662,
  name: "Vegetable Paneer Breakfast Semiya",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍜",
  description: "A savoury vermicelli breakfast with vegetables, paneer and mild spices.",
  ingredients: ["1 cup roasted vermicelli", "80g crumbled paneer", "1/4 cup chopped carrots", "1/4 cup green peas", "1/4 cup chopped onion", "1/2 tsp mustard seeds", "1/4 tsp turmeric", "1 1/2 cups water", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add mustard seeds.", "Add onion, carrots and peas and sauté briefly.", "Add turmeric and salt.", "Pour in water and bring to a boil.", "Add roasted vermicelli and cook until tender.", "Fold in crumbled paneer and cook for another 2 minutes."]
},
{
  id: 663,
  name: "Strawberry Banana Cottage Cheese Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍓",
  description: "A creamy breakfast bowl with cottage cheese, fresh strawberries and banana.",
  ingredients: ["1/2 cup cottage cheese", "1/2 cup chopped strawberries", "1 small banana", "1 tbsp rolled oats", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Spoon cottage cheese into a serving bowl.", "Slice the banana and chop the strawberries.", "Arrange the fruit over the cottage cheese.", "Sprinkle rolled oats and chopped almonds on top.", "Drizzle with honey and serve."]
},
{
  id: 664,
  name: "Roasted Pumpkin Lentil Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🎃",
  description: "A satisfying salad with roasted pumpkin, lentils and fresh herbs.",
  ingredients: ["1 cup pumpkin cubes", "1/2 cup cooked lentils", "1/4 cup chopped cucumber", "1 tbsp chopped parsley", "1 tbsp lemon juice", "1 tsp olive oil", "1/4 tsp cumin powder", "Salt and pepper to taste"],
  instructions: ["Toss pumpkin cubes with olive oil, cumin powder and salt.", "Roast at 200°C until tender and lightly golden.", "Allow the pumpkin to cool slightly.", "Combine lentils, cucumber and parsley in a bowl.", "Add roasted pumpkin.", "Dress with lemon juice and black pepper, then toss gently."]
},
{
  id: 665,
  name: "Creamy Carrot Hummus Pita Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "A colourful pita sandwich filled with carrot hummus and crunchy vegetables.",
  ingredients: ["2 whole-wheat pita breads", "1/2 cup cooked chickpeas", "1/2 cup grated carrot", "1 tbsp tahini", "1 tbsp lemon juice", "1/4 cup chopped cucumber", "1/4 cup shredded lettuce", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Blend chickpeas, carrot, tahini, lemon juice and olive oil.", "Add a little water if needed to make a smooth hummus.", "Season with salt.", "Warm the pita breads and cut them open.", "Spread carrot hummus inside each pita.", "Add cucumber and lettuce, then serve."]
},
{
  id: 666,
  name: "Lemon Garlic Paneer Couscous Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "A fresh couscous salad with golden paneer and a light garlic lemon dressing.",
  ingredients: ["1 cup cooked couscous", "100g paneer cubes", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "1 garlic clove", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped coriander", "Salt and pepper to taste"],
  instructions: ["Heat half the olive oil in a pan.", "Add paneer cubes and cook until lightly golden.", "Place couscous, cucumber and tomato in a bowl.", "Mix remaining olive oil with lemon juice and finely grated garlic.", "Add paneer and coriander to the couscous.", "Pour over the dressing, season and toss gently."]
},
{
  id: 667,
  name: "Methi Mushroom Paneer Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "A flavourful curry combining mushrooms, paneer and fresh fenugreek leaves.",
  ingredients: ["100g paneer cubes", "1 cup sliced mushrooms", "1/2 cup chopped fresh methi leaves", "1 medium tomato", "1/2 onion", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "1/2 cup water", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté chopped onion.", "Add tomato, turmeric and coriander powder.", "Cook until the tomato softens.", "Add mushrooms and water, then simmer until tender.", "Stir in methi leaves and cook for 3–4 minutes.", "Add paneer cubes and salt.", "Simmer briefly and serve warm."]
},
{
  id: 668,
  name: "Vegetable Chickpea Coconut Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A fragrant rice dish with chickpeas, vegetables and a gentle coconut flavour.",
  ingredients: ["1 cup basmati rice", "1/2 cup cooked chickpeas", "1/4 cup chopped carrots", "1/4 cup green peas", "1/2 cup coconut milk", "1 1/2 cups water", "1/2 tsp cumin seeds", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Rinse the rice thoroughly.", "Heat oil in a pot and add cumin seeds.", "Add carrots, peas and turmeric.", "Stir in chickpeas and rinsed rice.", "Add coconut milk, water and salt.", "Cover and cook until the rice is tender.", "Rest for a few minutes, fluff gently and serve."]
},
{
  id: 669,
  name: "Creamy Tomato Broccoli Pasta Bake",
  category: "Dinner",
  time: "35 min",
  emoji: "🍝",
  description: "Baked pasta with broccoli in a creamy tomato sauce and a light cheese topping.",
  ingredients: ["1 cup cooked pasta", "1/2 cup broccoli florets", "1/2 cup tomato puree", "1/4 cup milk", "2 tbsp grated cheese", "1 garlic clove", "1/4 tsp dried oregano", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Steam broccoli until just tender.", "Heat olive oil and sauté chopped garlic.", "Add tomato puree, oregano, salt and pepper.", "Stir in milk and simmer until slightly creamy.", "Combine the sauce with cooked pasta and broccoli.", "Transfer to a baking dish and sprinkle cheese on top.", "Bake at 190°C for 12–15 minutes until lightly golden."]
},
{
  id: 670,
  name: "Baked Corn Spinach Potato Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🥔",
  description: "Crispy baked bites made with potato, spinach and sweet corn.",
  ingredients: ["1 cup mashed boiled potato", "1/2 cup chopped spinach", "1/4 cup boiled sweet corn", "1/4 cup breadcrumbs", "1/4 tsp cumin powder", "1/4 tsp black pepper", "1 tsp oil", "Salt to taste"],
  instructions: ["Allow the mashed potato to cool.", "Mix potato, spinach and sweet corn in a bowl.", "Add breadcrumbs, cumin powder, pepper and salt.", "Shape the mixture into small bite-sized balls.", "Arrange on a lined baking tray and brush lightly with oil.", "Bake at 200°C for 18–20 minutes, turning once."]
},
{
  id: 671,
  name: "Cinnamon Apple Almond Oat Cups",
  category: "Snack",
  time: "25 min",
  emoji: "🍎",
  description: "Small baked oat cups filled with apple and a hint of cinnamon.",
  ingredients: ["1 cup rolled oats", "1 small apple", "1 ripe banana", "2 tbsp milk", "1 tbsp chopped almonds", "1/2 tsp cinnamon powder", "1/4 tsp baking powder"],
  instructions: ["Preheat the oven to 180°C.", "Mash the banana in a bowl.", "Add oats, milk, baking powder and cinnamon.", "Fold in finely diced apple and chopped almonds.", "Spoon the mixture into lightly greased muffin cups.", "Bake for 18–20 minutes until set.", "Cool slightly before serving."]
},
{
  id: 672,
  name: "Lemon Pepper Roasted Chickpea Cups",
  category: "Snack",
  time: "25 min",
  emoji: "🍋",
  description: "Crunchy roasted chickpeas seasoned with lemon, black pepper and herbs.",
  ingredients: ["1 cup cooked chickpeas", "1 tsp olive oil", "1/2 tsp lemon zest", "1/4 tsp black pepper", "1/4 tsp garlic powder", "1/4 tsp dried oregano", "Salt to taste"],
  instructions: ["Drain and pat the chickpeas dry.", "Toss with olive oil, lemon zest, black pepper and garlic powder.", "Add oregano and salt and mix well.", "Spread chickpeas in a single layer on a baking tray.", "Bake at 200°C for 20–25 minutes, stirring halfway through.", "Cool before serving."]
},
{
  id: 673,
  name: "Carrot Ginger Breakfast Dalia",
  category: "Breakfast",
  time: "25 min",
  emoji: "🥣",
  description: "A warm savoury broken wheat porridge with carrots, ginger and mild spices.",
  ingredients: ["1/2 cup broken wheat", "1/2 cup grated carrot", "1 tbsp chopped onion", "1/2 tsp grated ginger", "1/4 tsp cumin seeds", "1/4 tsp turmeric", "2 cups water", "1 tsp oil", "Salt to taste"],
  instructions: ["Rinse the broken wheat thoroughly.", "Heat oil in a pot and add cumin seeds.", "Add onion and ginger and sauté briefly.", "Stir in grated carrot and turmeric.", "Add broken wheat, water and salt.", "Cover and simmer until the wheat is soft, stirring occasionally.", "Serve warm."]
},
{
  id: 674,
  name: "Chocolate Strawberry Overnight Quinoa",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍓",
  description: "A chilled quinoa breakfast with cocoa, strawberries and creamy yogurt.",
  ingredients: ["1/2 cup cooked quinoa", "1/4 cup plain yogurt", "1/4 cup milk", "1 tbsp unsweetened cocoa powder", "1/2 cup chopped strawberries", "1 tsp honey", "1 tbsp chopped almonds"],
  instructions: ["Combine cooked quinoa, yogurt and milk in a bowl.", "Stir in cocoa powder and honey.", "Cover and refrigerate for at least 2 hours.", "Stir before serving and add a little milk if needed.", "Top with strawberries and chopped almonds."]
},
{
  id: 675,
  name: "Vegetable Paneer Breakfast Uttapam",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savoury uttapam topped with colourful vegetables and crumbled paneer.",
  ingredients: ["1 cup dosa batter", "60g crumbled paneer", "2 tbsp chopped onion", "2 tbsp chopped tomato", "2 tbsp chopped capsicum", "1 tbsp chopped coriander", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix the chopped vegetables and coriander in a bowl.", "Heat a lightly oiled pan.", "Pour a ladle of dosa batter and spread into a thick circle.", "Sprinkle the vegetable mixture and paneer over the top.", "Drizzle a little oil around the edges.", "Cook on low heat until the base is golden and the top is set.", "Flip briefly if needed and serve warm."]
},
{
  id: 676,
  name: "Chickpea Avocado Vegetable Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥑",
  description: "A filling sandwich with mashed chickpeas, avocado and crunchy vegetables.",
  ingredients: ["4 whole-wheat bread slices", "1/2 cup cooked chickpeas", "1/2 ripe avocado", "1/4 cup grated carrot", "1/4 cup chopped cucumber", "1 tbsp lemon juice", "1 tbsp chopped coriander", "Salt and pepper to taste"],
  instructions: ["Mash the chickpeas and avocado together.", "Add lemon juice, coriander, salt and pepper.", "Spread the mixture over two bread slices.", "Add grated carrot and cucumber.", "Cover with the remaining bread slices.", "Cut in half and serve."]
},
{
  id: 677,
  name: "Roasted Cauliflower Chickpea Couscous",
  category: "Lunch",
  time: "25 min",
  emoji: "🥙",
  description: "A satisfying couscous bowl with roasted cauliflower, chickpeas and herbs.",
  ingredients: ["1 cup cooked couscous", "1 cup cauliflower florets", "1/2 cup cooked chickpeas", "1 tbsp lemon juice", "1 tsp olive oil", "1/2 tsp paprika", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Toss cauliflower with olive oil, paprika and salt.", "Roast at 200°C until tender and lightly golden.", "Place cooked couscous in a bowl.", "Add chickpeas and roasted cauliflower.", "Sprinkle chopped parsley over the mixture.", "Add lemon juice and black pepper, toss gently and serve."]
},
{
  id: 678,
  name: "Creamy Beetroot White Bean Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A colourful wrap filled with beetroot, mashed white beans and fresh greens.",
  ingredients: ["2 whole-wheat tortillas", "1/2 cup cooked white beans", "1/2 cup grated cooked beetroot", "2 tbsp plain yogurt", "1/4 cup shredded lettuce", "1 tbsp lemon juice", "1/4 tsp cumin powder", "Salt and pepper to taste"],
  instructions: ["Mash the white beans with a fork.", "Mix in grated beetroot, yogurt and lemon juice.", "Add cumin powder, salt and pepper.", "Spread the mixture over the tortillas.", "Add shredded lettuce.", "Roll tightly and serve."]
},
{
  id: 679,
  name: "Vegetable Soya Chunk Tomato Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "A hearty tomato curry with soya chunks and mixed vegetables.",
  ingredients: ["1/2 cup dry soya chunks", "1/2 cup chopped carrots", "1/4 cup green peas", "1 medium tomato", "1/2 onion", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1/2 tsp cumin seeds", "1 tsp oil", "1 cup water", "Salt to taste"],
  instructions: ["Soak soya chunks in hot water until soft, then drain and rinse.", "Heat oil in a pan and add cumin seeds.", "Add chopped onion and sauté until soft.", "Add tomato, turmeric and coriander powder.", "Stir in carrots, peas, soya chunks and water.", "Cover and simmer until the vegetables are tender.", "Season with salt and serve warm."]
},
{
  id: 680,
  name: "Spinach Corn Paneer Coconut Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🥥",
  description: "A creamy rice dish with spinach, sweet corn, paneer and coconut milk.",
  ingredients: ["1 cup cooked rice", "1/2 cup chopped spinach", "1/4 cup boiled sweet corn", "80g paneer cubes", "1/4 cup coconut milk", "1/4 tsp cumin powder", "1 tsp oil", "Salt and pepper to taste"],
  instructions: ["Heat oil in a pan.", "Add spinach and cook until wilted.", "Stir in sweet corn, cumin powder and salt.", "Add paneer cubes and coconut milk.", "Simmer gently for 2–3 minutes.", "Fold in cooked rice and black pepper.", "Heat through and serve."]
},
{
  id: 681,
  name: "Lemon Herb Vegetable Lentil Stew",
  category: "Dinner",
  time: "35 min",
  emoji: "🍲",
  description: "A nourishing lentil stew with vegetables, herbs and a fresh lemon finish.",
  ingredients: ["1/2 cup brown lentils", "1/2 cup chopped carrots", "1/2 cup chopped zucchini", "1/4 cup chopped tomato", "1/2 onion", "3 cups vegetable broth", "1/2 tsp dried thyme", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Rinse the lentils thoroughly.", "Heat olive oil in a pot and sauté onion.", "Add tomato, carrots and zucchini.", "Stir in lentils, vegetable broth and thyme.", "Bring to a boil, then simmer until the lentils are tender.", "Season with salt and pepper.", "Add lemon juice just before serving."]
},
{
  id: 682,
  name: "Baked Cauliflower Oat Cheese Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥦",
  description: "Golden baked patties made with cauliflower, oats and a little cheese.",
  ingredients: ["1 cup finely chopped steamed cauliflower", "1/2 cup rolled oats", "1/4 cup grated cheese", "1 tbsp chopped coriander", "1/4 tsp garlic powder", "1/4 tsp black pepper", "1 tbsp plain yogurt", "Salt to taste"],
  instructions: ["Allow steamed cauliflower to cool and remove excess moisture.", "Pulse the oats briefly into a coarse flour.", "Combine cauliflower, oats, cheese and coriander.", "Add garlic powder, pepper, yogurt and salt.", "Shape into small flat patties.", "Place on a lined tray and bake at 200°C for 18–20 minutes, turning once."]
},
{
  id: 683,
  name: "Coconut Sesame Banana Oat Balls",
  category: "Snack",
  time: "15 min",
  emoji: "🥥",
  description: "No-bake snack balls made with banana, oats, sesame and coconut.",
  ingredients: ["1 ripe banana", "1/2 cup rolled oats", "2 tbsp grated coconut", "1 tbsp sesame seeds", "1 tbsp peanut butter", "1 tsp honey"],
  instructions: ["Mash the banana in a bowl.", "Add rolled oats, coconut and sesame seeds.", "Stir in peanut butter and honey.", "Mix until the ingredients hold together.", "Shape into small balls.", "Refrigerate for 20–30 minutes before serving."]
},
{
  id: 684,
  name: "Crispy Roasted Garlic Green Peas",
  category: "Snack",
  time: "25 min",
  emoji: "🟢",
  description: "Crunchy roasted green peas seasoned with garlic and mild herbs.",
  ingredients: ["1 cup cooked green peas", "1 tsp olive oil", "1/4 tsp garlic powder", "1/4 tsp paprika", "1/4 tsp dried oregano", "Salt and black pepper to taste"],
  instructions: ["Drain the cooked peas and pat them dry.", "Toss with olive oil, garlic powder, paprika and oregano.", "Season with salt and black pepper.", "Spread the peas in a single layer on a baking tray.", "Bake at 190°C for 20–25 minutes, stirring occasionally.", "Allow to cool before serving."]
},
{
  id: 685,
  name: "Spinach Mushroom Breakfast Toast",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍞",
  description: "Toasted whole wheat bread topped with sautéed spinach, mushrooms, and a light layer of cheese.",
  ingredients: ["2 slices whole wheat bread", "1 cup chopped spinach", "½ cup sliced mushrooms", "2 tbsp grated cheese", "1 tsp olive oil", "Salt", "Black pepper"],
  instructions: ["Toast the bread slices until crisp.", "Heat olive oil in a pan and sauté the mushrooms.", "Add spinach, salt, and pepper, then cook until wilted.", "Spoon the mixture over the toast and sprinkle with cheese.", "Serve warm."]
},
{
  id: 686,
  name: "Dates Almond Breakfast Porridge",
  category: "Breakfast",
  time: "12 min",
  emoji: "🥣",
  description: "Creamy oats sweetened naturally with chopped dates and topped with crunchy almonds.",
  ingredients: ["½ cup rolled oats", "1 cup milk", "3 chopped dates", "1 tbsp sliced almonds", "¼ tsp cinnamon", "1 tsp chia seeds"],
  instructions: ["Combine oats and milk in a saucepan.", "Cook over low heat, stirring until creamy.", "Stir in the chopped dates and cinnamon.", "Transfer to a bowl and top with almonds and chia seeds.", "Serve warm."]
},
{
  id: 687,
  name: "Savory Carrot Corn Breakfast Muffins",
  category: "Breakfast",
  time: "30 min",
  emoji: "🧁",
  description: "Soft baked savory muffins filled with grated carrot, sweet corn, and herbs.",
  ingredients: ["1 cup whole wheat flour", "½ cup grated carrot", "½ cup sweet corn", "¼ cup plain yogurt", "¼ cup milk", "1 tbsp olive oil", "1 tsp baking powder", "½ tsp mixed herbs", "Salt"],
  instructions: ["Preheat the oven to 180°C and prepare a muffin tray.", "Mix the flour, baking powder, herbs, and salt in a bowl.", "Add carrot, corn, yogurt, milk, and olive oil.", "Stir until just combined.", "Divide the mixture into muffin cups and bake for 18–22 minutes.", "Cool slightly before serving."]
},
{
  id: 688,
  name: "Cucumber Paneer Hummus Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A refreshing whole wheat wrap filled with hummus, paneer, cucumber, and crunchy vegetables.",
  ingredients: ["1 whole wheat tortilla", "½ cup crumbled paneer", "2 tbsp hummus", "½ cucumber, sliced", "¼ cup shredded cabbage", "¼ cup grated carrot", "½ tsp lemon juice", "Black pepper"],
  instructions: ["Spread hummus evenly over the tortilla.", "Add paneer, cucumber, cabbage, and carrot.", "Sprinkle with lemon juice and black pepper.", "Fold in the sides and roll tightly.", "Cut in half and serve."]
},
{
  id: 689,
  name: "Roasted Sweet Corn Lentil Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A colourful salad combining tender lentils, roasted corn, tomatoes, and fresh coriander.",
  ingredients: ["½ cup cooked lentils", "½ cup sweet corn", "½ cup chopped tomatoes", "¼ cup chopped cucumber", "1 tbsp lemon juice", "1 tsp olive oil", "2 tbsp chopped coriander", "Salt", "Black pepper"],
  instructions: ["Roast the corn in a pan until lightly golden.", "Add cooked lentils, corn, tomatoes, and cucumber to a bowl.", "Whisk lemon juice, olive oil, salt, and pepper.", "Pour the dressing over the salad.", "Garnish with coriander and toss before serving."]
},
{
  id: 690,
  name: "Creamy Spinach Chickpea Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "Mashed chickpeas mixed with creamy yogurt and spinach, served between toasted bread slices.",
  ingredients: ["4 slices whole wheat bread", "½ cup cooked chickpeas", "½ cup chopped spinach", "2 tbsp plain yogurt", "1 tsp lemon juice", "¼ tsp roasted cumin powder", "Salt", "Black pepper"],
  instructions: ["Mash the chickpeas in a bowl.", "Mix in yogurt, lemon juice, cumin, salt, and pepper.", "Fold in the chopped spinach.", "Spread the filling over two bread slices.", "Cover with the remaining slices and toast lightly."]
},
{
  id: 691,
  name: "Tomato Basil Vegetable Couscous",
  category: "Lunch",
  time: "20 min",
  emoji: "🍅",
  description: "Fluffy couscous tossed with colourful vegetables, tomato, and fragrant fresh basil.",
  ingredients: ["½ cup couscous", "½ cup hot vegetable broth", "½ cup chopped tomatoes", "¼ cup diced bell pepper", "¼ cup chopped zucchini", "1 tsp olive oil", "1 tbsp chopped basil", "Salt", "Black pepper"],
  instructions: ["Place couscous in a bowl and pour over hot vegetable broth.", "Cover for 5 minutes, then fluff with a fork.", "Heat olive oil in a pan and cook the bell pepper and zucchini.", "Add tomatoes and cook until slightly softened.", "Mix the vegetables into the couscous.", "Season with basil, salt, and pepper."]
},
{
  id: 692,
  name: "Paneer Peas Spinach Rice Bowl",
  category: "Dinner",
  time: "25 min",
  emoji: "🍚",
  description: "A comforting rice bowl with golden paneer cubes, green peas, and gently spiced spinach.",
  ingredients: ["1 cup cooked rice", "½ cup paneer cubes", "½ cup green peas", "1 cup chopped spinach", "1 small chopped tomato", "½ tsp cumin seeds", "½ tsp coriander powder", "1 tsp olive oil", "Salt"],
  instructions: ["Heat olive oil in a pan and add cumin seeds.", "Add tomato and coriander powder, then cook until softened.", "Stir in peas and a splash of water.", "Add spinach and cook until wilted.", "Add paneer cubes and season with salt.", "Serve the mixture over cooked rice."]
},
{
  id: 693,
  name: "Creamy Pumpkin White Bean Pasta",
  category: "Dinner",
  time: "30 min",
  emoji: "🍝",
  description: "Pasta coated in a smooth pumpkin sauce with white beans and mild herbs.",
  ingredients: ["1 cup cooked pasta", "½ cup pumpkin puree", "½ cup cooked white beans", "¼ cup milk", "1 small garlic clove, minced", "1 tsp olive oil", "½ tsp dried oregano", "2 tbsp grated cheese", "Salt", "Black pepper"],
  instructions: ["Cook the pasta according to the package instructions.", "Heat olive oil in a pan and sauté the garlic briefly.", "Add pumpkin puree, milk, oregano, salt, and pepper.", "Stir until the sauce becomes smooth and warm.", "Add white beans and cooked pasta.", "Mix well and finish with grated cheese."]
},
{
  id: 694,
  name: "Lemon Ginger Vegetable Millet",
  category: "Dinner",
  time: "25 min",
  emoji: "🍋",
  description: "Fluffy millet cooked with vegetables and finished with fresh lemon and ginger.",
  ingredients: ["½ cup millet", "1 cup water", "¼ cup diced carrot", "¼ cup green peas", "¼ cup chopped beans", "1 tsp grated ginger", "½ tsp mustard seeds", "1 tsp olive oil", "1 tbsp lemon juice", "Salt"],
  instructions: ["Rinse the millet thoroughly.", "Heat olive oil in a saucepan and add mustard seeds.", "Add ginger and vegetables, then sauté for a few minutes.", "Stir in millet, water, and salt.", "Cover and cook until the millet is tender and the water is absorbed.", "Finish with lemon juice and fluff gently."]
},
{
  id: 695,
  name: "Baked Zucchini Corn Cheese Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🧀",
  description: "Small baked bites made with grated zucchini, sweet corn, oats, and cheese.",
  ingredients: ["1 cup grated zucchini", "½ cup sweet corn", "¼ cup rolled oats", "¼ cup grated cheese", "2 tbsp whole wheat flour", "½ tsp garlic powder", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Squeeze excess moisture from the grated zucchini.", "Mix zucchini, corn, oats, cheese, flour, and seasonings.", "Shape the mixture into small bites.", "Arrange on the tray and bake for 15–18 minutes, turning once.", "Cool slightly before serving."]
},
{
  id: 696,
  name: "Cinnamon Peach Yogurt Chia Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🍑",
  description: "Creamy yogurt layered with juicy peaches, chia seeds, and a hint of cinnamon.",
  ingredients: ["¾ cup plain yogurt", "1 ripe peach, diced", "1 tbsp chia seeds", "1 tsp honey", "¼ tsp cinnamon", "1 tbsp chopped walnuts"],
  instructions: ["Mix the yogurt with chia seeds, honey, and cinnamon.", "Let the mixture rest for 5 minutes to thicken slightly.", "Spoon half into a serving glass.", "Add a layer of diced peach.", "Top with the remaining yogurt and walnuts.", "Serve chilled."]
},
{
  id: 697,
  name: "Masala Oats Vegetable Upma",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥣",
  description: "A savoury bowl of oats cooked with colourful vegetables and mild Indian spices.",
  ingredients: ["½ cup rolled oats", "¼ cup chopped carrot", "¼ cup green peas", "¼ cup chopped beans", "½ tsp mustard seeds", "½ tsp cumin seeds", "1 tsp olive oil", "1 cup water", "Salt", "2 tbsp chopped coriander"],
  instructions: ["Dry roast the oats for 2 minutes and set aside.", "Heat olive oil in a pan and add mustard and cumin seeds.", "Add the vegetables and sauté for 3 minutes.", "Pour in water and add salt.", "Stir in the oats and cook until soft and creamy.", "Garnish with coriander and serve warm."]
},
{
  id: 698,
  name: "Banana Cocoa Peanut Smoothie Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍌",
  description: "A thick banana smoothie bowl blended with cocoa and peanut butter.",
  ingredients: ["1 ripe banana", "½ cup plain yogurt", "1 tbsp peanut butter", "1 tsp cocoa powder", "2 tbsp milk", "1 tbsp rolled oats", "1 tsp chopped peanuts"],
  instructions: ["Add banana, yogurt, peanut butter, cocoa, and milk to a blender.", "Blend until thick and smooth.", "Pour into a serving bowl.", "Top with rolled oats and chopped peanuts.", "Serve immediately."]
},
{
  id: 699,
  name: "Mushroom Spinach Breakfast Quesadilla",
  category: "Breakfast",
  time: "15 min",
  emoji: "🌮",
  description: "A toasted tortilla filled with sautéed mushrooms, spinach, and melted cheese.",
  ingredients: ["1 whole wheat tortilla", "½ cup sliced mushrooms", "½ cup chopped spinach", "¼ cup grated cheese", "1 tsp olive oil", "¼ tsp garlic powder", "Black pepper"],
  instructions: ["Heat olive oil in a pan and cook the mushrooms.", "Add spinach, garlic powder, and black pepper.", "Place the tortilla in a clean pan.", "Spread the vegetable mixture over one half and sprinkle with cheese.", "Fold the tortilla and cook both sides until golden.", "Cut into wedges and serve."]
},
{
  id: 700,
  name: "Roasted Carrot Hummus Grain Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥕",
  description: "A nourishing grain bowl with roasted carrots, creamy hummus, and fresh cucumber.",
  ingredients: ["½ cup cooked quinoa", "1 medium carrot, sliced", "¼ cup cucumber, diced", "¼ cup cooked chickpeas", "2 tbsp hummus", "1 tsp olive oil", "½ tsp paprika", "1 tsp lemon juice", "Salt"],
  instructions: ["Preheat the oven to 200°C.", "Toss carrot slices with olive oil, paprika, and salt.", "Roast for 15–18 minutes until tender.", "Place cooked quinoa in a serving bowl.", "Add roasted carrots, chickpeas, and cucumber.", "Top with hummus and lemon juice."]
},
{
  id: 701,
  name: "Creamy Avocado Corn Toast",
  category: "Lunch",
  time: "10 min",
  emoji: "🥑",
  description: "Crisp whole wheat toast topped with mashed avocado, sweet corn, and lemon.",
  ingredients: ["2 slices whole wheat bread", "½ ripe avocado", "¼ cup cooked sweet corn", "1 tsp lemon juice", "¼ tsp chilli flakes", "Salt", "Black pepper"],
  instructions: ["Toast the bread slices until crisp.", "Mash the avocado with lemon juice, salt, and pepper.", "Mix in the cooked sweet corn.", "Spread the mixture over the toast.", "Sprinkle with chilli flakes and serve."]
},
{
  id: 702,
  name: "Herbed Paneer Vegetable Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "Warm pita pockets stuffed with herbed paneer and crunchy vegetables.",
  ingredients: ["2 small whole wheat pita breads", "½ cup paneer cubes", "¼ cup chopped cucumber", "¼ cup chopped tomato", "¼ cup shredded lettuce", "2 tbsp plain yogurt", "½ tsp dried oregano", "1 tsp lemon juice", "Salt"],
  instructions: ["Mix yogurt, oregano, lemon juice, and salt in a bowl.", "Add paneer cubes and coat them with the dressing.", "Warm the pita breads slightly.", "Carefully open each pita pocket.", "Fill with paneer, cucumber, tomato, and lettuce.", "Serve fresh."]
},
{
  id: 703,
  name: "Vegetable Peanut Sesame Noodles",
  category: "Dinner",
  time: "25 min",
  emoji: "🍜",
  description: "Whole wheat noodles tossed with crunchy vegetables and a creamy peanut sesame sauce.",
  ingredients: ["1 cup cooked whole wheat noodles", "¼ cup sliced bell pepper", "¼ cup grated carrot", "¼ cup shredded cabbage", "1 tbsp peanut butter", "1 tsp soy sauce", "1 tsp lemon juice", "1 tsp sesame seeds", "1 small garlic clove, minced"],
  instructions: ["Cook the noodles according to the package instructions.", "Whisk peanut butter, soy sauce, lemon juice, and a little warm water.", "Sauté garlic and vegetables in a pan until just tender.", "Add the cooked noodles and peanut sauce.", "Toss until everything is evenly coated.", "Sprinkle with sesame seeds before serving."]
},
{
  id: 704,
  name: "Tomato Lentil Spinach Stew",
  category: "Dinner",
  time: "30 min",
  emoji: "🍲",
  description: "A comforting lentil stew simmered with tomatoes, spinach, and warming spices.",
  ingredients: ["½ cup red lentils", "1 cup chopped spinach", "1 medium tomato, chopped", "¼ cup chopped onion", "1 tsp olive oil", "½ tsp cumin powder", "¼ tsp turmeric", "2 cups water", "Salt", "1 tsp lemon juice"],
  instructions: ["Rinse the lentils under running water.", "Heat olive oil in a saucepan and sauté the onion.", "Add tomato, cumin, turmeric, and salt.", "Stir in lentils and water.", "Simmer until the lentils become soft.", "Add spinach and cook for another 3 minutes.", "Finish with lemon juice and serve."]
},
{
  id: 705,
  name: "Baked Paneer Stuffed Bell Peppers",
  category: "Dinner",
  time: "35 min",
  emoji: "🫑",
  description: "Bell pepper halves filled with a spiced paneer and rice mixture, then baked until tender.",
  ingredients: ["2 medium bell peppers", "½ cup crumbled paneer", "½ cup cooked rice", "¼ cup chopped tomato", "2 tbsp chopped onion", "½ tsp cumin powder", "¼ tsp paprika", "1 tsp olive oil", "2 tbsp grated cheese", "Salt"],
  instructions: ["Preheat the oven to 190°C.", "Cut the bell peppers in half and remove the seeds.", "Mix paneer, rice, tomato, onion, cumin, paprika, and salt.", "Fill each pepper half with the mixture.", "Place in a baking dish and drizzle with olive oil.", "Sprinkle cheese on top and bake for 20–25 minutes until tender."]
},
{
  id: 706,
  name: "Coconut Chickpea Vegetable Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A mild coconut curry with chickpeas, carrots, peas, and fragrant spices.",
  ingredients: ["¾ cup cooked chickpeas", "¼ cup diced carrot", "¼ cup green peas", "½ cup coconut milk", "½ cup chopped tomato", "¼ cup chopped onion", "½ tsp cumin seeds", "½ tsp coriander powder", "1 tsp olive oil", "Salt"],
  instructions: ["Heat olive oil in a pan and add cumin seeds.", "Add onion and cook until softened.", "Stir in tomato and coriander powder.", "Add carrot, peas, and chickpeas.", "Pour in coconut milk and a little water.", "Simmer until the vegetables are tender and the curry thickens.", "Serve warm with rice or flatbread."]
},
{
  id: 707,
  name: "Crispy Baked Sweet Potato Wedges",
  category: "Snack",
  time: "30 min",
  emoji: "🍠",
  description: "Oven-baked sweet potato wedges seasoned with paprika, garlic, and herbs.",
  ingredients: ["1 medium sweet potato", "1 tsp olive oil", "½ tsp paprika", "¼ tsp garlic powder", "½ tsp dried oregano", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 200°C.", "Wash the sweet potato and cut it into wedges.", "Toss the wedges with olive oil and seasonings.", "Arrange them in a single layer on a lined baking tray.", "Bake for 20–25 minutes, turning halfway through.", "Allow to cool slightly before serving."]
},
{
  id: 708,
  name: "Cocoa Coconut Date Energy Squares",
  category: "Snack",
  time: "15 min",
  emoji: "🍫",
  description: "No-bake snack squares made with dates, oats, cocoa, and shredded coconut.",
  ingredients: ["½ cup soft dates, pitted", "½ cup rolled oats", "1 tbsp cocoa powder", "2 tbsp shredded coconut", "1 tbsp almond butter", "1 tbsp milk, if needed"],
  instructions: ["Add dates to a food processor and blend until sticky.", "Add oats, cocoa, coconut, and almond butter.", "Blend until the mixture holds together.", "Add a little milk if the mixture feels too dry.", "Press firmly into a small lined container.", "Refrigerate until firm, then cut into squares."]
},
{
  id: 709,
  name: "Apple Cinnamon Millet Breakfast Bowl",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍎",
  description: "Warm, creamy millet topped with tender apples, cinnamon, and crunchy walnuts.",
  ingredients: ["½ cup millet", "1 cup milk", "½ apple, diced", "¼ tsp cinnamon", "1 tsp honey", "1 tbsp chopped walnuts"],
  instructions: ["Rinse the millet thoroughly.", "Combine millet and milk in a saucepan.", "Cook over low heat until the millet becomes soft.", "Add diced apple and cinnamon, then cook for another 3 minutes.", "Transfer to a bowl and drizzle with honey.", "Finish with chopped walnuts."]
},
{
  id: 710,
  name: "Besan Spinach Vegetable Chilla",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Savoury chickpea flour pancakes filled with spinach and finely chopped vegetables.",
  ingredients: ["½ cup besan", "½ cup chopped spinach", "¼ cup grated carrot", "2 tbsp chopped onion", "¼ tsp turmeric", "½ tsp cumin powder", "½ cup water", "1 tsp olive oil", "Salt"],
  instructions: ["Combine besan, turmeric, cumin, and salt in a bowl.", "Gradually add water to make a smooth batter.", "Mix in spinach, carrot, and onion.", "Heat a lightly oiled pan.", "Pour a portion of batter and spread into a thin pancake.", "Cook both sides until golden and cooked through."]
},
{
  id: 711,
  name: "Mango Coconut Yogurt Oat Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🥭",
  description: "A refreshing breakfast bowl with creamy yogurt, mango, oats, and coconut.",
  ingredients: ["¾ cup plain yogurt", "½ cup diced mango", "¼ cup rolled oats", "1 tbsp shredded coconut", "1 tsp chia seeds", "1 tsp honey"],
  instructions: ["Place yogurt in a serving bowl.", "Stir in the rolled oats and chia seeds.", "Add diced mango over the top.", "Sprinkle with shredded coconut.", "Drizzle with honey and serve."]
},
{
  id: 712,
  name: "Roasted Chickpea Cucumber Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A whole wheat wrap filled with spiced roasted chickpeas, cucumber, and a cool yogurt dressing.",
  ingredients: ["1 whole wheat tortilla", "½ cup cooked chickpeas", "¼ cup diced cucumber", "¼ cup shredded lettuce", "2 tbsp plain yogurt", "½ tsp paprika", "¼ tsp cumin powder", "1 tsp olive oil", "1 tsp lemon juice", "Salt"],
  instructions: ["Toss chickpeas with olive oil, paprika, cumin, and salt.", "Cook them in a pan until lightly crisp.", "Mix yogurt with lemon juice.", "Spread the yogurt dressing over the tortilla.", "Add chickpeas, cucumber, and lettuce.", "Roll tightly and serve."]
},
{
  id: 713,
  name: "Lemon Broccoli White Bean Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🥦",
  description: "A fresh salad of broccoli, creamy white beans, and a bright lemon herb dressing.",
  ingredients: ["1 cup small broccoli florets", "½ cup cooked white beans", "¼ cup diced bell pepper", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt", "Black pepper"],
  instructions: ["Steam the broccoli until just tender.", "Allow it to cool slightly.", "Combine broccoli, white beans, and bell pepper in a bowl.", "Whisk lemon juice, olive oil, parsley, salt, and pepper.", "Pour the dressing over the salad and toss gently."]
},
{
  id: 714,
  name: "Creamy Carrot Peas Paneer Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A soft sandwich filled with crumbled paneer, sweet peas, carrot, and a lightly seasoned yogurt spread.",
  ingredients: ["4 slices whole wheat bread", "½ cup crumbled paneer", "¼ cup cooked green peas", "¼ cup grated carrot", "2 tbsp plain yogurt", "¼ tsp roasted cumin powder", "Salt", "Black pepper"],
  instructions: ["Mash the cooked peas lightly in a bowl.", "Add paneer, carrot, yogurt, cumin, salt, and pepper.", "Mix until the filling is combined.", "Spread the filling over two bread slices.", "Cover with the remaining slices.", "Toast lightly or serve as a fresh sandwich."]
},
{
  id: 715,
  name: "Vegetable Barley Tomato Pilaf",
  category: "Dinner",
  time: "35 min",
  emoji: "🍚",
  description: "A hearty barley pilaf cooked with tomatoes, peas, carrots, and aromatic spices.",
  ingredients: ["½ cup pearl barley", "1 medium tomato, chopped", "¼ cup diced carrot", "¼ cup green peas", "¼ cup chopped onion", "1 tsp olive oil", "½ tsp cumin seeds", "¼ tsp turmeric", "1½ cups water", "Salt"],
  instructions: ["Rinse the barley and set aside.", "Heat olive oil in a saucepan and add cumin seeds.", "Add onion and cook until softened.", "Stir in tomato, carrot, peas, and turmeric.", "Add barley, water, and salt.", "Cover and simmer until the barley is tender, adding more water if needed.", "Fluff gently and serve."]
},
{
  id: 716,
  name: "Mushroom Paneer Whole Wheat Pasta",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Whole wheat pasta tossed with sautéed mushrooms, paneer, and a light creamy sauce.",
  ingredients: ["1 cup cooked whole wheat pasta", "½ cup sliced mushrooms", "¼ cup paneer cubes", "¼ cup milk", "1 small garlic clove, minced", "1 tsp olive oil", "½ tsp dried oregano", "2 tbsp grated cheese", "Salt", "Black pepper"],
  instructions: ["Heat olive oil in a pan and sauté the garlic.", "Add mushrooms and cook until tender.", "Stir in paneer and oregano.", "Pour in milk and simmer gently.", "Add cooked pasta and mix until coated.", "Season with salt and pepper, then top with grated cheese."]
},
{
  id: 717,
  name: "Sweet Potato Spinach Lentil Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍲",
  description: "A filling one-pot curry with sweet potato, lentils, spinach, and mild warming spices.",
  ingredients: ["½ cup red lentils", "½ cup diced sweet potato", "1 cup chopped spinach", "½ cup chopped tomato", "¼ cup chopped onion", "½ tsp cumin powder", "¼ tsp turmeric", "1 tsp olive oil", "2 cups water", "Salt"],
  instructions: ["Rinse the lentils thoroughly.", "Heat olive oil in a saucepan and cook the onion until soft.", "Add tomato, cumin, and turmeric.", "Stir in sweet potato, lentils, water, and salt.", "Simmer until the lentils and sweet potato are tender.", "Add spinach and cook for another 3 minutes.", "Serve warm."]
},
{
  id: 718,
  name: "Baked Broccoli Potato Cheese Patties",
  category: "Snack",
  time: "30 min",
  emoji: "🥔",
  description: "Golden baked patties made with mashed potato, broccoli, oats, and melted cheese.",
  ingredients: ["1 medium boiled potato", "½ cup finely chopped steamed broccoli", "¼ cup rolled oats", "¼ cup grated cheese", "2 tbsp whole wheat flour", "½ tsp garlic powder", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Mash the boiled potato in a mixing bowl.", "Add broccoli, oats, cheese, flour, and seasonings.", "Mix until the ingredients hold together.", "Shape into small flat patties.", "Arrange on the tray and bake for 18–22 minutes, turning once."]
},
{
  id: 719,
  name: "Spiced Roasted Coconut Makhana",
  category: "Snack",
  time: "10 min",
  emoji: "🥥",
  description: "Crunchy roasted fox nuts tossed with coconut, mild spices, and a little olive oil.",
  ingredients: ["2 cups makhana", "1 tsp olive oil", "1 tbsp unsweetened desiccated coconut", "¼ tsp turmeric", "¼ tsp cumin powder", "A pinch of black pepper", "Salt"],
  instructions: ["Heat olive oil in a wide pan.", "Add makhana and roast over low heat until crisp.", "Stir in turmeric, cumin, pepper, and salt.", "Add desiccated coconut and mix briefly.", "Allow to cool before serving."]
},
{
  id: 720,
  name: "Strawberry Almond Chia Yogurt Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🍓",
  description: "Layered yogurt cups with fresh strawberries, chia seeds, and crunchy almonds.",
  ingredients: ["¾ cup plain yogurt", "½ cup chopped strawberries", "1 tbsp chia seeds", "1 tbsp sliced almonds", "1 tsp honey", "¼ tsp vanilla extract"],
  instructions: ["Mix yogurt with honey and vanilla extract.", "Stir in the chia seeds.", "Spoon half the yogurt mixture into a serving glass.", "Add a layer of chopped strawberries.", "Top with the remaining yogurt.", "Finish with sliced almonds and chill before serving."]
},
{
  id: 721,
  name: "Savory Paneer Oats Breakfast Bowl",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥣",
  description: "A warm bowl of savoury oats with crumbled paneer, peas, and fresh coriander.",
  ingredients: ["½ cup rolled oats", "¼ cup crumbled paneer", "¼ cup green peas", "¼ cup chopped tomato", "½ tsp cumin seeds", "¼ tsp turmeric", "1 tsp olive oil", "1 cup water", "Salt", "1 tbsp chopped coriander"],
  instructions: ["Heat olive oil in a saucepan and add cumin seeds.", "Add tomato, peas, and turmeric.", "Cook for 2–3 minutes.", "Add oats, water, and salt.", "Simmer until the oats soften.", "Stir in crumbled paneer and cook briefly.", "Garnish with coriander and serve."]
},
{
  id: 722,
  name: "Blueberry Banana Breakfast Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🫐",
  description: "A creamy fruit smoothie made with blueberries, banana, yogurt, and oats.",
  ingredients: ["½ cup blueberries", "1 small banana", "½ cup plain yogurt", "¼ cup milk", "2 tbsp rolled oats", "1 tsp chia seeds"],
  instructions: ["Add blueberries, banana, yogurt, and milk to a blender.", "Add rolled oats and chia seeds.", "Blend until smooth and creamy.", "Pour into a glass and serve immediately."]
},
{
  id: 723,
  name: "Vegetable Ragi Breakfast Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Nutritious savoury pancakes made with ragi flour and finely chopped vegetables.",
  ingredients: ["½ cup ragi flour", "¼ cup grated carrot", "¼ cup chopped spinach", "2 tbsp chopped onion", "¼ tsp cumin powder", "½ cup plain yogurt", "¼ cup water", "1 tsp olive oil", "Salt"],
  instructions: ["Combine ragi flour, cumin powder, and salt in a bowl.", "Add yogurt and water to make a smooth batter.", "Mix in carrot, spinach, and onion.", "Heat a lightly oiled pan.", "Pour in a small portion of batter and spread gently.", "Cook both sides until firm and lightly browned."]
},
{
  id: 724,
  name: "Roasted Vegetable Chickpea Pita Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥙",
  description: "A colourful bowl of roasted vegetables, chickpeas, and toasted pita with lemon dressing.",
  ingredients: ["½ cup cooked chickpeas", "¼ cup diced zucchini", "¼ cup chopped bell pepper", "¼ cup diced carrot", "1 small whole wheat pita", "1 tsp olive oil", "1 tbsp lemon juice", "½ tsp paprika", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 200°C.", "Toss zucchini, bell pepper, and carrot with olive oil and paprika.", "Roast the vegetables for 15–18 minutes.", "Warm the pita and cut it into small pieces.", "Place chickpeas and roasted vegetables in a bowl.", "Add pita pieces and drizzle with lemon juice.", "Season with salt and pepper."]
},
{
  id: 725,
  name: "Creamy Beetroot Paneer Pasta Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🍝",
  description: "A colourful pasta salad with beetroot, paneer, and a light yogurt dressing.",
  ingredients: ["1 cup cooked pasta", "¼ cup grated cooked beetroot", "¼ cup paneer cubes", "¼ cup chopped cucumber", "2 tbsp plain yogurt", "1 tsp lemon juice", "¼ tsp dried oregano", "Salt", "Black pepper"],
  instructions: ["Allow the cooked pasta to cool.", "Mix yogurt, lemon juice, oregano, salt, and pepper.", "Add beetroot, paneer, and cucumber to the pasta.", "Pour over the yogurt dressing.", "Toss gently until evenly coated.", "Chill briefly before serving."]
},
{
  id: 726,
  name: "Lemon Herb Quinoa Chickpea Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A satisfying whole wheat wrap filled with quinoa, chickpeas, fresh herbs, and crunchy vegetables.",
  ingredients: ["1 whole wheat tortilla", "½ cup cooked quinoa", "¼ cup cooked chickpeas", "¼ cup chopped cucumber", "¼ cup grated carrot", "1 tbsp lemon juice", "1 tbsp chopped coriander", "1 tsp olive oil", "Salt", "Black pepper"],
  instructions: ["Combine quinoa and chickpeas in a bowl.", "Add cucumber, carrot, coriander, and lemon juice.", "Season with olive oil, salt, and pepper.", "Place the mixture in the centre of the tortilla.", "Fold in the sides and roll tightly.", "Cut in half and serve."]
},
{
  id: 727,
  name: "Spinach Mushroom Coconut Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🍚",
  description: "Fragrant rice cooked with mushrooms, spinach, and a gentle coconut flavour.",
  ingredients: ["1 cup cooked rice", "½ cup sliced mushrooms", "1 cup chopped spinach", "¼ cup coconut milk", "¼ cup chopped onion", "½ tsp cumin seeds", "1 tsp olive oil", "¼ tsp black pepper", "Salt"],
  instructions: ["Heat olive oil in a pan and add cumin seeds.", "Add onion and mushrooms, then sauté until tender.", "Stir in spinach and cook until wilted.", "Add cooked rice and coconut milk.", "Season with salt and black pepper.", "Mix gently and cook until heated through."]
},
{
  id: 728,
  name: "Paneer Tomato Whole Wheat Couscous",
  category: "Dinner",
  time: "20 min",
  emoji: "🍅",
  description: "Fluffy couscous served with a lightly spiced tomato and paneer mixture.",
  ingredients: ["½ cup whole wheat couscous", "½ cup hot vegetable broth", "½ cup paneer cubes", "1 medium tomato, chopped", "¼ cup chopped onion", "½ tsp cumin powder", "½ tsp dried oregano", "1 tsp olive oil", "Salt"],
  instructions: ["Place couscous in a bowl and pour over hot vegetable broth.", "Cover for 5 minutes and fluff with a fork.", "Heat olive oil in a pan and sauté onion.", "Add tomato and cumin powder, then cook until softened.", "Stir in paneer and oregano.", "Serve the paneer mixture over the couscous."]
},
{
  id: 729,
  name: "Sweet Corn Spinach Lentil Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🌽",
  description: "A wholesome one-pot meal combining rice, lentils, sweet corn, and fresh spinach.",
  ingredients: ["½ cup rice", "¼ cup red lentils", "¼ cup sweet corn", "1 cup chopped spinach", "¼ cup chopped tomato", "½ tsp cumin seeds", "¼ tsp turmeric", "1 tsp olive oil", "2½ cups water", "Salt"],
  instructions: ["Rinse rice and lentils together.", "Heat olive oil in a saucepan and add cumin seeds.", "Add tomato, turmeric, and sweet corn.", "Stir in rice, lentils, water, and salt.", "Cover and simmer until rice and lentils are tender.", "Add spinach and cook for another 3 minutes.", "Serve warm."]
},
{
  id: 730,
  name: "Baked Carrot Chickpea Cheese Nuggets",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Soft-centred baked nuggets made with chickpeas, grated carrot, oats, and cheese.",
  ingredients: ["½ cup cooked chickpeas", "½ cup grated carrot", "¼ cup rolled oats", "¼ cup grated cheese", "2 tbsp whole wheat flour", "½ tsp cumin powder", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Mash the chickpeas in a mixing bowl.", "Add carrot, oats, cheese, flour, and seasonings.", "Mix until the ingredients hold together.", "Shape into small nuggets.", "Arrange on the tray and bake for 18–20 minutes, turning once."]
},
{
  id: 731,
  name: "Cinnamon Pear Walnut Oat Bites",
  category: "Snack",
  time: "15 min",
  emoji: "🍐",
  description: "Small no-bake oat bites with sweet pear, cinnamon, and crunchy walnuts.",
  ingredients: ["½ cup rolled oats", "½ ripe pear, finely grated", "2 tbsp chopped walnuts", "1 tbsp almond butter", "¼ tsp cinnamon", "1 tsp honey", "1 tbsp shredded coconut"],
  instructions: ["Combine oats, grated pear, walnuts, and cinnamon in a bowl.", "Add almond butter and honey.", "Mix until the ingredients form a soft mixture.", "Stir in shredded coconut.", "Shape into small balls.", "Refrigerate for 15–20 minutes before serving."]
},
{
  id: 732,
  name: "Masala Roasted Chickpea and Corn Cups",
  category: "Snack",
  time: "20 min",
  emoji: "🌽",
  description: "A crunchy savoury snack combining roasted chickpeas, sweet corn, and tangy spices.",
  ingredients: ["½ cup cooked chickpeas", "½ cup sweet corn", "1 tsp olive oil", "¼ tsp paprika", "¼ tsp roasted cumin powder", "1 tsp lemon juice", "1 tbsp chopped coriander", "Salt"],
  instructions: ["Pat the chickpeas dry with a clean kitchen towel.", "Toss chickpeas with olive oil, paprika, cumin, and salt.", "Roast in an oven at 200°C for 15–18 minutes until crisp.", "Warm the sweet corn separately.", "Combine chickpeas and corn in a serving bowl.", "Add lemon juice and coriander, then toss gently."]
},
{
  id: 733,
  name: "Carrot Apple Cinnamon Breakfast Porridge",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥣",
  description: "Creamy oats cooked with grated carrot and apple, finished with cinnamon and almonds.",
  ingredients: ["½ cup rolled oats", "1 cup milk", "¼ cup grated carrot", "¼ apple, grated", "¼ tsp cinnamon", "1 tsp honey", "1 tbsp chopped almonds"],
  instructions: ["Combine oats and milk in a saucepan.", "Add grated carrot and apple.", "Cook over low heat, stirring regularly.", "Stir in cinnamon and honey.", "Transfer to a bowl and top with almonds."]
},
{
  id: 734,
  name: "Paneer Corn Breakfast Sandwich",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥪",
  description: "Toasted whole wheat bread filled with crumbled paneer, sweet corn, and mild spices.",
  ingredients: ["4 slices whole wheat bread", "½ cup crumbled paneer", "¼ cup cooked sweet corn", "2 tbsp chopped capsicum", "1 tbsp plain yogurt", "¼ tsp cumin powder", "¼ tsp black pepper", "Salt"],
  instructions: ["Combine paneer, corn, capsicum, yogurt, and seasonings.", "Mix until the filling is evenly combined.", "Spread the mixture over two bread slices.", "Cover with the remaining bread slices.", "Toast in a sandwich maker or pan until golden.", "Cut and serve warm."]
},
{
  id: 735,
  name: "Pineapple Banana Yogurt Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍍",
  description: "A refreshing tropical smoothie blended with pineapple, banana, and creamy yogurt.",
  ingredients: ["½ cup pineapple chunks", "1 small banana", "½ cup plain yogurt", "¼ cup milk", "1 tsp chia seeds", "2 ice cubes"],
  instructions: ["Add pineapple, banana, yogurt, and milk to a blender.", "Add chia seeds and ice cubes.", "Blend until smooth.", "Pour into a glass and serve immediately."]
},
{
  id: 736,
  name: "Mediterranean Cucumber Lentil Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "A fresh pita pocket filled with lentils, cucumber, tomatoes, and a lemon yogurt dressing.",
  ingredients: ["1 whole wheat pita bread", "½ cup cooked lentils", "¼ cup diced cucumber", "¼ cup chopped tomato", "2 tbsp plain yogurt", "1 tsp lemon juice", "½ tsp dried oregano", "Salt", "Black pepper"],
  instructions: ["Mix yogurt, lemon juice, oregano, salt, and pepper.", "Combine lentils, cucumber, and tomato in a bowl.", "Add the yogurt dressing and mix gently.", "Warm the pita bread slightly.", "Open the pita pocket and fill it with the lentil mixture.", "Serve fresh."]
},
{
  id: 737,
  name: "Creamy Broccoli Paneer Quinoa Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥦",
  description: "A balanced quinoa bowl topped with broccoli, paneer, and a light creamy herb dressing.",
  ingredients: ["½ cup cooked quinoa", "½ cup steamed broccoli", "¼ cup paneer cubes", "2 tbsp plain yogurt", "1 tsp lemon juice", "¼ tsp garlic powder", "½ tsp dried parsley", "Salt", "Black pepper"],
  instructions: ["Place cooked quinoa in a serving bowl.", "Arrange steamed broccoli and paneer over the quinoa.", "Mix yogurt with lemon juice, garlic powder, parsley, salt, and pepper.", "Drizzle the dressing over the bowl.", "Serve warm or at room temperature."]
},
{
  id: 738,
  name: "Roasted Beetroot Chickpea Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A colourful sandwich filled with mashed chickpeas, roasted beetroot, and fresh cucumber.",
  ingredients: ["4 slices whole wheat bread", "½ cup cooked chickpeas", "¼ cup grated cooked beetroot", "¼ cup diced cucumber", "1 tbsp plain yogurt", "1 tsp lemon juice", "¼ tsp cumin powder", "Salt", "Black pepper"],
  instructions: ["Mash the chickpeas in a bowl.", "Add beetroot, cucumber, yogurt, and lemon juice.", "Season with cumin, salt, and pepper.", "Mix until the filling is evenly combined.", "Spread over two bread slices and cover with the remaining slices.", "Toast lightly or serve fresh."]
},
{
  id: 739,
  name: "Garlic Vegetable Tofu Noodles",
  category: "Dinner",
  time: "25 min",
  emoji: "🍜",
  description: "A simple noodle dish tossed with tofu, colourful vegetables, and a light garlic sauce.",
  ingredients: ["1 cup cooked noodles", "½ cup firm tofu cubes", "¼ cup sliced bell pepper", "¼ cup shredded cabbage", "¼ cup grated carrot", "1 small garlic clove, minced", "1 tsp soy sauce", "1 tsp olive oil", "1 tsp sesame seeds"],
  instructions: ["Heat olive oil in a pan and sauté the garlic.", "Add tofu cubes and cook until lightly golden.", "Add bell pepper, cabbage, and carrot.", "Cook until the vegetables are just tender.", "Add cooked noodles and soy sauce.", "Toss well and finish with sesame seeds."]
},
{
  id: 740,
  name: "Pumpkin Chickpea Spinach Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🎃",
  description: "A comforting rice dish with soft pumpkin, chickpeas, spinach, and aromatic spices.",
  ingredients: ["½ cup rice", "½ cup diced pumpkin", "¼ cup cooked chickpeas", "½ cup chopped spinach", "¼ cup chopped tomato", "½ tsp cumin seeds", "¼ tsp turmeric", "1 tsp olive oil", "1½ cups water", "Salt"],
  instructions: ["Rinse the rice and set aside.", "Heat olive oil in a saucepan and add cumin seeds.", "Add tomato, pumpkin, and turmeric.", "Cook for a few minutes, then add rice, chickpeas, water, and salt.", "Cover and simmer until the rice is tender.", "Stir in spinach and cook until wilted.", "Serve warm."]
},
{
  id: 741,
  name: "Creamy Mushroom Pea Barley",
  category: "Dinner",
  time: "35 min",
  emoji: "🍄",
  description: "Tender barley simmered with mushrooms, green peas, and a gentle creamy sauce.",
  ingredients: ["½ cup pearl barley", "½ cup sliced mushrooms", "¼ cup green peas", "¼ cup milk", "¼ cup chopped onion", "1 tsp olive oil", "½ tsp dried thyme", "2 cups vegetable broth", "Salt", "Black pepper"],
  instructions: ["Rinse the barley thoroughly.", "Heat olive oil in a saucepan and sauté the onion.", "Add mushrooms and cook until softened.", "Stir in barley, vegetable broth, and thyme.", "Simmer until the barley is tender, adding water if needed.", "Add peas and milk, then cook for another 3–4 minutes.", "Season with salt and pepper."]
},
{
  id: 742,
  name: "Baked Spinach Corn Potato Tots",
  category: "Snack",
  time: "25 min",
  emoji: "🥔",
  description: "Golden baked potato tots mixed with spinach, sweet corn, and mild seasoning.",
  ingredients: ["1 medium boiled potato", "½ cup chopped spinach", "¼ cup sweet corn", "¼ cup rolled oats", "2 tbsp whole wheat flour", "¼ tsp garlic powder", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Mash the boiled potato in a bowl.", "Add spinach, corn, oats, flour, and seasonings.", "Mix until the mixture holds together.", "Shape into small oval tots.", "Arrange on the tray and bake for 18–22 minutes, turning halfway through."]
},
{
  id: 743,
  name: "Crispy Cinnamon Apple Oat Chips",
  category: "Snack",
  time: "25 min",
  emoji: "🍎",
  description: "Thin baked apple slices dusted with cinnamon for a naturally sweet, crunchy snack.",
  ingredients: ["1 medium apple", "¼ tsp cinnamon", "1 tsp lemon juice"],
  instructions: ["Preheat the oven to 110°C.", "Wash the apple and slice it very thinly.", "Toss the slices gently with lemon juice.", "Arrange them in a single layer on a lined baking tray.", "Sprinkle lightly with cinnamon.", "Bake for 20–25 minutes, checking regularly, until the slices begin to dry.", "Cool completely to help them crisp."]
},
{
  id: 744,
  name: "Coconut Mango Chia Snack Pudding",
  category: "Snack",
  time: "10 min",
  emoji: "🥭",
  description: "A chilled chia pudding made with coconut milk and topped with fresh mango.",
  ingredients: ["½ cup coconut milk", "2 tbsp chia seeds", "½ cup diced mango", "1 tsp honey", "¼ tsp vanilla extract", "1 tbsp chopped almonds"],
  instructions: ["Whisk coconut milk, chia seeds, honey, and vanilla in a bowl.", "Let the mixture rest for 5 minutes, then stir again.", "Cover and refrigerate until thick, about 2 hours.", "Spoon into a serving glass.", "Top with diced mango and chopped almonds.", "Serve chilled."]
},
{
  id: 745,
  name: "Savory Tomato Paneer Dalia",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥣",
  description: "A warm cracked wheat breakfast cooked with tomatoes, paneer, and mild Indian spices.",
  ingredients: ["½ cup broken wheat (dalia)", "¼ cup crumbled paneer", "1 medium tomato, chopped", "2 tbsp chopped onion", "½ tsp cumin seeds", "¼ tsp turmeric", "1 tsp olive oil", "1½ cups water", "Salt", "1 tbsp chopped coriander"],
  instructions: ["Rinse the broken wheat thoroughly.", "Heat olive oil in a saucepan and add cumin seeds.", "Add onion and tomato, then cook until softened.", "Stir in turmeric, broken wheat, water, and salt.", "Cover and cook until the dalia is tender.", "Mix in paneer and cook for another 2 minutes.", "Garnish with coriander and serve."]
},
{
  id: 746,
  name: "Chocolate Almond Banana Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍫",
  description: "Creamy overnight oats with banana, cocoa, and crunchy almonds.",
  ingredients: ["½ cup rolled oats", "½ cup milk", "¼ cup plain yogurt", "½ banana, mashed", "1 tsp cocoa powder", "1 tbsp chopped almonds", "1 tsp chia seeds"],
  instructions: ["Combine oats, milk, yogurt, mashed banana, cocoa, and chia seeds.", "Stir until evenly mixed.", "Cover and refrigerate overnight or for at least 4 hours.", "Stir before serving.", "Top with chopped almonds and sliced banana."]
},
{
  id: 747,
  name: "Vegetable Moong Dal Breakfast Khichdi",
  category: "Breakfast",
  time: "25 min",
  emoji: "🍲",
  description: "A soft and comforting breakfast khichdi made with rice, moong dal, and vegetables.",
  ingredients: ["¼ cup rice", "¼ cup split yellow moong dal", "¼ cup diced carrot", "¼ cup green peas", "¼ cup chopped beans", "½ tsp cumin seeds", "¼ tsp turmeric", "1 tsp olive oil", "2 cups water", "Salt"],
  instructions: ["Rinse rice and moong dal together.", "Heat olive oil in a saucepan and add cumin seeds.", "Add the vegetables and turmeric.", "Stir in rice, dal, water, and salt.", "Cover and cook until everything becomes soft.", "Add a little hot water if needed to adjust the consistency.", "Serve warm."]
},
{
  id: 748,
  name: "Cucumber Hummus Chickpea Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A fresh sandwich layered with hummus, mashed chickpeas, cucumber, and lettuce.",
  ingredients: ["4 slices whole wheat bread", "¼ cup hummus", "½ cup cooked chickpeas", "½ cucumber, thinly sliced", "¼ cup shredded lettuce", "1 tsp lemon juice", "¼ tsp roasted cumin powder", "Black pepper"],
  instructions: ["Mash the chickpeas with lemon juice and cumin powder.", "Spread hummus over the bread slices.", "Add the mashed chickpea mixture.", "Arrange cucumber and lettuce on top.", "Sprinkle with black pepper.", "Close the sandwiches, slice, and serve."]
},
{
  id: 749,
  name: "Roasted Pumpkin Quinoa Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🎃",
  description: "A colourful quinoa salad with roasted pumpkin, cucumber, and a refreshing lemon dressing.",
  ingredients: ["½ cup cooked quinoa", "½ cup diced pumpkin", "¼ cup chopped cucumber", "¼ cup chopped tomato", "1 tsp olive oil", "1 tbsp lemon juice", "½ tsp dried oregano", "1 tbsp chopped parsley", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 200°C.", "Toss pumpkin with olive oil, oregano, salt, and pepper.", "Roast for 15–18 minutes until tender.", "Place cooked quinoa in a bowl.", "Add roasted pumpkin, cucumber, and tomato.", "Drizzle with lemon juice and garnish with parsley.", "Toss gently and serve."]
},
{
  id: 750,
  name: "Creamy Corn Spinach Whole Wheat Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A soft wrap filled with sweet corn, spinach, and a creamy yogurt herb mixture.",
  ingredients: ["1 whole wheat tortilla", "½ cup sweet corn", "½ cup chopped spinach", "2 tbsp plain yogurt", "2 tbsp grated cheese", "¼ tsp garlic powder", "¼ tsp dried oregano", "Salt", "Black pepper"],
  instructions: ["Heat a pan and cook the spinach until wilted.", "Add sweet corn, garlic powder, oregano, salt, and pepper.", "Stir in yogurt and cook briefly over low heat.", "Remove from heat and mix in grated cheese.", "Spread the filling over the tortilla.", "Roll tightly and toast lightly before serving."]
},
{
  id: 751,
  name: "Lemon Coriander Vegetable Rice",
  category: "Dinner",
  time: "20 min",
  emoji: "🍋",
  description: "A light rice dish tossed with vegetables, fresh coriander, and tangy lemon juice.",
  ingredients: ["1 cup cooked rice", "¼ cup diced carrot", "¼ cup green peas", "¼ cup chopped beans", "½ tsp mustard seeds", "½ tsp cumin seeds", "1 tsp olive oil", "1 tbsp lemon juice", "2 tbsp chopped coriander", "Salt"],
  instructions: ["Heat olive oil in a pan and add mustard and cumin seeds.", "Add carrot, peas, and beans.", "Sauté until the vegetables are tender.", "Add cooked rice and salt.", "Mix gently and heat through.", "Turn off the heat and add lemon juice and coriander.", "Serve warm."]
},
{
  id: 752,
  name: "Mushroom Chickpea Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "A creamy coconut curry with mushrooms, chickpeas, and gently spiced tomato sauce.",
  ingredients: ["½ cup sliced mushrooms", "½ cup cooked chickpeas", "½ cup coconut milk", "½ cup chopped tomato", "¼ cup chopped onion", "½ tsp cumin seeds", "½ tsp coriander powder", "¼ tsp turmeric", "1 tsp olive oil", "Salt"],
  instructions: ["Heat olive oil in a pan and add cumin seeds.", "Add onion and cook until softened.", "Stir in tomato, coriander powder, and turmeric.", "Add mushrooms and cook until tender.", "Mix in chickpeas and coconut milk.", "Simmer for 5–7 minutes until the curry thickens.", "Serve with rice or flatbread."]
},
{
  id: 753,
  name: "Broccoli Carrot Paneer Rice Bake",
  category: "Dinner",
  time: "30 min",
  emoji: "🥦",
  description: "A comforting baked rice dish with broccoli, carrots, paneer, and a light cheese topping.",
  ingredients: ["1 cup cooked rice", "½ cup chopped broccoli", "¼ cup grated carrot", "½ cup paneer cubes", "¼ cup milk", "¼ tsp garlic powder", "¼ tsp dried oregano", "¼ cup grated cheese", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C.", "Steam the broccoli until just tender.", "Combine rice, broccoli, carrot, paneer, milk, and seasonings.", "Transfer the mixture to a small baking dish.", "Sprinkle grated cheese evenly over the top.", "Bake for 15–18 minutes until heated through and lightly golden.", "Cool slightly before serving."]
},
{
  id: 754,
  name: "Baked Sweet Potato Chickpea Croquettes",
  category: "Snack",
  time: "25 min",
  emoji: "🍠",
  description: "Soft baked croquettes made with sweet potato, chickpeas, and fragrant spices.",
  ingredients: ["½ cup mashed sweet potato", "½ cup cooked chickpeas", "¼ cup rolled oats", "2 tbsp whole wheat flour", "½ tsp cumin powder", "¼ tsp paprika", "1 tsp olive oil", "Salt"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Mash the chickpeas in a bowl.", "Add sweet potato, oats, flour, cumin, paprika, and salt.", "Mix until the ingredients hold together.", "Shape into small croquettes.", "Brush lightly with olive oil and arrange on the tray.", "Bake for 18–20 minutes, turning once."]
},
{
  id: 755,
  name: "Crispy Sesame Roasted Edamame",
  category: "Snack",
  time: "20 min",
  emoji: "🫛",
  description: "Crunchy roasted edamame tossed with sesame seeds, garlic, and a touch of soy sauce.",
  ingredients: ["1 cup shelled cooked edamame", "1 tsp olive oil", "1 tsp sesame seeds", "½ tsp soy sauce", "¼ tsp garlic powder", "Black pepper"],
  instructions: ["Preheat the oven to 200°C.", "Pat the cooked edamame dry.", "Toss with olive oil, soy sauce, garlic powder, and pepper.", "Spread in a single layer on a lined baking tray.", "Roast for 15–18 minutes, stirring once.", "Sprinkle with sesame seeds and allow to cool slightly."]
},
{
  id: 756,
  name: "Vanilla Strawberry Almond Yogurt Parfait",
  category: "Snack",
  time: "10 min",
  emoji: "🍓",
  description: "Layers of vanilla yogurt, fresh strawberries, oats, and crunchy almonds.",
  ingredients: ["¾ cup plain yogurt", "½ cup chopped strawberries", "2 tbsp rolled oats", "1 tbsp sliced almonds", "¼ tsp vanilla extract", "1 tsp honey"],
  instructions: ["Mix yogurt with vanilla extract and honey.", "Spoon half the yogurt into a serving glass.", "Add a layer of strawberries and rolled oats.", "Add the remaining yogurt.", "Top with sliced almonds and the remaining strawberries.", "Serve chilled."]
},
{
  id: 757,
  name: "Spinach Corn Cheese Breakfast Paratha",
  category: "Breakfast",
  time: "25 min",
  emoji: "🫓",
  description: "Whole wheat flatbread stuffed with spinach, sweet corn, and a little melted cheese.",
  ingredients: ["1 cup whole wheat flour", "½ cup chopped spinach", "¼ cup sweet corn", "¼ cup grated cheese", "¼ tsp cumin powder", "¼ tsp chilli flakes", "½ tsp olive oil", "Water as needed", "Salt"],
  instructions: ["Mix whole wheat flour, salt, and enough water to make a soft dough.", "Combine spinach, corn, cheese, cumin, and chilli flakes.", "Divide the dough into portions and roll each into a small circle.", "Place some filling in the centre and seal the edges.", "Roll gently into a flatbread.", "Cook on a heated pan with a little olive oil until both sides are golden."]
},
{
  id: 758,
  name: "Peanut Butter Apple Overnight Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍎",
  description: "A creamy make-ahead breakfast with oats, apple, peanut butter, and cinnamon.",
  ingredients: ["½ cup rolled oats", "½ cup milk", "¼ cup plain yogurt", "½ apple, grated", "1 tbsp peanut butter", "¼ tsp cinnamon", "1 tsp chia seeds"],
  instructions: ["Combine oats, milk, yogurt, and chia seeds.", "Stir in grated apple and cinnamon.", "Add peanut butter and mix gently.", "Cover and refrigerate overnight or for at least 4 hours.", "Stir before serving and add a few apple pieces on top."]
},
{
  id: 759,
  name: "Vegetable Semolina Yogurt Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savoury pancakes made with semolina, yogurt, and finely chopped vegetables.",
  ingredients: ["½ cup semolina", "¼ cup plain yogurt", "¼ cup grated carrot", "2 tbsp chopped capsicum", "2 tbsp chopped tomato", "¼ tsp cumin seeds", "¼ cup water", "1 tsp olive oil", "Salt"],
  instructions: ["Combine semolina and yogurt in a bowl.", "Add water and let the mixture rest for 10 minutes.", "Mix in carrot, capsicum, tomato, cumin, and salt.", "Add a little more water if the batter is too thick.", "Heat a lightly oiled pan and pour in a small portion.", "Spread gently and cook both sides until golden."]
},
{
  id: 760,
  name: "Roasted Cauliflower Hummus Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A wholesome wrap filled with spiced roasted cauliflower, hummus, and fresh vegetables.",
  ingredients: ["1 whole wheat tortilla", "1 cup small cauliflower florets", "2 tbsp hummus", "¼ cup shredded lettuce", "¼ cup diced cucumber", "1 tsp olive oil", "½ tsp paprika", "¼ tsp cumin powder", "1 tsp lemon juice", "Salt"],
  instructions: ["Preheat the oven to 200°C.", "Toss cauliflower with olive oil, paprika, cumin, and salt.", "Roast for 15–18 minutes until tender and lightly browned.", "Spread hummus over the tortilla.", "Add roasted cauliflower, lettuce, and cucumber.", "Drizzle with lemon juice, roll tightly, and serve."]
},
{
  id: 761,
  name: "Lentil Cucumber Tomato Quinoa Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A refreshing protein-rich salad combining quinoa, lentils, cucumber, and tomatoes.",
  ingredients: ["½ cup cooked quinoa", "½ cup cooked green lentils", "¼ cup chopped cucumber", "¼ cup chopped tomato", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt", "Black pepper"],
  instructions: ["Allow the cooked quinoa and lentils to cool.", "Combine them in a large bowl.", "Add cucumber and tomato.", "Whisk lemon juice, olive oil, salt, and pepper.", "Pour the dressing over the salad.", "Garnish with parsley and toss gently."]
},
{
  id: 762,
  name: "Creamy Peas Paneer Whole Wheat Toast",
  category: "Lunch",
  time: "15 min",
  emoji: "🍞",
  description: "Crunchy toast topped with mashed green peas, paneer, and a light herb seasoning.",
  ingredients: ["2 slices whole wheat bread", "½ cup cooked green peas", "¼ cup crumbled paneer", "1 tbsp plain yogurt", "1 tsp lemon juice", "¼ tsp roasted cumin powder", "¼ tsp dried herbs", "Salt", "Black pepper"],
  instructions: ["Toast the bread slices until crisp.", "Mash the cooked peas in a bowl.", "Mix in paneer, yogurt, lemon juice, and cumin powder.", "Season with dried herbs, salt, and pepper.", "Spread the mixture evenly over the toast.", "Serve immediately."]
},
{
  id: 763,
  name: "Vegetable Tofu Coconut Noodle Bowl",
  category: "Dinner",
  time: "25 min",
  emoji: "🍜",
  description: "A comforting noodle bowl with tofu, vegetables, and a mild coconut broth.",
  ingredients: ["1 cup cooked noodles", "½ cup firm tofu cubes", "¼ cup sliced carrot", "¼ cup chopped spinach", "¼ cup coconut milk", "¾ cup vegetable broth", "1 small garlic clove, minced", "½ tsp grated ginger", "1 tsp soy sauce"],
  instructions: ["Heat a saucepan and sauté garlic and ginger briefly.", "Add vegetable broth and coconut milk.", "Stir in soy sauce and bring to a gentle simmer.", "Add carrot and cook until slightly tender.", "Add tofu and spinach.", "Place cooked noodles in a bowl and pour the hot broth over them.", "Serve warm."]
},
{
  id: 764,
  name: "Tomato Basil Chickpea Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🍅",
  description: "A simple rice dish with chickpeas, juicy tomatoes, and fragrant basil.",
  ingredients: ["1 cup cooked rice", "½ cup cooked chickpeas", "1 medium tomato, chopped", "¼ cup chopped onion", "1 tsp olive oil", "1 small garlic clove, minced", "½ tsp dried basil", "¼ tsp paprika", "Salt", "Black pepper"],
  instructions: ["Heat olive oil in a pan and sauté the garlic and onion.", "Add chopped tomato and cook until soft.", "Stir in paprika, basil, salt, and pepper.", "Add chickpeas and cook for 3 minutes.", "Mix in the cooked rice.", "Heat through and serve."]
},
{
  id: 765,
  name: "Sweet Potato Pea Paneer Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "A mildly spiced curry with sweet potato, green peas, and tender paneer cubes.",
  ingredients: ["½ cup diced sweet potato", "¼ cup green peas", "½ cup paneer cubes", "½ cup chopped tomato", "¼ cup chopped onion", "¼ cup plain yogurt", "½ tsp cumin powder", "¼ tsp turmeric", "1 tsp olive oil", "Salt"],
  instructions: ["Heat olive oil in a pan and sauté the onion.", "Add tomato, cumin, and turmeric.", "Cook until the tomato softens.", "Add sweet potato, peas, and a little water.", "Cover and cook until the vegetables are tender.", "Lower the heat and stir in yogurt.", "Add paneer and salt, then simmer gently for 3 minutes."]
},
{
  id: 766,
  name: "Baked Zucchini Chickpea Oat Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥒",
  description: "Tender baked patties made with grated zucchini, chickpeas, and rolled oats.",
  ingredients: ["½ cup grated zucchini", "½ cup cooked chickpeas", "¼ cup rolled oats", "2 tbsp whole wheat flour", "½ tsp cumin powder", "¼ tsp garlic powder", "1 tsp olive oil", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Squeeze excess moisture from the grated zucchini.", "Mash the chickpeas in a bowl.", "Add zucchini, oats, flour, and seasonings.", "Mix until the ingredients hold together.", "Shape into small patties and brush lightly with olive oil.", "Bake for 18–20 minutes, turning halfway through."]
},
{
  id: 767,
  name: "Crispy Cinnamon Coconut Banana Chips",
  category: "Snack",
  time: "25 min",
  emoji: "🍌",
  description: "Thin baked banana slices with a gentle cinnamon flavour and a light coconut coating.",
  ingredients: ["1 firm banana", "1 tsp lemon juice", "¼ tsp cinnamon", "1 tbsp finely shredded coconut"],
  instructions: ["Preheat the oven to 120°C.", "Slice the banana into thin, even rounds.", "Toss gently with lemon juice and cinnamon.", "Arrange the slices in a single layer on a lined baking tray.", "Sprinkle lightly with shredded coconut.", "Bake for 20–25 minutes, checking regularly.", "Cool completely before serving."]
},
{
  id: 768,
  name: "Blueberry Coconut Yogurt Chia Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🫐",
  description: "Chilled yogurt cups layered with blueberries, chia seeds, and coconut.",
  ingredients: ["¾ cup plain yogurt", "½ cup blueberries", "1 tbsp chia seeds", "1 tbsp shredded coconut", "1 tsp honey", "¼ tsp vanilla extract"],
  instructions: ["Mix yogurt with chia seeds, honey, and vanilla.", "Let the mixture rest for 5 minutes.", "Spoon half into a serving glass.", "Add a layer of blueberries.", "Top with the remaining yogurt mixture.", "Sprinkle with shredded coconut and chill before serving."]
},
{
  id: 769,
  name: "Methi Paneer Breakfast Thepla",
  category: "Breakfast",
  time: "25 min",
  emoji: "🫓",
  description: "Soft whole wheat flatbreads flavoured with fresh fenugreek leaves and crumbled paneer.",
  ingredients: ["1 cup whole wheat flour", "½ cup chopped methi leaves", "¼ cup crumbled paneer", "¼ tsp turmeric", "½ tsp cumin powder", "2 tbsp plain yogurt", "1 tsp olive oil", "Water as needed", "Salt"],
  instructions: ["Combine flour, methi, paneer, turmeric, cumin, and salt.", "Add yogurt and enough water to make a soft dough.", "Divide the dough into small portions.", "Roll each portion into a thin flatbread.", "Cook on a heated pan with a little olive oil.", "Flip and cook both sides until lightly golden."]
},
{
  id: 770,
  name: "Raspberry Almond Overnight Quinoa",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍓",
  description: "A chilled breakfast bowl made with cooked quinoa, yogurt, raspberries, and almonds.",
  ingredients: ["½ cup cooked quinoa", "½ cup milk", "¼ cup plain yogurt", "¼ cup raspberries", "1 tbsp chopped almonds", "1 tsp honey", "½ tsp chia seeds"],
  instructions: ["Combine cooked quinoa, milk, yogurt, and chia seeds.", "Stir in honey.", "Cover and refrigerate for at least 2 hours.", "Spoon into a serving bowl.", "Top with raspberries and chopped almonds."]
},
{
  id: 771,
  name: "Sweet Potato Spinach Breakfast Hash",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍠",
  description: "A colourful breakfast hash with tender sweet potato cubes, spinach, and mild spices.",
  ingredients: ["1 medium sweet potato, diced", "1 cup chopped spinach", "¼ cup chopped onion", "¼ cup diced bell pepper", "½ tsp cumin powder", "¼ tsp paprika", "1 tsp olive oil", "Salt", "Black pepper"],
  instructions: ["Heat olive oil in a pan.", "Add sweet potato cubes and cook until nearly tender.", "Stir in onion and bell pepper.", "Add cumin, paprika, salt, and pepper.", "Cover and cook until the vegetables are soft.", "Add spinach and cook until wilted.", "Serve warm."]
},
{
  id: 772,
  name: "Lemon Chickpea Avocado Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🥑",
  description: "A fresh pita pocket filled with creamy avocado, chickpeas, cucumber, and lemon.",
  ingredients: ["1 whole wheat pita bread", "½ cup cooked chickpeas", "½ ripe avocado", "¼ cup diced cucumber", "¼ cup chopped tomato", "1 tsp lemon juice", "¼ tsp cumin powder", "Salt", "Black pepper"],
  instructions: ["Mash the avocado with lemon juice, cumin, salt, and pepper.", "Lightly mash half of the chickpeas.", "Mix the mashed chickpeas with the avocado.", "Fold in the remaining chickpeas, cucumber, and tomato.", "Warm the pita slightly and open the pocket.", "Fill with the mixture and serve."]
},
{
  id: 773,
  name: "Roasted Vegetable Barley Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "A hearty barley salad with roasted vegetables and a simple lemon herb dressing.",
  ingredients: ["½ cup cooked barley", "¼ cup diced zucchini", "¼ cup chopped bell pepper", "¼ cup diced carrot", "1 tsp olive oil", "1 tbsp lemon juice", "½ tsp dried oregano", "1 tbsp chopped parsley", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 200°C.", "Toss zucchini, bell pepper, and carrot with olive oil and oregano.", "Roast for 15–18 minutes until tender.", "Place cooked barley in a bowl.", "Add the roasted vegetables.", "Drizzle with lemon juice and season with salt and pepper.", "Garnish with parsley and toss."]
},
{
  id: 774,
  name: "Creamy Tomato White Bean Toast",
  category: "Lunch",
  time: "15 min",
  emoji: "🍞",
  description: "Toasted whole wheat bread topped with creamy white beans and seasoned tomatoes.",
  ingredients: ["2 slices whole wheat bread", "½ cup cooked white beans", "½ cup chopped tomato", "1 small garlic clove, minced", "1 tsp olive oil", "¼ tsp dried oregano", "1 tsp lemon juice", "Salt", "Black pepper"],
  instructions: ["Toast the bread slices until crisp.", "Heat olive oil in a pan and sauté the garlic briefly.", "Add chopped tomatoes, oregano, salt, and pepper.", "Cook until the tomatoes soften.", "Mash the white beans lightly and stir them into the tomato mixture.", "Add lemon juice and spoon over the toast."]
},
{
  id: 775,
  name: "Vegetable Paneer Millet Pulao",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "A fragrant millet pulao with paneer cubes, peas, carrots, and mild spices.",
  ingredients: ["½ cup foxtail millet", "½ cup paneer cubes", "¼ cup diced carrot", "¼ cup green peas", "¼ cup chopped beans", "½ tsp cumin seeds", "¼ tsp turmeric", "1 tsp olive oil", "1½ cups water", "Salt"],
  instructions: ["Rinse the millet thoroughly.", "Heat olive oil in a saucepan and add cumin seeds.", "Add carrot, peas, beans, and turmeric.", "Sauté the vegetables for a few minutes.", "Add millet, water, and salt.", "Cover and cook until the millet is tender.", "Stir in paneer and cook for another 2 minutes."]
},
{
  id: 776,
  name: "Creamy Broccoli Chickpea Curry",
  category: "Dinner",
  time: "25 min",
  emoji: "🥦",
  description: "A mild creamy curry combining broccoli florets, chickpeas, and coconut milk.",
  ingredients: ["1 cup broccoli florets", "½ cup cooked chickpeas", "½ cup coconut milk", "½ cup chopped tomato", "¼ cup chopped onion", "½ tsp coriander powder", "¼ tsp turmeric", "1 tsp olive oil", "Salt"],
  instructions: ["Heat olive oil in a pan and sauté the onion.", "Add tomato, coriander powder, and turmeric.", "Cook until the tomato softens.", "Add broccoli and chickpeas.", "Pour in coconut milk and a little water.", "Simmer until the broccoli is tender.", "Season with salt and serve."]
},
{
  id: 777,
  name: "Spinach Corn Whole Wheat Lasagna Rolls",
  category: "Dinner",
  time: "35 min",
  emoji: "🍝",
  description: "Whole wheat pasta sheets rolled with spinach, sweet corn, paneer, and tomato sauce.",
  ingredients: ["3 whole wheat lasagna sheets", "½ cup chopped spinach", "¼ cup sweet corn", "¼ cup crumbled paneer", "½ cup tomato pasta sauce", "2 tbsp grated cheese", "¼ tsp dried oregano", "Black pepper"],
  instructions: ["Cook the lasagna sheets according to package instructions.", "Mix spinach, corn, paneer, oregano, and black pepper.", "Spread the filling over each cooked sheet.", "Roll each sheet carefully.", "Spread some tomato sauce in a small baking dish.", "Place the rolls in the dish and spoon remaining sauce over them.", "Sprinkle with cheese and bake at 190°C for 15–18 minutes."]
},
{
  id: 778,
  name: "Baked Beetroot Oat Paneer Bites",
  category: "Snack",
  time: "25 min",
  emoji: "❤️",
  description: "Colourful baked bites made with beetroot, paneer, oats, and gentle spices.",
  ingredients: ["½ cup grated cooked beetroot", "½ cup crumbled paneer", "¼ cup rolled oats", "2 tbsp whole wheat flour", "¼ tsp cumin powder", "¼ tsp garlic powder", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 190°C and line a baking tray.", "Combine beetroot and paneer in a bowl.", "Add oats, flour, cumin, garlic powder, salt, and pepper.", "Mix until the ingredients hold together.", "Shape into small bite-sized portions.", "Arrange on the tray and bake for 18–20 minutes, turning once."]
},
{
  id: 779,
  name: "Crispy Baked Herbed Potato Coins",
  category: "Snack",
  time: "30 min",
  emoji: "🥔",
  description: "Oven-baked potato rounds seasoned with garlic, oregano, and black pepper.",
  ingredients: ["1 medium potato", "1 tsp olive oil", "½ tsp dried oregano", "¼ tsp garlic powder", "¼ tsp paprika", "Salt", "Black pepper"],
  instructions: ["Preheat the oven to 200°C.", "Wash the potato and cut it into even round slices.", "Pat the slices dry.", "Toss with olive oil, oregano, garlic powder, paprika, salt, and pepper.", "Arrange in a single layer on a lined baking tray.", "Bake for 20–25 minutes, turning halfway through.", "Allow to cool slightly before serving."]
},
{
  id: 780,
  name: "Peach Coconut Almond Yogurt Bowl",
  category: "Snack",
  time: "10 min",
  emoji: "🍑",
  description: "Creamy yogurt topped with fresh peaches, toasted almonds, and coconut flakes.",
  ingredients: ["¾ cup plain yogurt", "½ cup diced peach", "1 tbsp sliced almonds", "1 tbsp shredded coconut", "1 tsp honey", "¼ tsp cinnamon"],
  instructions: ["Spoon yogurt into a serving bowl.", "Arrange diced peach over the yogurt.", "Sprinkle with sliced almonds and shredded coconut.", "Add cinnamon and drizzle with honey.", "Serve chilled."]
},
{
  id: 781,
  name: "Spinach Tomato Breakfast Idli",
  category: "Breakfast",
  time: "25 min",
  emoji: "🥬",
  description: "Soft idlis mixed with spinach and tomato for a savoury breakfast.",
  ingredients: ["1 cup idli batter", "1/2 cup chopped spinach", "1 small tomato, chopped", "1/4 tsp mustard seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add mustard seeds.", "Add spinach and tomato, then cook until softened.", "Mix the vegetables into the idli batter.", "Pour into greased idli moulds and steam until cooked."]
},
{
  id: 782,
  name: "Banana Sesame Breakfast Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍌",
  description: "A creamy banana smoothie blended with sesame seeds and milk.",
  ingredients: ["1 ripe banana", "1 cup milk", "1 tbsp sesame seeds", "1 tsp honey", "2 ice cubes"],
  instructions: ["Add banana, milk, sesame seeds and honey to a blender.", "Blend until smooth and creamy.", "Add ice and blend briefly again.", "Pour into a glass and serve."]
},
{
  id: 783,
  name: "Vegetable Paneer Breakfast Muffins",
  category: "Breakfast",
  time: "30 min",
  emoji: "🧁",
  description: "Small savoury baked muffins filled with paneer and colourful vegetables.",
  ingredients: ["1/2 cup crumbled paneer", "1/2 cup whole wheat flour", "1/4 cup grated carrot", "1/4 cup chopped capsicum", "1/4 cup yogurt", "1/2 tsp baking powder", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 180°C and lightly grease a muffin tray.", "Mix flour, baking powder, yogurt, paneer and vegetables.", "Season with salt and pepper.", "Divide the mixture into muffin cups.", "Bake for 18–22 minutes or until set."]
},
{
  id: 784,
  name: "Roasted Pumpkin Hummus Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A soft whole wheat wrap filled with roasted pumpkin, hummus and fresh greens.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cubed pumpkin", "2 tbsp hummus", "1/4 cup lettuce", "2 tbsp chopped cucumber", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Toss pumpkin with olive oil, salt and pepper.", "Roast or pan-cook until tender.", "Spread hummus over the tortilla.", "Add lettuce, cucumber and pumpkin.", "Roll tightly and cut in half."]
},
{
  id: 785,
  name: "Lemon Mint Chickpea Couscous",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "Fluffy couscous tossed with chickpeas, mint and a bright lemon dressing.",
  ingredients: ["1 cup cooked couscous", "1/2 cup cooked chickpeas", "1/4 cup chopped cucumber", "2 tbsp chopped mint", "1 tbsp lemon juice", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Prepare couscous according to the package instructions.", "Fluff with a fork and allow it to cool slightly.", "Add chickpeas, cucumber and mint.", "Mix lemon juice, olive oil and salt.", "Pour the dressing over the couscous and toss."]
},
{
  id: 786,
  name: "Creamy Carrot Lentil Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "A filling sandwich with mashed lentils, grated carrot and a creamy yogurt spread.",
  ingredients: ["4 slices whole wheat bread", "1/2 cup cooked red lentils", "1/2 cup grated carrot", "2 tbsp thick yogurt", "1/4 tsp cumin powder", "Salt and pepper to taste"],
  instructions: ["Mash the cooked lentils in a bowl.", "Mix in carrot, yogurt, cumin, salt and pepper.", "Spread the filling over two bread slices.", "Cover with the remaining slices.", "Cut and serve."]
},
{
  id: 787,
  name: "Vegetable Peanut Rice Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥜",
  description: "A colourful rice bowl with sautéed vegetables and a simple peanut dressing.",
  ingredients: ["1 cup cooked rice", "1/2 cup sliced cabbage", "1/4 cup sliced carrots", "1/4 cup capsicum", "1 tbsp peanut butter", "1 tsp soy sauce", "1 tsp lemon juice"],
  instructions: ["Sauté cabbage, carrots and capsicum until tender-crisp.", "Mix peanut butter, soy sauce and lemon juice with a little warm water.", "Add cooked rice to a serving bowl.", "Top with the vegetables.", "Drizzle with peanut dressing and serve."]
},
{
  id: 788,
  name: "Paneer Spinach Stuffed Sweet Potato",
  category: "Dinner",
  time: "35 min",
  emoji: "🍠",
  description: "Baked sweet potatoes filled with a warm spinach and paneer mixture.",
  ingredients: ["2 medium sweet potatoes", "1/2 cup crumbled paneer", "1 cup chopped spinach", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Bake sweet potatoes at 200°C until tender.", "Heat olive oil in a pan and sauté garlic briefly.", "Add spinach and cook until wilted.", "Stir in paneer, salt and pepper.", "Split the sweet potatoes and fill with the paneer mixture."]
},
{
  id: 789,
  name: "Tomato Coconut Vegetable Stew",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A gently spiced vegetable stew simmered in a tomato and coconut milk sauce.",
  ingredients: ["1 cup mixed vegetables", "1 small onion, chopped", "1 tomato, chopped", "1/2 cup coconut milk", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion until soft.", "Add ginger paste, tomato and turmeric.", "Cook until the tomato softens.", "Add mixed vegetables and a little water.", "Cover and cook until vegetables are tender.", "Stir in coconut milk, season and simmer gently."]
},
{
  id: 790,
  name: "Mushroom Peas Stuffed Bell Peppers",
  category: "Dinner",
  time: "35 min",
  emoji: "🫑",
  description: "Bell peppers filled with a savoury mushroom, pea and rice mixture.",
  ingredients: ["2 bell peppers, halved", "1/2 cup chopped mushrooms", "1/4 cup green peas", "1/2 cup cooked rice", "1 tbsp tomato puree", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Heat oil and cook mushrooms and peas until tender.", "Mix in cooked rice, tomato puree, salt and pepper.", "Fill the bell pepper halves with the mixture.", "Place in a baking dish and cover loosely with foil.", "Bake for 20–25 minutes until the peppers soften."]
},
{
  id: 791,
  name: "Crispy Baked Carrot Chickpea Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Golden oven-baked patties made with chickpeas, grated carrot and mild spices.",
  ingredients: ["1 cup cooked chickpeas", "1/2 cup grated carrot", "2 tbsp breadcrumbs", "1/4 tsp cumin powder", "1 tbsp chopped coriander", "1 tsp oil", "Salt to taste"],
  instructions: ["Mash the chickpeas in a bowl.", "Add carrot, breadcrumbs, cumin, coriander and salt.", "Mix and shape into small patties.", "Brush lightly with oil.", "Bake at 190°C for 15–18 minutes, turning once."]
},
{
  id: 792,
  name: "Cocoa Banana Yogurt Dip",
  category: "Snack",
  time: "5 min",
  emoji: "🍫",
  description: "A smooth chocolate-flavoured yogurt dip served with fresh fruit slices.",
  ingredients: ["1/2 cup thick yogurt", "1/2 ripe banana", "1 tsp unsweetened cocoa powder", "1 tsp honey", "1 apple, sliced"],
  instructions: ["Mash the banana until smooth.", "Mix with yogurt, cocoa powder and honey.", "Stir until creamy and evenly combined.", "Serve as a dip with apple slices."]
},
{
  id: 793,
  name: "Masala Paneer Breakfast Poha",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍲",
  description: "A comforting poha with crumbled paneer, peas and mild Indian spices.",
  ingredients: ["1 cup flattened rice", "1/2 cup crumbled paneer", "1/4 cup green peas", "1 small onion, chopped", "1/4 tsp turmeric", "1/2 tsp mustard seeds", "1 tsp oil", "Lemon juice and salt to taste"],
  instructions: ["Rinse flattened rice briefly and let it soften.", "Heat oil and add mustard seeds and onion.", "Add peas, turmeric and salt, then cook until tender.", "Stir in paneer and softened flattened rice.", "Cook for a few minutes and finish with lemon juice."]
},
{
  id: 794,
  name: "Apple Cinnamon Chia Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍎",
  description: "A refreshing apple smoothie blended with yogurt, cinnamon and chia seeds.",
  ingredients: ["1 apple, chopped", "1/2 cup plain yogurt", "1/2 cup milk", "1 tsp chia seeds", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Add apple, yogurt and milk to a blender.", "Add chia seeds, cinnamon and honey.", "Blend until smooth.", "Pour into a glass and serve chilled."]
},
{
  id: 795,
  name: "Savory Corn and Spinach Breakfast Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savoury pancakes made with corn, spinach and whole wheat flour.",
  ingredients: ["1/2 cup whole wheat flour", "1/4 cup sweet corn", "1/4 cup chopped spinach", "1/4 cup yogurt", "1/4 tsp cumin powder", "Water as needed", "Salt to taste"],
  instructions: ["Combine flour, corn, spinach, yogurt, cumin and salt.", "Add water gradually to make a thick batter.", "Heat a lightly greased pan.", "Pour small portions of batter onto the pan.", "Cook both sides until golden and fully set."]
},
{
  id: 796,
  name: "Mediterranean White Bean Pita Pockets",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "Pita pockets filled with white beans, cucumber, tomato and a lemony yogurt dressing.",
  ingredients: ["2 small whole wheat pita breads", "1/2 cup cooked white beans", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "2 tbsp plain yogurt", "1 tsp lemon juice", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Mix yogurt, lemon juice, parsley, salt and pepper.", "Combine white beans, cucumber and tomato.", "Pour the dressing over the bean mixture.", "Cut pita breads into pockets.", "Fill each pocket with the prepared mixture."]
},
{
  id: 797,
  name: "Roasted Broccoli and Sweet Potato Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🥦",
  description: "A warm salad combining roasted broccoli, sweet potato and a light lemon dressing.",
  ingredients: ["1 cup broccoli florets", "1 cup cubed sweet potato", "1 tbsp olive oil", "1 tbsp lemon juice", "1 tbsp pumpkin seeds", "1/4 tsp paprika", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss broccoli and sweet potato with olive oil, paprika, salt and pepper.", "Spread on a baking tray and roast until tender.", "Transfer to a serving bowl.", "Add lemon juice and pumpkin seeds, then toss gently."]
},
{
  id: 798,
  name: "Creamy Peas and Carrot Pasta Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🍝",
  description: "A chilled pasta salad with green peas, carrots and a creamy yogurt dressing.",
  ingredients: ["1 cup cooked whole wheat pasta", "1/4 cup green peas", "1/4 cup diced carrot", "3 tbsp plain yogurt", "1 tsp mustard", "1 tsp lemon juice", "Salt and pepper to taste"],
  instructions: ["Cook peas and carrots until tender, then cool.", "Place cooked pasta in a large bowl.", "Add the vegetables.", "Mix yogurt, mustard, lemon juice, salt and pepper.", "Toss the dressing with the pasta and chill before serving."]
},
{
  id: 799,
  name: "Lemon Herb Vegetable Barley Bowl",
  category: "Lunch",
  time: "30 min",
  emoji: "🥗",
  description: "Nutty barley served with fresh vegetables and a simple lemon herb dressing.",
  ingredients: ["1 cup cooked barley", "1/4 cup chopped cucumber", "1/4 cup grated carrot", "1/4 cup chopped capsicum", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped coriander", "Salt to taste"],
  instructions: ["Cook barley according to the package instructions and cool slightly.", "Add cucumber, carrot and capsicum.", "Mix lemon juice, olive oil, coriander and salt.", "Pour the dressing over the barley.", "Toss well and serve."]
},
{
  id: 800,
  name: "Paneer Mushroom Pea Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "Paneer, mushrooms and green peas simmered in a lightly spiced tomato gravy.",
  ingredients: ["1/2 cup paneer cubes", "1/2 cup sliced mushrooms", "1/4 cup green peas", "1 tomato, pureed", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil and sauté onion until soft.", "Add ginger paste and tomato puree.", "Stir in turmeric and salt, then cook until thickened.", "Add mushrooms and peas with a little water.", "Cover and cook until tender.", "Add paneer and simmer gently for a few minutes."]
},
{
  id: 801,
  name: "Spinach Chickpea Stuffed Tomatoes",
  category: "Dinner",
  time: "30 min",
  emoji: "🍅",
  description: "Juicy tomatoes filled with a warm mixture of chickpeas, spinach and herbs.",
  ingredients: ["4 large tomatoes", "1/2 cup cooked chickpeas", "1/2 cup chopped spinach", "2 tbsp breadcrumbs", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Slice the tops off the tomatoes and carefully scoop out the centres.", "Mash the chickpeas lightly and mix with spinach, garlic, breadcrumbs, salt and pepper.", "Fill the tomatoes with the mixture.", "Place in a baking dish and drizzle with olive oil.", "Bake until the tomatoes soften and the filling is heated through."]
},
{
  id: 802,
  name: "Creamy Pumpkin Spinach Pasta",
  category: "Dinner",
  time: "25 min",
  emoji: "🎃",
  description: "Whole wheat pasta coated in a smooth pumpkin sauce with fresh spinach.",
  ingredients: ["1 cup cooked whole wheat pasta", "1/2 cup cooked pumpkin puree", "1 cup chopped spinach", "2 tbsp milk", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a pan and sauté garlic briefly.", "Add pumpkin puree and milk, then stir until smooth.", "Add spinach and cook until wilted.", "Season with salt and pepper.", "Toss in cooked pasta and warm through before serving."]
},
{
  id: 803,
  name: "Crispy Baked Zucchini Chickpea Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🥒",
  description: "Bite-sized baked snacks made with grated zucchini, chickpeas and mild seasoning.",
  ingredients: ["1/2 cup grated zucchini, squeezed dry", "1/2 cup mashed cooked chickpeas", "2 tbsp breadcrumbs", "1 tbsp grated cheese", "1/4 tsp garlic powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Combine zucchini, chickpeas, breadcrumbs and cheese.", "Add garlic powder and salt, then mix well.", "Shape into small bites and place on a lined tray.", "Brush lightly with olive oil.", "Bake until firm and lightly golden, turning once."]
},
{
  id: 804,
  name: "Coconut Cardamom Date Yogurt Bowl",
  category: "Snack",
  time: "5 min",
  emoji: "🥥",
  description: "A creamy yogurt bowl topped with chopped dates, coconut and fragrant cardamom.",
  ingredients: ["3/4 cup plain yogurt", "2 dates, finely chopped", "1 tbsp grated coconut", "1 tbsp chopped almonds", "A pinch of cardamom powder"],
  instructions: ["Spoon yogurt into a serving bowl.", "Add chopped dates and grated coconut.", "Sprinkle with almonds and cardamom.", "Mix lightly and serve."]
},
{
  id: 805,
  name: "Vegetable Paneer Breakfast Dalia",
  category: "Breakfast",
  time: "25 min",
  emoji: "🥣",
  description: "A warm savoury broken wheat porridge with paneer and mixed vegetables.",
  ingredients: ["1/2 cup broken wheat", "1/4 cup crumbled paneer", "1/4 cup chopped carrots", "1/4 cup green peas", "1 small onion, chopped", "1/4 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add onion, carrots and peas, then sauté briefly.", "Stir in broken wheat and enough water.", "Cover and cook until the wheat is soft.", "Mix in paneer and salt, then serve warm."]
},
{
  id: 806,
  name: "Strawberry Almond Overnight Millet",
  category: "Breakfast",
  time: "5 min + chilling",
  emoji: "🍓",
  description: "A chilled millet breakfast with strawberries, almonds and creamy milk.",
  ingredients: ["1/2 cup cooked millet", "1/2 cup milk", "1/4 cup chopped strawberries", "1 tbsp chopped almonds", "1 tsp chia seeds", "1 tsp honey"],
  instructions: ["Combine cooked millet, milk, chia seeds and honey in a bowl.", "Cover and refrigerate overnight.", "Stir well in the morning.", "Top with strawberries and almonds before serving."]
},
{
  id: 807,
  name: "Cottage Cheese Vegetable Toast",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍞",
  description: "Whole wheat toast topped with cottage cheese, tomato and crunchy vegetables.",
  ingredients: ["2 slices whole wheat bread", "1/2 cup cottage cheese", "1/4 cup chopped tomato", "2 tbsp chopped capsicum", "1 tbsp chopped coriander", "Black pepper to taste"],
  instructions: ["Toast the bread slices until lightly crisp.", "Mix cottage cheese with tomato, capsicum and coriander.", "Season with black pepper.", "Spread the mixture over the toast and serve."]
},
{
  id: 808,
  name: "Roasted Beetroot and Hummus Grain Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "A colourful grain bowl with roasted beetroot, hummus and fresh cucumber.",
  ingredients: ["1/2 cup cooked quinoa", "1/2 cup cubed beetroot", "2 tbsp hummus", "1/4 cup chopped cucumber", "1 tsp olive oil", "1 tsp lemon juice", "Salt and pepper to taste"],
  instructions: ["Toss beetroot with olive oil, salt and pepper.", "Roast at 200°C until tender.", "Place cooked quinoa in a bowl.", "Add beetroot and cucumber.", "Top with hummus and drizzle with lemon juice."]
},
{
  id: 809,
  name: "Creamy Broccoli White Bean Sandwich",
  category: "Lunch",
  time: "15 min",
  emoji: "🥪",
  description: "Mashed white beans and broccoli make a creamy, satisfying sandwich filling.",
  ingredients: ["4 slices whole wheat bread", "1/2 cup cooked white beans", "1/2 cup finely chopped cooked broccoli", "2 tbsp yogurt", "1/4 tsp garlic powder", "Salt and pepper to taste"],
  instructions: ["Mash the white beans in a bowl.", "Mix in broccoli, yogurt and garlic powder.", "Season with salt and pepper.", "Spread the filling over two bread slices.", "Cover with the remaining slices and serve."]
},
{
  id: 810,
  name: "Lemon Sesame Tofu Rice Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🍚",
  description: "A fresh rice salad with tofu, crunchy vegetables and sesame lemon dressing.",
  ingredients: ["1 cup cooked rice", "1/2 cup cubed tofu", "1/4 cup sliced cucumber", "1/4 cup grated carrot", "1 tsp sesame seeds", "1 tbsp lemon juice", "1 tsp soy sauce"],
  instructions: ["Lightly pan-cook tofu until golden.", "Place cooked rice in a bowl and allow it to cool slightly.", "Add tofu, cucumber and carrot.", "Mix sesame seeds, lemon juice and soy sauce.", "Pour the dressing over the rice and toss gently."]
},
{
  id: 811,
  name: "Mushroom Spinach Lentil Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "A hearty one-pot rice dish with lentils, mushrooms and fresh spinach.",
  ingredients: ["1/2 cup rice", "1/4 cup cooked lentils", "1/2 cup sliced mushrooms", "1 cup chopped spinach", "1 small onion, chopped", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion.", "Add mushrooms and cook until softened.", "Stir in rice, lentils, cumin and salt.", "Add water and cook until the rice is nearly done.", "Add spinach and cook until wilted and the rice is tender."]
},
{
  id: 812,
  name: "Sweet Potato Chickpea Tomato Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "Sweet potato and chickpeas simmered in a mild tomato and spice gravy.",
  ingredients: ["1 cup cubed sweet potato", "1/2 cup cooked chickpeas", "1 tomato, pureed", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion until soft.", "Add ginger paste, tomato puree and turmeric.", "Cook until the tomato mixture thickens.", "Add sweet potato, chickpeas and a little water.", "Cover and simmer until the sweet potato is tender."]
},
{
  id: 813,
  name: "Creamy Cauliflower Pea Barley",
  category: "Dinner",
  time: "30 min",
  emoji: "🥘",
  description: "Tender barley cooked with cauliflower and peas in a lightly creamy sauce.",
  ingredients: ["1/2 cup pearl barley", "1/2 cup cauliflower florets", "1/4 cup green peas", "2 tbsp milk", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Cook barley in water until tender, then drain if needed.", "Heat olive oil and sauté garlic briefly.", "Add cauliflower and peas with a splash of water.", "Cover and cook until the vegetables soften.", "Stir in barley and milk.", "Season and simmer briefly until creamy."]
},
{
  id: 814,
  name: "Baked Paneer Corn Vegetable Cups",
  category: "Snack",
  time: "25 min",
  emoji: "🧀",
  description: "Small baked savoury cups filled with paneer, sweet corn and colourful vegetables.",
  ingredients: ["1/2 cup crumbled paneer", "1/4 cup sweet corn", "1/4 cup chopped capsicum", "2 tbsp breadcrumbs", "2 tbsp yogurt", "1/4 tsp oregano", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C and grease a muffin tray.", "Mix paneer, corn, capsicum, breadcrumbs and yogurt.", "Add oregano and salt.", "Spoon the mixture into the muffin cups.", "Bake for 15–18 minutes until set."]
},
{
  id: 815,
  name: "Crispy Cinnamon Pear Oat Bites",
  category: "Snack",
  time: "20 min",
  emoji: "🍐",
  description: "Small baked oat bites flavoured with pear, cinnamon and a touch of honey.",
  ingredients: ["1/2 cup rolled oats", "1/2 ripe pear, finely grated", "1 tbsp almond butter", "1 tsp honey", "1/4 tsp cinnamon powder"],
  instructions: ["Preheat the oven to 180°C.", "Mix oats, grated pear, almond butter, honey and cinnamon.", "Shape the mixture into small bites.", "Place on a lined baking tray.", "Bake for 12–15 minutes until lightly golden and firm."]
},
{
  id: 816,
  name: "Mango Lime Coconut Chia Cups",
  category: "Snack",
  time: "10 min + chilling",
  emoji: "🥭",
  description: "A refreshing layered snack with mango, coconut milk and chia seeds.",
  ingredients: ["1/2 cup mango puree", "1/2 cup coconut milk", "2 tbsp chia seeds", "1 tsp lime juice", "1 tbsp grated coconut"],
  instructions: ["Mix coconut milk and chia seeds in a bowl.", "Refrigerate until the mixture thickens.", "Stir lime juice into the mango puree.", "Spoon the chia mixture into serving cups.", "Add mango puree on top and finish with grated coconut."]
},
{
  id: 817,
  name: "Carrot Paneer Breakfast Uttapam",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft mini uttapams topped with grated carrot, paneer and fresh coriander.",
  ingredients: ["1 cup idli or dosa batter", "1/4 cup grated carrot", "1/4 cup crumbled paneer", "2 tbsp chopped onion", "1 tbsp chopped coriander", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix carrot, paneer, onion and coriander in a bowl.", "Heat a lightly greased pan.", "Pour a small ladle of batter onto the pan.", "Sprinkle the vegetable and paneer mixture on top.", "Cook both sides until golden and fully cooked."]
},
{
  id: 818,
  name: "Blueberry Coconut Breakfast Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🫐",
  description: "Creamy oats cooked with milk and topped with blueberries and coconut.",
  ingredients: ["1/2 cup rolled oats", "1 cup milk", "1/4 cup blueberries", "1 tbsp grated coconut", "1 tsp honey", "A pinch of cinnamon"],
  instructions: ["Combine oats and milk in a saucepan.", "Cook over low heat, stirring until creamy.", "Add cinnamon and honey.", "Transfer to a bowl.", "Top with blueberries and grated coconut."]
},
{
  id: 819,
  name: "Savory Mushroom Besan Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍄",
  description: "Protein-rich chickpea flour pancakes filled with lightly cooked mushrooms.",
  ingredients: ["1/2 cup besan", "1/2 cup chopped mushrooms", "2 tbsp chopped onion", "1/4 tsp cumin powder", "2 tbsp chopped coriander", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix besan, cumin, coriander, salt and enough water to make a smooth batter.", "Sauté mushrooms and onion in a little oil until softened.", "Fold the mushroom mixture into the batter.", "Pour small portions onto a heated greased pan.", "Cook both sides until golden and set."]
},
{
  id: 820,
  name: "Avocado Cucumber Chickpea Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A fresh wrap filled with mashed chickpeas, avocado and crunchy cucumber.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cooked chickpeas", "1/2 ripe avocado", "1/4 cup chopped cucumber", "1 tbsp lemon juice", "1 tbsp chopped coriander", "Salt and pepper to taste"],
  instructions: ["Mash chickpeas and avocado together in a bowl.", "Mix in lemon juice, coriander, salt and pepper.", "Spread the mixture over the tortilla.", "Add chopped cucumber.", "Roll tightly and serve."]
},
{
  id: 821,
  name: "Roasted Vegetable Lentil Couscous",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "Fluffy couscous served with roasted vegetables and hearty lentils.",
  ingredients: ["1 cup cooked couscous", "1/2 cup cooked lentils", "1/4 cup diced zucchini", "1/4 cup diced bell pepper", "1/4 cup diced carrot", "1 tsp olive oil", "1 tbsp lemon juice", "Salt and pepper to taste"],
  instructions: ["Toss zucchini, bell pepper and carrot with olive oil, salt and pepper.", "Roast at 200°C until tender.", "Place cooked couscous in a bowl.", "Add lentils and roasted vegetables.", "Drizzle with lemon juice and toss gently."]
},
{
  id: 822,
  name: "Creamy Tomato Paneer Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "Warm pita bread filled with paneer cubes in a creamy tomato and herb dressing.",
  ingredients: ["2 small whole wheat pita breads", "1/2 cup paneer cubes", "1 small tomato, chopped", "2 tbsp plain yogurt", "1 tbsp chopped coriander", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Mix yogurt, paprika, coriander and salt.", "Add paneer and chopped tomato, then toss gently.", "Warm the pita breads briefly.", "Cut each pita to form a pocket.", "Fill with the paneer mixture and serve."]
},
{
  id: 823,
  name: "Vegetable Spinach Chickpea Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "A one-pot rice dish with chickpeas, spinach and colourful vegetables.",
  ingredients: ["1/2 cup rice", "1/2 cup cooked chickpeas", "1 cup chopped spinach", "1/4 cup diced carrots", "1/4 cup green peas", "1/4 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pot and add cumin seeds.", "Add carrots and peas, then sauté briefly.", "Stir in rice, chickpeas and salt.", "Add water and cook until the rice is nearly tender.", "Add spinach and cook until wilted and the rice is fully cooked."]
},
{
  id: 824,
  name: "Cauliflower Peas Paneer Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "Cauliflower, peas and paneer cooked in a gently spiced tomato gravy.",
  ingredients: ["1 cup cauliflower florets", "1/2 cup paneer cubes", "1/4 cup green peas", "1 tomato, pureed", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil and sauté onion until soft.", "Add ginger paste, tomato puree and turmeric.", "Cook until the tomato mixture thickens.", "Add cauliflower, peas and a little water.", "Cover and cook until the vegetables are tender.", "Add paneer and simmer gently before serving."]
},
{
  id: 825,
  name: "Creamy Lemon Broccoli Pasta",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Whole wheat pasta tossed with broccoli in a light lemon yogurt sauce.",
  ingredients: ["1 cup cooked whole wheat pasta", "1 cup broccoli florets", "3 tbsp plain yogurt", "1 tbsp lemon juice", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Steam or boil broccoli until just tender.", "Heat olive oil and sauté garlic briefly.", "Lower the heat and stir in yogurt and lemon juice.", "Season with salt and pepper.", "Add pasta and broccoli, then toss gently until coated."]
},
{
  id: 826,
  name: "Baked Sweet Corn Paneer Balls",
  category: "Snack",
  time: "25 min",
  emoji: "🌽",
  description: "Golden baked snack balls made with sweet corn, paneer and mild spices.",
  ingredients: ["1/2 cup sweet corn", "1/2 cup crumbled paneer", "2 tbsp breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Mash the sweet corn lightly.", "Mix with paneer, breadcrumbs, coriander, cumin and salt.", "Shape into small balls.", "Place on a lined baking tray and brush lightly with oil.", "Bake at 190°C until golden, turning once."]
},
{
  id: 827,
  name: "Crispy Roasted Cinnamon Chickpeas",
  category: "Snack",
  time: "25 min",
  emoji: "🫘",
  description: "Crunchy roasted chickpeas with a gentle cinnamon and honey coating.",
  ingredients: ["1 cup cooked chickpeas, thoroughly dried", "1 tsp olive oil", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Preheat the oven to 190°C.", "Toss dried chickpeas with olive oil.", "Spread them in a single layer on a baking tray.", "Roast until crisp, stirring occasionally.", "Toss with cinnamon and honey while warm.", "Allow to cool before serving."]
},
{
  id: 828,
  name: "Strawberry Banana Cottage Cheese Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🍓",
  description: "A simple creamy snack layered with cottage cheese and fresh fruit.",
  ingredients: ["1/2 cup cottage cheese", "1/4 cup chopped strawberries", "1/2 banana, sliced", "1 tbsp chopped walnuts", "1 tsp honey"],
  instructions: ["Spoon cottage cheese into a serving cup.", "Add strawberries and banana slices.", "Sprinkle with chopped walnuts.", "Drizzle with honey and serve."]
},
{
  id: 829,
  name: "Spinach Corn Breakfast Semolina",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥣",
  description: "A savoury semolina breakfast with sweet corn, spinach and mild spices.",
  ingredients: ["1/2 cup semolina", "1/4 cup sweet corn", "1/2 cup chopped spinach", "1 small onion, chopped", "1/4 tsp mustard seeds", "1 tsp oil", "1 1/4 cups water", "Salt to taste"],
  instructions: ["Dry roast semolina in a pan and set aside.", "Heat oil and add mustard seeds and onion.", "Add corn and spinach, then cook until softened.", "Pour in water and add salt.", "Gradually stir in semolina and cook until thick."]
},
{
  id: 830,
  name: "Peach Almond Yogurt Overnight Oats",
  category: "Breakfast",
  time: "5 min + chilling",
  emoji: "🍑",
  description: "Creamy overnight oats topped with juicy peaches and crunchy almonds.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1/4 cup plain yogurt", "1/2 peach, diced", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Combine oats, milk, yogurt and honey in a bowl.", "Cover and refrigerate overnight.", "Stir the mixture in the morning.", "Top with diced peach and chopped almonds."]
},
{
  id: 831,
  name: "Herbed Potato Paneer Breakfast Hash",
  category: "Breakfast",
  time: "25 min",
  emoji: "🥔",
  description: "A warm skillet of tender potatoes, paneer and herbs.",
  ingredients: ["1 medium potato, diced", "1/2 cup paneer cubes", "1/4 cup chopped capsicum", "1 tbsp chopped coriander", "1/4 tsp paprika", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Boil or steam potato cubes until just tender.", "Heat olive oil in a skillet.", "Add potatoes and capsicum, then cook until lightly golden.", "Stir in paneer, paprika, salt and pepper.", "Cook briefly and finish with coriander."]
},
{
  id: 832,
  name: "Lemon Hummus Vegetable Sandwich",
  category: "Lunch",
  time: "10 min",
  emoji: "🥪",
  description: "A fresh sandwich with lemony hummus, cucumber, carrot and lettuce.",
  ingredients: ["4 slices whole wheat bread", "1/3 cup hummus", "1 tbsp lemon juice", "1/4 cup grated carrot", "1/4 cup sliced cucumber", "2 lettuce leaves", "Black pepper to taste"],
  instructions: ["Mix hummus with lemon juice and black pepper.", "Spread the mixture over two bread slices.", "Add carrot, cucumber and lettuce.", "Cover with the remaining bread slices.", "Cut and serve."]
},
{
  id: 833,
  name: "Warm Lentil Sweet Corn Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🌽",
  description: "A colourful warm salad with lentils, sweet corn and a coriander lime dressing.",
  ingredients: ["1/2 cup cooked lentils", "1/2 cup sweet corn", "1/4 cup chopped tomato", "1/4 cup chopped cucumber", "1 tbsp lime juice", "1 tbsp chopped coriander", "Salt and pepper to taste"],
  instructions: ["Warm the cooked lentils and sweet corn in a pan.", "Transfer to a serving bowl.", "Add tomato and cucumber.", "Mix lime juice, coriander, salt and pepper.", "Pour the dressing over the salad and toss."]
},
{
  id: 834,
  name: "Creamy Beetroot Chickpea Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "A colourful pita filling made with chickpeas, beetroot and creamy yogurt.",
  ingredients: ["2 small whole wheat pita breads", "1/2 cup cooked chickpeas", "1/2 cup grated cooked beetroot", "2 tbsp plain yogurt", "1 tsp lemon juice", "1 tbsp chopped mint", "Salt to taste"],
  instructions: ["Mash the chickpeas lightly in a bowl.", "Mix in beetroot, yogurt, lemon juice and mint.", "Season with salt.", "Warm the pita breads and cut into pockets.", "Fill each pocket with the mixture."]
},
{
  id: 835,
  name: "Vegetable Tofu Peanut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🥜",
  description: "Tofu and vegetables simmered in a creamy peanut and coconut sauce.",
  ingredients: ["1/2 cup tofu cubes", "1/2 cup mixed vegetables", "1 tbsp peanut butter", "1/3 cup coconut milk", "1/2 tsp ginger paste", "1 tsp soy sauce", "1 tsp oil"],
  instructions: ["Heat oil and sauté ginger paste briefly.", "Add mixed vegetables and cook until slightly tender.", "Stir peanut butter, coconut milk and soy sauce together.", "Pour the sauce into the pan.", "Add tofu and simmer gently until everything is heated through."]
},
{
  id: 836,
  name: "Tomato Spinach Paneer Millet Bowl",
  category: "Dinner",
  time: "30 min",
  emoji: "🍅",
  description: "A wholesome millet bowl topped with paneer, spinach and a simple tomato sauce.",
  ingredients: ["1/2 cup cooked millet", "1/2 cup paneer cubes", "1 cup chopped spinach", "1 tomato, chopped", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil and sauté garlic briefly.", "Add tomato and cook until softened.", "Stir in spinach and cook until wilted.", "Add paneer, salt and pepper, then warm through.", "Serve the mixture over cooked millet."]
},
{
  id: 837,
  name: "Creamy Carrot Coconut Lentil Stew",
  category: "Dinner",
  time: "30 min",
  emoji: "🥕",
  description: "A comforting lentil stew with sweet carrots and a smooth coconut finish.",
  ingredients: ["1/2 cup red lentils", "1 cup diced carrots", "1/3 cup coconut milk", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil and sauté onion until soft.", "Add ginger paste, carrots and turmeric.", "Stir in rinsed lentils and water.", "Simmer until the lentils and carrots are tender.", "Add coconut milk and salt, then simmer gently."]
},
{
  id: 838,
  name: "Baked Broccoli Potato Cheese Croquettes",
  category: "Snack",
  time: "30 min",
  emoji: "🥦",
  description: "Crisp oven-baked croquettes with mashed potato, broccoli and cheese.",
  ingredients: ["1 cup mashed potato", "1/2 cup finely chopped cooked broccoli", "1/4 cup grated cheese", "2 tbsp breadcrumbs", "1/4 tsp garlic powder", "1 tsp oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mix mashed potato, broccoli, cheese and garlic powder.", "Season with salt and pepper.", "Shape into small croquettes and coat lightly with breadcrumbs.", "Brush with oil and bake until golden, turning once."]
},
{
  id: 839,
  name: "Crispy Baked Apple Cinnamon Oat Squares",
  category: "Snack",
  time: "25 min",
  emoji: "🍎",
  description: "Soft-centred oat squares with apple and cinnamon, baked until lightly golden.",
  ingredients: ["1 cup rolled oats", "1/2 apple, grated", "1/4 cup milk", "1 tbsp almond butter", "1 tsp honey", "1/2 tsp cinnamon powder"],
  instructions: ["Preheat the oven to 180°C.", "Mix oats, grated apple, milk, almond butter, honey and cinnamon.", "Press the mixture into a small lined baking dish.", "Bake for 18–20 minutes until set.", "Cool before cutting into squares."]
},
{
  id: 840,
  name: "Mint Cucumber Paneer Snack Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🥒",
  description: "Refreshing cucumber cups filled with minty paneer and yogurt.",
  ingredients: ["1 large cucumber", "1/2 cup crumbled paneer", "2 tbsp plain yogurt", "1 tbsp chopped mint", "1 tsp lemon juice", "Salt and pepper to taste"],
  instructions: ["Cut the cucumber into thick rounds.", "Scoop out a small hollow from the centre of each round.", "Mix paneer, yogurt, mint and lemon juice.", "Season with salt and pepper.", "Spoon the filling into the cucumber cups and serve chilled."]
},
{
  id: 841,
  name: "Methi Corn Paneer Breakfast Paratha",
  category: "Breakfast",
  time: "25 min",
  emoji: "🫓",
  description: "Whole wheat parathas filled with fenugreek leaves, sweet corn and paneer.",
  ingredients: ["1 cup whole wheat flour", "1/4 cup crumbled paneer", "1/4 cup sweet corn", "1/4 cup chopped methi leaves", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix flour with water and a little salt to make a soft dough.", "Combine paneer, corn, methi and cumin powder.", "Divide the dough into portions and roll into small circles.", "Add the filling, seal and roll gently.", "Cook on a hot pan with a little oil until both sides are golden."]
},
{
  id: 842,
  name: "Chocolate Peanut Butter Breakfast Quinoa",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍫",
  description: "Warm quinoa cooked with milk, cocoa and peanut butter for a creamy breakfast.",
  ingredients: ["1/2 cup rinsed quinoa", "1 cup milk", "1 tsp unsweetened cocoa powder", "1 tbsp peanut butter", "1 tsp honey", "1/2 banana, sliced"],
  instructions: ["Combine quinoa and milk in a saucepan.", "Bring to a gentle simmer and cook until quinoa is tender.", "Stir in cocoa powder and peanut butter.", "Add honey and mix until creamy.", "Serve topped with banana slices."]
},
{
  id: 843,
  name: "Vegetable Moong Dal Breakfast Cheela",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Thin savoury pancakes made with ground moong dal and finely chopped vegetables.",
  ingredients: ["1/2 cup soaked moong dal", "1/4 cup grated carrot", "2 tbsp chopped capsicum", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Drain soaked moong dal and blend with a little water.", "Mix in carrot, capsicum, coriander, cumin and salt.", "Add water if needed to make a pourable batter.", "Spread a ladleful on a lightly greased pan.", "Cook both sides until golden and fully cooked."]
},
{
  id: 844,
  name: "Roasted Sweet Potato Black Bean Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A hearty whole wheat wrap filled with roasted sweet potato and black beans.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cubed sweet potato", "1/2 cup cooked black beans", "1/4 cup chopped lettuce", "1 tbsp lemon juice", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Toss sweet potato with olive oil, paprika and salt.", "Roast at 200°C until tender.", "Warm the tortilla and add black beans.", "Top with roasted sweet potato and lettuce.", "Drizzle with lemon juice, roll and serve."]
},
{
  id: 845,
  name: "Creamy Cucumber Dill Chickpea Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🥒",
  description: "Chickpeas and crunchy cucumber tossed in a light yogurt and dill dressing.",
  ingredients: ["1 cup cooked chickpeas", "1/2 cup chopped cucumber", "2 tbsp plain yogurt", "1 tsp lemon juice", "1 tbsp chopped dill or coriander", "1 tbsp chopped onion", "Salt and pepper to taste"],
  instructions: ["Place chickpeas, cucumber and onion in a bowl.", "Mix yogurt, lemon juice, herbs, salt and pepper.", "Pour the dressing over the chickpea mixture.", "Toss gently until coated.", "Chill briefly or serve immediately."]
},
{
  id: 846,
  name: "Lemon Garlic Vegetable Soba Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🍜",
  description: "Soba noodles tossed with crisp vegetables and a tangy garlic lemon dressing.",
  ingredients: ["1 cup cooked soba noodles", "1/4 cup sliced carrots", "1/4 cup shredded cabbage", "1/4 cup capsicum strips", "1 small garlic clove, minced", "1 tbsp lemon juice", "1 tsp soy sauce", "1 tsp sesame oil"],
  instructions: ["Cook soba noodles according to package instructions and drain.", "Sauté carrots, cabbage and capsicum briefly.", "Mix garlic, lemon juice, soy sauce and sesame oil.", "Add noodles and vegetables to a bowl.", "Pour over the dressing and toss well."]
},
{
  id: 847,
  name: "Paneer Pumpkin Spinach Rice Bake",
  category: "Dinner",
  time: "35 min",
  emoji: "🎃",
  description: "A comforting baked rice dish with pumpkin, spinach and paneer.",
  ingredients: ["1 cup cooked rice", "1/2 cup cooked pumpkin cubes", "1/2 cup paneer cubes", "1 cup chopped spinach", "2 tbsp milk", "1/4 tsp black pepper", "1 tbsp grated cheese", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C.", "Mix cooked rice, pumpkin, paneer and spinach in a bowl.", "Add milk, pepper and salt.", "Transfer to a lightly greased baking dish.", "Sprinkle cheese over the top.", "Bake for 15–20 minutes until heated through."]
},
{
  id: 848,
  name: "Chickpea Cauliflower Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "Chickpeas and cauliflower simmered in a mild coconut tomato sauce.",
  ingredients: ["1 cup cauliflower florets", "1/2 cup cooked chickpeas", "1/3 cup coconut milk", "1 tomato, chopped", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil and sauté onion until soft.", "Add ginger paste, tomato and turmeric.", "Cook until the tomato softens.", "Add cauliflower, chickpeas and a little water.", "Cover and cook until cauliflower is tender.", "Stir in coconut milk and simmer gently."]
},
{
  id: 849,
  name: "Mushroom Lentil Stuffed Zucchini Boats",
  category: "Dinner",
  time: "35 min",
  emoji: "🥒",
  description: "Baked zucchini halves filled with a savoury mushroom and lentil mixture.",
  ingredients: ["2 medium zucchini", "1/2 cup cooked lentils", "1/2 cup chopped mushrooms", "2 tbsp chopped tomato", "1 tbsp breadcrumbs", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Halve the zucchini lengthwise and scoop out the centres.", "Chop the scooped zucchini flesh.", "Cook mushrooms, tomato and zucchini flesh in olive oil.", "Mix in lentils, breadcrumbs, salt and pepper.", "Fill the zucchini halves and bake until tender."]
},
{
  id: 850,
  name: "Baked Spinach Sweet Potato Tikki",
  category: "Snack",
  time: "25 min",
  emoji: "🍠",
  description: "Soft sweet potato patties mixed with spinach and gentle spices.",
  ingredients: ["1 cup mashed cooked sweet potato", "1/2 cup finely chopped spinach", "2 tbsp breadcrumbs", "1/4 tsp cumin powder", "1 tbsp chopped coriander", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mix sweet potato, spinach, breadcrumbs, cumin and coriander.", "Season with salt and shape into small patties.", "Place on a lined baking tray and brush lightly with oil.", "Bake until firm and lightly golden, turning once."]
},
{
  id: 851,
  name: "Crispy Baked Sesame Tofu Cubes",
  category: "Snack",
  time: "25 min",
  emoji: "🧊",
  description: "Oven-baked tofu cubes coated with sesame seeds and a light savoury seasoning.",
  ingredients: ["1 cup firm tofu cubes", "1 tsp soy sauce", "1 tsp sesame seeds", "1 tsp cornflour", "1/2 tsp olive oil", "1/4 tsp garlic powder"],
  instructions: ["Preheat the oven to 200°C.", "Pat tofu cubes dry with a clean towel.", "Toss tofu with soy sauce, garlic powder and olive oil.", "Sprinkle with cornflour and sesame seeds.", "Spread on a lined baking tray.", "Bake until golden, turning halfway through."]
},
{
  id: 852,
  name: "Mango Pistachio Yogurt Parfait",
  category: "Snack",
  time: "5 min",
  emoji: "🥭",
  description: "Layers of creamy yogurt, fresh mango and crunchy pistachios.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup diced mango", "1 tbsp chopped pistachios", "1 tbsp rolled oats", "1 tsp honey"],
  instructions: ["Spoon a layer of yogurt into a serving glass.", "Add a layer of diced mango.", "Repeat the layers with the remaining yogurt and mango.", "Top with pistachios, oats and honey.", "Serve chilled."]
},
{
  id: 853,
  name: "Vegetable Paneer Breakfast Pesarattu",
  category: "Breakfast",
  time: "25 min",
  emoji: "🥞",
  description: "Crispy green moong pancakes filled with paneer and finely chopped vegetables.",
  ingredients: ["1/2 cup soaked whole green moong", "1/4 cup crumbled paneer", "2 tbsp chopped onion", "2 tbsp grated carrot", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "Salt to taste", "1 tsp oil"],
  instructions: ["Drain the soaked moong and blend with water into a smooth batter.", "Mix in cumin powder and salt.", "Spread a ladleful of batter on a heated pan.", "Add paneer, onion, carrot and coriander over one half.", "Fold and cook until both sides are lightly crisp."]
},
{
  id: 854,
  name: "Pineapple Coconut Breakfast Porridge",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍍",
  description: "Creamy oats cooked with coconut milk and topped with sweet pineapple.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1/2 cup coconut milk", "1/4 cup diced pineapple", "1 tbsp grated coconut", "1 tsp honey"],
  instructions: ["Combine oats, milk and coconut milk in a saucepan.", "Cook over low heat until the oats become creamy.", "Stir in honey.", "Transfer to a bowl and add pineapple.", "Finish with grated coconut."]
},
{
  id: 855,
  name: "Tomato Basil Cottage Cheese Toast",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍞",
  description: "Toasted whole wheat bread topped with cottage cheese, tomato and fresh basil.",
  ingredients: ["2 slices whole wheat bread", "1/2 cup cottage cheese", "1 small tomato, sliced", "1 tbsp chopped basil", "1/4 tsp black pepper", "1 tsp olive oil"],
  instructions: ["Toast the bread slices until crisp.", "Spread cottage cheese evenly over each slice.", "Arrange tomato slices on top.", "Sprinkle with basil and black pepper.", "Drizzle lightly with olive oil and serve."]
},
{
  id: 856,
  name: "Roasted Carrot and White Bean Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A whole wheat wrap filled with roasted carrots, white beans and fresh greens.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cooked white beans", "1/2 cup carrot sticks", "1/4 cup lettuce", "1 tbsp yogurt", "1 tsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Toss carrot sticks with olive oil, salt and pepper.", "Roast at 200°C until tender.", "Mash the white beans lightly with yogurt and lemon juice.", "Spread the bean mixture over the tortilla.", "Add roasted carrots and lettuce.", "Roll tightly and serve."]
},
{
  id: 857,
  name: "Creamy Avocado Pea Pasta Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥑",
  description: "A chilled pasta salad with green peas and a smooth avocado dressing.",
  ingredients: ["1 cup cooked whole wheat pasta", "1/4 cup cooked green peas", "1/2 ripe avocado", "1 tbsp lemon juice", "1 tbsp chopped coriander", "2 tbsp water", "Salt and pepper to taste"],
  instructions: ["Mash avocado with lemon juice and water until creamy.", "Season the dressing with salt and pepper.", "Place cooked pasta and peas in a bowl.", "Add the avocado dressing.", "Toss gently and finish with coriander."]
},
{
  id: 858,
  name: "Lemon Herb Paneer Vegetable Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "A fresh grain bowl with pan-seared paneer and lemon-seasoned vegetables.",
  ingredients: ["1/2 cup cooked quinoa", "1/2 cup paneer cubes", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "1 tbsp lemon juice", "1 tbsp chopped parsley or coriander", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a pan and lightly brown the paneer cubes.", "Place cooked quinoa in a serving bowl.", "Add cucumber and tomato.", "Arrange the paneer on top.", "Mix lemon juice, herbs, salt and pepper.", "Drizzle the dressing over the bowl."]
},
{
  id: 859,
  name: "Sweet Potato Lentil Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍠",
  description: "Tender sweet potato and lentils cooked in a mild coconut curry sauce.",
  ingredients: ["1/2 cup red lentils", "1 cup cubed sweet potato", "1/3 cup coconut milk", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil and sauté onion until soft.", "Add ginger paste and turmeric.", "Stir in rinsed lentils, sweet potato and water.", "Simmer until the lentils and sweet potato are tender.", "Add coconut milk and salt.", "Cook gently for a few more minutes."]
},
{
  id: 860,
  name: "Broccoli Mushroom Paneer Rice Bake",
  category: "Dinner",
  time: "35 min",
  emoji: "🥦",
  description: "A comforting oven-baked rice dish with broccoli, mushrooms and paneer.",
  ingredients: ["1 cup cooked rice", "1/2 cup broccoli florets", "1/2 cup sliced mushrooms", "1/2 cup paneer cubes", "2 tbsp milk", "1 tbsp grated cheese", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 180°C.", "Cook broccoli until just tender.", "Sauté mushrooms in olive oil until softened.", "Combine rice, broccoli, mushrooms and paneer.", "Add milk, salt and pepper, then transfer to a baking dish.", "Sprinkle cheese on top and bake until heated through."]
},
{
  id: 861,
  name: "Tomato Chickpea Stuffed Sweet Peppers",
  category: "Dinner",
  time: "35 min",
  emoji: "🫑",
  description: "Bell peppers filled with chickpeas, tomato and herbs, then baked until tender.",
  ingredients: ["2 bell peppers, halved", "1/2 cup cooked chickpeas", "1/4 cup chopped tomato", "1/2 cup cooked rice", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash the chickpeas lightly.", "Mix chickpeas with tomato, rice, coriander, cumin and salt.", "Fill the bell pepper halves with the mixture.", "Place in a baking dish and drizzle with olive oil.", "Bake until the peppers are tender."]
},
{
  id: 862,
  name: "Baked Spinach Corn Oat Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🌽",
  description: "Golden baked patties made with spinach, sweet corn and rolled oats.",
  ingredients: ["1/2 cup chopped spinach", "1/2 cup sweet corn", "1/2 cup rolled oats", "2 tbsp yogurt", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Lightly cook spinach and corn, then allow to cool.", "Mix with oats, yogurt, cumin and salt.", "Rest the mixture for five minutes so the oats soften.", "Shape into small patties.", "Brush with oil and bake at 190°C until firm and golden, turning once."]
},
{
  id: 863,
  name: "Crispy Baked Parmesan Cauliflower",
  category: "Snack",
  time: "25 min",
  emoji: "🥦",
  description: "Cauliflower florets coated with breadcrumbs and cheese, then baked until crisp.",
  ingredients: ["1 cup cauliflower florets", "2 tbsp breadcrumbs", "2 tbsp grated parmesan or vegetarian hard cheese", "2 tbsp yogurt", "1/4 tsp garlic powder", "1 tsp olive oil"],
  instructions: ["Preheat the oven to 200°C.", "Mix yogurt and garlic powder in a bowl.", "Coat cauliflower florets with the yogurt mixture.", "Combine breadcrumbs and grated cheese.", "Roll the florets in the breadcrumb mixture.", "Arrange on a lined tray, drizzle with oil and bake until golden and tender."]
},
{
  id: 864,
  name: "Cocoa Strawberry Chia Yogurt Cups",
  category: "Snack",
  time: "10 min + chilling",
  emoji: "🍓",
  description: "Layered yogurt cups with cocoa chia pudding and fresh strawberries.",
  ingredients: ["1/2 cup plain yogurt", "1/2 cup milk", "1 tbsp chia seeds", "1 tsp unsweetened cocoa powder", "1/4 cup chopped strawberries", "1 tsp honey"],
  instructions: ["Mix milk, chia seeds, cocoa powder and honey.", "Refrigerate until the mixture thickens.", "Spoon yogurt into serving cups.", "Add the cocoa chia mixture over the yogurt.", "Top with chopped strawberries and serve chilled."]
},
{
  id: 865,
  name: "Carrot Peas Paneer Breakfast Upma",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥕",
  description: "A savoury semolina upma with carrots, peas and crumbled paneer.",
  ingredients: ["1/2 cup semolina", "1/4 cup crumbled paneer", "1/4 cup green peas", "1/4 cup grated carrot", "1/4 tsp mustard seeds", "1 tsp oil", "1 1/4 cups water", "Salt to taste"],
  instructions: ["Dry roast semolina in a pan and set aside.", "Heat oil and add mustard seeds.", "Add carrot and peas, then sauté until slightly tender.", "Pour in water and add salt.", "Gradually stir in semolina and cook until thick.", "Mix in paneer and serve warm."]
},
{
  id: 866,
  name: "Banana Walnut Millet Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft millet flour pancakes naturally sweetened with banana and topped with walnuts.",
  ingredients: ["1/2 cup millet flour", "1 ripe banana, mashed", "1/4 cup milk", "1 tbsp chopped walnuts", "1/4 tsp cinnamon powder", "1/2 tsp baking powder", "1 tsp oil"],
  instructions: ["Mix millet flour, mashed banana, milk, cinnamon and baking powder.", "Stir until a smooth, thick batter forms.", "Fold in chopped walnuts.", "Heat a lightly greased pan.", "Pour small portions of batter and cook both sides until set."]
},
{
  id: 867,
  name: "Savory Beetroot Yogurt Breakfast Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍠",
  description: "A colourful savoury bowl of yogurt, beetroot, cucumber and toasted seeds.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup grated cooked beetroot", "1/4 cup chopped cucumber", "1 tbsp roasted pumpkin seeds", "1/4 tsp roasted cumin powder", "Salt to taste"],
  instructions: ["Whisk yogurt until smooth.", "Stir in roasted cumin powder and salt.", "Add grated beetroot and cucumber.", "Mix gently until combined.", "Top with pumpkin seeds and serve chilled."]
},
{
  id: 868,
  name: "Roasted Vegetable White Bean Sandwich",
  category: "Lunch",
  time: "20 min",
  emoji: "🥪",
  description: "A hearty sandwich filled with roasted vegetables and mashed white beans.",
  ingredients: ["4 slices whole wheat bread", "1/2 cup cooked white beans", "1/4 cup sliced zucchini", "1/4 cup sliced bell pepper", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Toss zucchini and bell pepper with olive oil, salt and pepper.", "Roast or pan-cook until tender.", "Mash white beans with lemon juice.", "Spread the bean mixture over two bread slices.", "Add roasted vegetables and cover with the remaining slices."]
},
{
  id: 869,
  name: "Cucumber Tomato Paneer Quinoa Salad",
  category: "Lunch",
  time: "15 min",
  emoji: "🥗",
  description: "A refreshing quinoa salad with paneer, cucumber, tomato and lemon dressing.",
  ingredients: ["1 cup cooked quinoa", "1/2 cup paneer cubes", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "1 tbsp lemon juice", "1 tbsp chopped coriander", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Place cooked quinoa in a large bowl.", "Add paneer, cucumber and tomato.", "Mix lemon juice, olive oil, coriander, salt and pepper.", "Pour the dressing over the salad.", "Toss gently and serve."]
},
{
  id: 870,
  name: "Creamy Pumpkin Lentil Pita Pockets",
  category: "Lunch",
  time: "20 min",
  emoji: "🎃",
  description: "Warm pita pockets filled with pumpkin, lentils and a mild yogurt dressing.",
  ingredients: ["2 small whole wheat pita breads", "1/2 cup cooked lentils", "1/2 cup cooked pumpkin", "2 tbsp plain yogurt", "1 tbsp chopped mint", "1 tsp lemon juice", "Salt and pepper to taste"],
  instructions: ["Mash the cooked pumpkin lightly.", "Mix pumpkin with lentils, mint, salt and pepper.", "Stir lemon juice into the yogurt.", "Warm the pita breads and cut into pockets.", "Fill with the lentil mixture and add yogurt dressing."]
},
{
  id: 871,
  name: "Vegetable Tofu Sesame Rice",
  category: "Dinner",
  time: "25 min",
  emoji: "🍚",
  description: "A simple rice dish with tofu, mixed vegetables and toasted sesame seeds.",
  ingredients: ["1 cup cooked rice", "1/2 cup tofu cubes", "1/4 cup sliced carrots", "1/4 cup shredded cabbage", "1/4 cup capsicum", "1 tsp soy sauce", "1 tsp sesame seeds", "1 tsp oil"],
  instructions: ["Heat oil in a pan and cook tofu until lightly golden.", "Add carrots, cabbage and capsicum.", "Stir-fry until the vegetables are tender-crisp.", "Add cooked rice and soy sauce.", "Toss everything together and finish with sesame seeds."]
},
{
  id: 872,
  name: "Paneer Spinach Sweet Corn Curry",
  category: "Dinner",
  time: "25 min",
  emoji: "🥬",
  description: "Paneer and sweet corn simmered in a smooth spinach-based gravy.",
  ingredients: ["1/2 cup paneer cubes", "1/2 cup sweet corn", "1 cup spinach", "1 small onion, chopped", "1/2 tsp ginger paste", "2 tbsp milk", "1 tsp oil", "Salt to taste"],
  instructions: ["Blanch spinach briefly and blend into a smooth puree.", "Heat oil and sauté onion and ginger paste.", "Add spinach puree and a little water.", "Stir in sweet corn and simmer until tender.", "Add paneer, milk and salt.", "Cook gently for a few minutes."]
},
{
  id: 873,
  name: "Lemon Chickpea Vegetable Orzo",
  category: "Dinner",
  time: "25 min",
  emoji: "🍋",
  description: "A comforting one-pan orzo dish with chickpeas, vegetables and lemon.",
  ingredients: ["1/2 cup orzo pasta", "1/2 cup cooked chickpeas", "1/4 cup diced carrots", "1/4 cup chopped spinach", "1 tbsp lemon juice", "1 tsp olive oil", "2 cups vegetable broth or water", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a saucepan.", "Add carrots and cook briefly.", "Stir in orzo and vegetable broth or water.", "Simmer, stirring occasionally, until orzo is nearly tender.", "Add chickpeas and spinach.", "Cook until the spinach wilts and orzo is tender, then finish with lemon juice."]
},
{
  id: 874,
  name: "Baked Carrot Potato Paneer Nuggets",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Soft-centred baked nuggets made with carrot, potato and paneer.",
  ingredients: ["1/2 cup mashed potato", "1/2 cup grated carrot", "1/4 cup crumbled paneer", "2 tbsp breadcrumbs", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Combine mashed potato, carrot and paneer.", "Add breadcrumbs, cumin and salt.", "Shape the mixture into small nuggets.", "Brush lightly with oil and arrange on a lined tray.", "Bake until firm and golden, turning once."]
},
{
  id: 875,
  name: "Crispy Roasted Spiced Pumpkin Seeds",
  category: "Snack",
  time: "15 min",
  emoji: "🎃",
  description: "Crunchy pumpkin seeds seasoned with paprika and a little cumin.",
  ingredients: ["1/2 cup clean, dried pumpkin seeds", "1 tsp olive oil", "1/4 tsp paprika", "1/4 tsp cumin powder", "A pinch of salt"],
  instructions: ["Preheat the oven to 170°C.", "Toss pumpkin seeds with olive oil.", "Add paprika, cumin and salt.", "Spread seeds in a single layer on a baking tray.", "Roast for 10–12 minutes, stirring once.", "Cool completely before serving."]
},
{
  id: 876,
  name: "Apple Blueberry Yogurt Chia Parfait",
  category: "Snack",
  time: "10 min",
  emoji: "🫐",
  description: "A layered yogurt parfait with apple, blueberries, chia seeds and crunchy oats.",
  ingredients: ["3/4 cup plain yogurt", "1/4 cup blueberries", "1/2 apple, diced", "1 tsp chia seeds", "2 tbsp rolled oats", "1 tsp honey"],
  instructions: ["Spoon half the yogurt into a serving glass.", "Add diced apple and blueberries.", "Add the remaining yogurt.", "Sprinkle with chia seeds and rolled oats.", "Drizzle with honey and serve."]
},
{
  id: 877,
  name: "Spinach Paneer Breakfast Rava Chilla",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥬",
  description: "Savoury semolina pancakes filled with spinach, paneer and mild spices.",
  ingredients: ["1/2 cup semolina", "1/4 cup crumbled paneer", "1/2 cup chopped spinach", "1/4 cup yogurt", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix semolina, yogurt, cumin and salt.", "Add water gradually to make a thick batter.", "Fold in spinach and paneer.", "Rest the batter for five minutes.", "Cook small pancakes on a lightly greased pan until both sides are golden."]
},
{
  id: 878,
  name: "Pear Almond Breakfast Smoothie Bowl",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍐",
  description: "A creamy pear smoothie bowl topped with almonds and rolled oats.",
  ingredients: ["1 ripe pear, chopped", "1/2 banana", "1/2 cup plain yogurt", "2 tbsp milk", "1 tbsp chopped almonds", "1 tbsp rolled oats", "1 tsp honey"],
  instructions: ["Add pear, banana, yogurt, milk and honey to a blender.", "Blend until thick and smooth.", "Pour into a serving bowl.", "Top with almonds and rolled oats."]
},
{
  id: 879,
  name: "Vegetable Tofu Breakfast Scramble",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍳",
  description: "Crumbled tofu cooked with tomatoes, capsicum and gentle breakfast spices.",
  ingredients: ["1/2 cup firm tofu, crumbled", "1/4 cup chopped tomato", "1/4 cup chopped capsicum", "2 tbsp chopped onion", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion.", "Add tomato and capsicum, then cook until softened.", "Stir in turmeric and cumin powder.", "Add crumbled tofu and salt.", "Cook for five minutes, stirring gently."]
},
{
  id: 880,
  name: "Roasted Cauliflower Lentil Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A hearty wrap with roasted cauliflower, lentils and a fresh yogurt dressing.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cauliflower florets", "1/2 cup cooked lentils", "2 tbsp plain yogurt", "1 tsp lemon juice", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Toss cauliflower with olive oil, paprika and salt.", "Roast at 200°C until tender and lightly golden.", "Mix yogurt with lemon juice.", "Warm the tortilla and add lentils and cauliflower.", "Drizzle with yogurt dressing, roll and serve."]
},
{
  id: 881,
  name: "Creamy Tomato White Bean Pasta",
  category: "Lunch",
  time: "25 min",
  emoji: "🍝",
  description: "Whole wheat pasta and white beans tossed in a creamy tomato sauce.",
  ingredients: ["1 cup cooked whole wheat pasta", "1/2 cup cooked white beans", "1 tomato, pureed", "2 tbsp yogurt", "1 small garlic clove, minced", "1 tsp olive oil", "1/4 tsp oregano", "Salt and pepper to taste"],
  instructions: ["Heat olive oil and sauté garlic briefly.", "Add tomato puree and oregano, then simmer until thick.", "Stir in white beans.", "Lower the heat and mix in yogurt.", "Add cooked pasta and toss until coated."]
},
{
  id: 882,
  name: "Cucumber Paneer Barley Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A refreshing barley salad with paneer, cucumber and a mint lemon dressing.",
  ingredients: ["1 cup cooked barley", "1/2 cup paneer cubes", "1/2 cup chopped cucumber", "1 tbsp chopped mint", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Place cooked barley in a large bowl.", "Add paneer and cucumber.", "Mix mint, lemon juice, olive oil, salt and pepper.", "Pour the dressing over the barley mixture.", "Toss gently and serve."]
},
{
  id: 883,
  name: "Mushroom Peas Coconut Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "Fragrant rice cooked with mushrooms, green peas and creamy coconut milk.",
  ingredients: ["1/2 cup rice", "1/2 cup sliced mushrooms", "1/4 cup green peas", "1/3 cup coconut milk", "1 small onion, chopped", "1/4 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil and add cumin seeds.", "Add onion and sauté until soft.", "Stir in mushrooms and peas.", "Add rinsed rice, coconut milk and enough water.", "Season with salt and cook covered until the rice is tender."]
},
{
  id: 884,
  name: "Spinach Chickpea Stuffed Eggplant",
  category: "Dinner",
  time: "35 min",
  emoji: "🍆",
  description: "Baked eggplant halves filled with chickpeas, spinach and tomato.",
  ingredients: ["1 medium eggplant", "1/2 cup cooked chickpeas", "1/2 cup chopped spinach", "1 small tomato, chopped", "1 small garlic clove, minced", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Halve the eggplant lengthwise and scoop out some flesh.", "Chop the scooped flesh.", "Cook garlic, tomato, eggplant flesh and spinach in olive oil.", "Mix in chickpeas, salt and pepper.", "Fill the eggplant halves and bake until tender."]
},
{
  id: 885,
  name: "Creamy Broccoli Paneer Millet Bake",
  category: "Dinner",
  time: "35 min",
  emoji: "🥦",
  description: "A baked millet dish with broccoli and paneer in a light creamy sauce.",
  ingredients: ["1 cup cooked millet", "1/2 cup broccoli florets", "1/2 cup paneer cubes", "1/4 cup milk", "2 tbsp grated cheese", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C.", "Steam broccoli until just tender.", "Mix millet, broccoli and paneer in a bowl.", "Add milk, pepper and salt.", "Transfer to a baking dish and sprinkle with cheese.", "Bake for 15–20 minutes until heated through."]
},
{
  id: 886,
  name: "Baked Chickpea Spinach Cheese Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🧆",
  description: "Small baked bites made with mashed chickpeas, spinach and cheese.",
  ingredients: ["1/2 cup cooked chickpeas", "1/2 cup chopped spinach", "1/4 cup grated cheese", "2 tbsp breadcrumbs", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash chickpeas in a bowl.", "Mix in spinach, cheese, breadcrumbs, cumin and salt.", "Shape into small bites.", "Place on a lined tray and brush lightly with oil.", "Bake until firm and golden, turning once."]
},
{
  id: 887,
  name: "Crispy Cinnamon Banana Oat Clusters",
  category: "Snack",
  time: "20 min",
  emoji: "🍌",
  description: "Crunchy little oat clusters made with mashed banana and cinnamon.",
  ingredients: ["1 ripe banana, mashed", "3/4 cup rolled oats", "1 tbsp chopped walnuts", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Preheat the oven to 180°C.", "Mix mashed banana, oats, walnuts, cinnamon and honey.", "Drop small spoonfuls onto a lined baking tray.", "Flatten slightly to form clusters.", "Bake for 12–15 minutes until lightly golden.", "Cool completely before serving."]
},
{
  id: 888,
  name: "Pineapple Mint Yogurt Snack Bowl",
  category: "Snack",
  time: "5 min",
  emoji: "🍍",
  description: "A refreshing yogurt bowl with pineapple, fresh mint and toasted coconut.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup diced pineapple", "1 tbsp chopped mint", "1 tbsp grated coconut", "1 tsp honey"],
  instructions: ["Spoon yogurt into a serving bowl.", "Add diced pineapple and chopped mint.", "Sprinkle grated coconut over the top.", "Drizzle with honey and serve chilled."]
},
{
  id: 889,
  name: "Carrot Zucchini Breakfast Oat Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savoury oat pancakes with grated carrot, zucchini and herbs.",
  ingredients: ["1/2 cup rolled oats, ground", "1/4 cup grated carrot", "1/4 cup grated zucchini", "2 tbsp yogurt", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix ground oats, carrot, zucchini, yogurt, coriander, cumin and salt.", "Add water gradually to make a thick batter.", "Rest for five minutes.", "Heat a lightly greased pan.", "Pour small portions of batter and spread gently.", "Cook both sides until golden and cooked through."]
},
{
  id: 890,
  name: "Strawberry Coconut Breakfast Quinoa",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍓",
  description: "A gently sweet quinoa breakfast with strawberries and coconut.",
  ingredients: ["1/2 cup quinoa", "1 cup milk", "1/2 cup chopped strawberries", "1 tbsp grated coconut", "1/4 tsp cardamom powder", "1 tsp honey"],
  instructions: ["Rinse quinoa thoroughly.", "Add quinoa and milk to a saucepan.", "Simmer until quinoa is tender, stirring occasionally.", "Stir in cardamom and honey.", "Serve warm with strawberries and grated coconut."]
},
{
  id: 891,
  name: "Herbed Paneer Breakfast Stuffed Tomatoes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍅",
  description: "Juicy tomatoes filled with seasoned paneer and fresh herbs.",
  ingredients: ["2 large tomatoes", "1/2 cup crumbled paneer", "1 tbsp chopped coriander", "1 tbsp chopped capsicum", "1/4 tsp black pepper", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C.", "Cut the tops off the tomatoes and scoop out the centres.", "Mix paneer, coriander, capsicum, pepper and salt.", "Fill the tomatoes with the paneer mixture.", "Place in a baking dish and drizzle with olive oil.", "Bake until the tomatoes soften and the filling is heated through."]
},
{
  id: 892,
  name: "Roasted Pumpkin Chickpea Couscous",
  category: "Lunch",
  time: "25 min",
  emoji: "🎃",
  description: "Fluffy couscous combined with roasted pumpkin and chickpeas.",
  ingredients: ["1/2 cup couscous", "1/2 cup pumpkin cubes", "1/2 cup cooked chickpeas", "1 tbsp lemon juice", "1 tbsp chopped parsley", "1 tsp olive oil", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Toss pumpkin with olive oil, paprika and salt.", "Roast at 200°C until tender.", "Prepare couscous according to the packet instructions.", "Fluff couscous with a fork.", "Mix in chickpeas and roasted pumpkin.", "Finish with lemon juice and parsley."]
},
{
  id: 893,
  name: "Creamy Avocado Corn Sandwich",
  category: "Lunch",
  time: "10 min",
  emoji: "🥑",
  description: "A quick sandwich filled with mashed avocado, sweet corn and lime.",
  ingredients: ["2 slices whole wheat bread", "1/2 ripe avocado", "1/4 cup cooked sweet corn", "1 tsp lime juice", "1 tbsp chopped coriander", "A pinch of black pepper", "Salt to taste"],
  instructions: ["Mash avocado with lime juice.", "Stir in sweet corn and coriander.", "Season with black pepper and salt.", "Spread the mixture over one bread slice.", "Cover with the second slice, cut and serve."]
},
{
  id: 894,
  name: "Warm Broccoli Edamame Sesame Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥦",
  description: "A colourful warm bowl of broccoli, edamame and rice with sesame dressing.",
  ingredients: ["1/2 cup cooked rice", "1/2 cup broccoli florets", "1/2 cup shelled edamame", "1 tsp sesame seeds", "1 tbsp soy sauce", "1 tsp lemon juice", "1/2 tsp sesame oil"],
  instructions: ["Steam broccoli until tender but still slightly crisp.", "Cook edamame according to its packet instructions.", "Place cooked rice in a serving bowl.", "Add broccoli and edamame.", "Mix soy sauce, lemon juice and sesame oil.", "Drizzle the dressing over the bowl and sprinkle with sesame seeds."]
},
{
  id: 895,
  name: "Sweet Potato Paneer Coconut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍠",
  description: "Tender sweet potato and paneer simmered in a mild coconut curry.",
  ingredients: ["1 cup sweet potato cubes", "1/2 cup paneer cubes", "1/2 cup coconut milk", "1 small tomato, chopped", "1/2 tsp grated ginger", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté ginger briefly.", "Add tomato, turmeric and cumin powder.", "Cook until the tomato softens.", "Add sweet potato and a little water.", "Cover and simmer until the sweet potato is tender.", "Stir in coconut milk and paneer.", "Simmer gently for a few minutes and serve."]
},
{
  id: 896,
  name: "Lemon Garlic Lentil Vegetable Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍋",
  description: "A comforting one-pot rice dish with lentils, vegetables and lemon.",
  ingredients: ["1/2 cup rice", "1/4 cup red lentils", "1/4 cup chopped carrots", "1/4 cup green peas", "1 small garlic clove, minced", "1 tbsp lemon juice", "1/4 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Rinse rice and lentils together.", "Heat oil in a pot and add cumin seeds.", "Add garlic, carrots and peas, then sauté briefly.", "Add rice, lentils, salt and water.", "Cover and cook until everything is tender.", "Stir in lemon juice before serving."]
},
{
  id: 897,
  name: "Mushroom Spinach Whole Wheat Lasagna Rolls",
  category: "Dinner",
  time: "35 min",
  emoji: "🍝",
  description: "Whole wheat pasta sheets rolled around a spinach, mushroom and cheese filling.",
  ingredients: ["3 whole wheat lasagna sheets", "1/2 cup chopped mushrooms", "1/2 cup chopped spinach", "1/4 cup ricotta cheese", "1/2 cup tomato sauce", "1 tbsp grated cheese", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Cook lasagna sheets according to packet instructions.", "Heat olive oil and cook mushrooms until softened.", "Add spinach and cook until wilted.", "Mix the vegetables with ricotta and black pepper.", "Spread the filling over each sheet and roll carefully.", "Place rolls in a baking dish with tomato sauce.", "Sprinkle with grated cheese and bake at 180°C until heated through."]
},
{
  id: 898,
  name: "Baked Cauliflower Sweet Potato Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥔",
  description: "Soft-centred vegetable patties made with cauliflower and sweet potato.",
  ingredients: ["1/2 cup cooked mashed sweet potato", "1/2 cup finely chopped cooked cauliflower", "2 tbsp breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Combine sweet potato and cauliflower in a bowl.", "Add breadcrumbs, coriander, cumin and salt.", "Shape the mixture into small patties.", "Arrange on a lined baking tray and brush lightly with oil.", "Bake until firm and lightly golden, turning once."]
},
{
  id: 899,
  name: "Crispy Herbed Green Pea Fritters",
  category: "Snack",
  time: "20 min",
  emoji: "🫛",
  description: "Golden baked pea fritters with herbs and a gentle garlic flavour.",
  ingredients: ["3/4 cup cooked green peas", "3 tbsp chickpea flour", "1 tbsp chopped mint", "1 tbsp chopped coriander", "1 small garlic clove, minced", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Mash the cooked peas in a bowl.", "Mix in chickpea flour, mint, coriander, garlic, cumin and salt.", "Shape into small flat fritters.", "Heat a lightly oiled pan.", "Cook the fritters on both sides until golden and cooked through."]
},
{
  id: 900,
  name: "Blueberry Lemon Cottage Cheese Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🫐",
  description: "Creamy cottage cheese topped with blueberries, lemon zest and crunchy seeds.",
  ingredients: ["3/4 cup cottage cheese", "1/2 cup blueberries", "1 tsp lemon zest", "1 tbsp pumpkin seeds", "1 tsp honey"],
  instructions: ["Spoon cottage cheese into a serving cup.", "Add blueberries on top.", "Sprinkle with lemon zest and pumpkin seeds.", "Drizzle with honey and serve chilled."]
},
{
  id: 901,
  name: "Beetroot Paneer Breakfast Mini Dosas",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Colourful mini dosas made with beetroot and served with a paneer filling.",
  ingredients: ["1/2 cup dosa batter", "2 tbsp grated beetroot", "1/4 cup crumbled paneer", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix grated beetroot into the dosa batter.", "Combine paneer, coriander, cumin and salt in a bowl.", "Heat a lightly greased pan.", "Pour small portions of batter and spread into mini dosas.", "Cook both sides until done.", "Add the paneer filling and fold before serving."]
},
{
  id: 902,
  name: "Apple Carrot Cinnamon Breakfast Porridge",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍎",
  description: "Warm oats cooked with apple, carrot and a hint of cinnamon.",
  ingredients: ["1/2 cup rolled oats", "1 cup milk", "1/2 apple, grated", "1/4 cup grated carrot", "1/4 tsp cinnamon powder", "1 tbsp chopped walnuts", "1 tsp honey"],
  instructions: ["Add oats and milk to a saucepan.", "Stir in grated apple and carrot.", "Cook over low heat until creamy, stirring occasionally.", "Add cinnamon and honey.", "Serve topped with chopped walnuts."]
},
{
  id: 903,
  name: "Savory Sweet Potato Breakfast Muffins",
  category: "Breakfast",
  time: "25 min",
  emoji: "🧁",
  description: "Small baked muffins with mashed sweet potato, corn and cheese.",
  ingredients: ["1/2 cup mashed cooked sweet potato", "1/4 cup sweet corn", "1/4 cup grated cheese", "1/2 cup whole wheat flour", "1/4 cup yogurt", "1/2 tsp baking powder", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C.", "Mix sweet potato, corn, cheese and yogurt.", "Add flour, baking powder, pepper and salt.", "Stir until just combined.", "Divide the mixture between lightly greased muffin cups.", "Bake until firm and a toothpick inserted in the centre comes out clean."]
},
{
  id: 904,
  name: "Mediterranean Lentil Cucumber Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🥙",
  description: "Whole wheat pita pockets filled with lentils, cucumber and a lemony yogurt sauce.",
  ingredients: ["1 whole wheat pita", "1/2 cup cooked brown lentils", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "2 tbsp plain yogurt", "1 tsp lemon juice", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Mix yogurt, lemon juice, parsley, salt and pepper.", "Warm the pita and carefully open the pocket.", "Combine lentils, cucumber and tomato.", "Fill the pita with the lentil mixture.", "Spoon the yogurt dressing inside and serve."]
},
{
  id: 905,
  name: "Roasted Pepper Hummus Couscous Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🫑",
  description: "Fluffy couscous served with roasted peppers, chickpeas and hummus.",
  ingredients: ["1/2 cup couscous", "1/2 red bell pepper", "1/2 cup cooked chickpeas", "2 tbsp hummus", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley"],
  instructions: ["Roast the bell pepper until tender and lightly charred.", "Prepare couscous according to the packet instructions.", "Slice the roasted pepper.", "Place couscous in a bowl and add chickpeas and pepper.", "Top with hummus and drizzle with lemon juice and olive oil.", "Finish with parsley."]
},
{
  id: 906,
  name: "Creamy Pumpkin Spinach Gnocchi",
  category: "Lunch",
  time: "25 min",
  emoji: "🎃",
  description: "Soft potato gnocchi coated in a creamy pumpkin and spinach sauce.",
  ingredients: ["1 cup potato gnocchi", "1/2 cup pumpkin puree", "1/2 cup chopped spinach", "1/4 cup milk", "1 small garlic clove, minced", "1 tbsp grated parmesan", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Cook gnocchi according to the packet instructions.", "Heat olive oil and gently sauté garlic.", "Add pumpkin puree and milk, stirring until smooth.", "Stir in spinach and cook until wilted.", "Add cooked gnocchi and toss gently.", "Finish with parmesan and black pepper."]
},
{
  id: 907,
  name: "Paneer Green Bean Tomato Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍅",
  description: "Paneer and green beans simmered in a lightly spiced tomato gravy.",
  ingredients: ["1/2 cup paneer cubes", "1 cup chopped green beans", "2 tomatoes, pureed", "1 small onion, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1/2 tsp coriander powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté onion until soft.", "Add ginger paste and cook briefly.", "Stir in tomato puree, turmeric and coriander powder.", "Cook until the tomato mixture thickens.", "Add green beans and a little water.", "Cover and cook until the beans are tender.", "Add paneer and simmer gently for a few minutes."]
},
{
  id: 908,
  name: "Lemon Herb Tofu Stuffed Bell Peppers",
  category: "Dinner",
  time: "35 min",
  emoji: "🫑",
  description: "Bell peppers filled with lemony tofu, rice and fresh herbs.",
  ingredients: ["2 small bell peppers", "1/2 cup firm tofu, crumbled", "1/2 cup cooked rice", "2 tbsp chopped tomato", "1 tbsp chopped parsley", "1 tsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cut the tops off the peppers and remove the seeds.", "Mix tofu, rice, tomato, parsley, lemon juice, salt and pepper.", "Fill the peppers with the mixture.", "Place in a baking dish and drizzle with olive oil.", "Bake until the peppers soften and the filling is hot."]
},
{
  id: 909,
  name: "Creamy Carrot White Bean Soup",
  category: "Dinner",
  time: "25 min",
  emoji: "🥕",
  description: "A smooth, comforting soup made with carrots and white beans.",
  ingredients: ["1 cup chopped carrots", "1/2 cup cooked white beans", "1 small onion, chopped", "1 small garlic clove", "2 cups vegetable stock", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a saucepan.", "Add onion and garlic and cook until softened.", "Add carrots, white beans, cumin and vegetable stock.", "Simmer until the carrots are tender.", "Blend until smooth, allowing the soup to cool slightly before blending.", "Season with salt and pepper and serve warm."]
},
{
  id: 910,
  name: "Baked Zucchini Paneer Polenta Squares",
  category: "Snack",
  time: "30 min",
  emoji: "🧀",
  description: "Golden baked squares made with creamy polenta, zucchini and paneer.",
  ingredients: ["1/2 cup cooked thick polenta", "1/2 cup grated zucchini, squeezed dry", "1/4 cup crumbled paneer", "2 tbsp breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp black pepper", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mix polenta, zucchini and paneer in a bowl.", "Add breadcrumbs, coriander, pepper and salt.", "Spread the mixture into a small lined baking dish.", "Brush the top lightly with olive oil.", "Bake until firm and golden, then cool slightly before cutting into squares."]
},
{
  id: 911,
  name: "Crispy Baked Rosemary Potato Wedges",
  category: "Snack",
  time: "30 min",
  emoji: "🥔",
  description: "Oven-baked potato wedges seasoned with rosemary and black pepper.",
  ingredients: ["2 medium potatoes", "1 tsp olive oil", "1/2 tsp dried rosemary", "1/4 tsp paprika", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Wash the potatoes and cut them into wedges.", "Pat the wedges dry.", "Toss with olive oil, rosemary, paprika, pepper and salt.", "Arrange in a single layer on a baking tray.", "Bake until tender inside and golden outside, turning halfway."]
},
{
  id: 912,
  name: "Raspberry Pistachio Yogurt Chia Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🍓",
  description: "Creamy yogurt and chia cups topped with raspberries and crunchy pistachios.",
  ingredients: ["3/4 cup plain yogurt", "1 tbsp chia seeds", "1/2 cup raspberries", "1 tbsp chopped pistachios", "1 tsp honey", "2 tbsp milk"],
  instructions: ["Mix yogurt, chia seeds, milk and honey.", "Let the mixture rest for five minutes so the chia seeds begin to thicken it.", "Spoon into serving cups.", "Top with raspberries and chopped pistachios.", "Serve immediately or chill until ready."]
},
{
  id: 913,
  name: "Methi Paneer Breakfast Thepla",
  category: "Breakfast",
  time: "20 min",
  emoji: "🫓",
  description: "Soft whole wheat flatbreads with fresh fenugreek leaves and crumbled paneer.",
  ingredients: ["1/2 cup whole wheat flour", "1/4 cup chopped methi leaves", "1/4 cup crumbled paneer", "2 tbsp yogurt", "1/4 tsp turmeric", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix flour, methi, paneer, yogurt, turmeric, cumin and salt.", "Add water gradually and knead into a soft dough.", "Divide into small balls and roll into flatbreads.", "Heat a pan and cook each thepla on both sides.", "Brush lightly with oil and serve with yogurt."]
},
{
  id: 914,
  name: "Mango Cardamom Breakfast Millet Bowl",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥭",
  description: "Creamy millet porridge topped with ripe mango and toasted nuts.",
  ingredients: ["1/2 cup foxtail millet", "1 cup milk", "1/2 cup diced mango", "1/4 tsp cardamom powder", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Rinse millet thoroughly.", "Add millet and milk to a saucepan.", "Cook gently until the millet is soft, adding a little water if needed.", "Stir in cardamom and honey.", "Serve warm or chilled with mango and almonds."]
},
{
  id: 915,
  name: "Savory Tomato Oat Breakfast Upma",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍅",
  description: "A quick oat upma cooked with tomatoes, peas and mild spices.",
  ingredients: ["1/2 cup rolled oats", "1 tomato, chopped", "1/4 cup green peas", "2 tbsp chopped onion", "1/4 tsp mustard seeds", "1/4 tsp turmeric", "1 tsp oil", "3/4 cup water", "Salt to taste"],
  instructions: ["Dry-toast the oats briefly and set aside.", "Heat oil in a pan and add mustard seeds.", "Add onion and tomato and cook until softened.", "Stir in peas, turmeric and salt.", "Add water and bring to a gentle simmer.", "Mix in oats and cook until the mixture thickens."]
},
{
  id: 916,
  name: "Roasted Beetroot Hummus Grain Wrap",
  category: "Lunch",
  time: "20 min",
  emoji: "🌯",
  description: "A colourful wrap filled with beetroot hummus, grains and crunchy vegetables.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cooked quinoa", "1/4 cup roasted beetroot", "2 tbsp hummus", "1/4 cup shredded lettuce", "1/4 cup grated carrot", "1 tsp lemon juice"],
  instructions: ["Mash or blend roasted beetroot with hummus and lemon juice.", "Warm the tortilla slightly.", "Spread the beetroot hummus over the tortilla.", "Add quinoa, lettuce and grated carrot.", "Fold the sides inward and roll tightly.", "Cut in half and serve."]
},
{
  id: 917,
  name: "Creamy Lemon Pea and Ricotta Pasta",
  category: "Lunch",
  time: "20 min",
  emoji: "🍝",
  description: "Pasta tossed with green peas, ricotta and a fresh lemon sauce.",
  ingredients: ["1 cup cooked pasta", "1/2 cup green peas", "1/4 cup ricotta cheese", "1 tbsp lemon juice", "1 tsp lemon zest", "1 small garlic clove, minced", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Cook peas until tender.", "Heat olive oil and gently sauté garlic.", "Add ricotta, lemon juice and a spoonful of pasta water.", "Stir until a smooth sauce forms.", "Add pasta and peas and toss gently.", "Finish with lemon zest and black pepper."]
},
{
  id: 918,
  name: "Crispy Tofu Cucumber Rice Paper Rolls",
  category: "Lunch",
  time: "25 min",
  emoji: "🥒",
  description: "Fresh rice paper rolls filled with tofu, cucumber, carrots and mint.",
  ingredients: ["4 rice paper sheets", "1/2 cup firm tofu strips", "1/2 cup cucumber strips", "1/2 cup grated carrot", "1/4 cup shredded lettuce", "2 tbsp chopped mint", "1 tbsp soy sauce", "1 tsp sesame oil"],
  instructions: ["Cook tofu in sesame oil until lightly golden.", "Mix soy sauce with a little water for seasoning.", "Dip one rice paper sheet briefly in warm water.", "Place tofu, cucumber, carrot, lettuce and mint near the centre.", "Fold the sides inward and roll carefully.", "Repeat with the remaining sheets and serve."]
},
{
  id: 919,
  name: "Cauliflower Chickpea Spinach Coconut Stew",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A mild coconut stew with cauliflower, chickpeas and fresh spinach.",
  ingredients: ["1 cup cauliflower florets", "1/2 cup cooked chickpeas", "1/2 cup chopped spinach", "1/2 cup coconut milk", "1 small tomato, chopped", "1/2 tsp grated ginger", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a saucepan and sauté ginger.", "Add tomato and turmeric and cook until softened.", "Add cauliflower and a little water.", "Cover and simmer until cauliflower is nearly tender.", "Stir in chickpeas and coconut milk.", "Add spinach and cook until wilted.", "Season with salt and serve."]
},
{
  id: 920,
  name: "Herbed Mushroom Barley Stuffed Peppers",
  category: "Dinner",
  time: "35 min",
  emoji: "🫑",
  description: "Bell peppers filled with barley, mushrooms and fresh herbs.",
  ingredients: ["2 bell peppers", "1/2 cup cooked barley", "1/2 cup chopped mushrooms", "2 tbsp chopped onion", "1 tbsp chopped parsley", "2 tbsp grated cheese", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cut the tops off the peppers and remove the seeds.", "Heat olive oil and cook onion and mushrooms until softened.", "Mix the mushroom mixture with barley, parsley, salt and pepper.", "Fill the peppers and sprinkle with cheese.", "Bake until the peppers are tender and the filling is hot."]
},
{
  id: 921,
  name: "Tomato Basil White Bean Gnocchi Bake",
  category: "Dinner",
  time: "30 min",
  emoji: "🍅",
  description: "Soft gnocchi and white beans baked in a tomato basil sauce.",
  ingredients: ["1 cup potato gnocchi", "1/2 cup cooked white beans", "3/4 cup tomato sauce", "1 tbsp chopped fresh basil", "1/4 cup grated mozzarella", "1 small garlic clove, minced", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Heat olive oil and gently sauté garlic.", "Add tomato sauce, basil and black pepper.", "Stir in gnocchi and white beans.", "Transfer to a baking dish and sprinkle with mozzarella.", "Bake until bubbling and the cheese has melted."]
},
{
  id: 922,
  name: "Baked Spinach Lentil Sesame Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥬",
  description: "Protein-rich lentil patties with spinach and a sesame coating.",
  ingredients: ["1/2 cup cooked brown lentils", "1/2 cup chopped spinach", "2 tbsp breadcrumbs", "1 tbsp sesame seeds", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash the cooked lentils in a bowl.", "Add spinach, breadcrumbs, coriander, cumin and salt.", "Shape into small patties.", "Coat lightly with sesame seeds.", "Arrange on a lined tray and brush with olive oil.", "Bake until firm and golden, turning once."]
},
{
  id: 923,
  name: "Crispy Baked Polenta Herb Fries",
  category: "Snack",
  time: "30 min",
  emoji: "🍟",
  description: "Golden polenta sticks baked with herbs and a light seasoning.",
  ingredients: ["1 cup cooked firm polenta", "1 tsp olive oil", "1/4 tsp dried oregano", "1/4 tsp paprika", "1 tbsp grated parmesan", "Salt and pepper to taste"],
  instructions: ["Chill cooked polenta until firm.", "Preheat the oven to 200°C.", "Cut the polenta into thick sticks.", "Toss gently with olive oil, oregano, paprika, salt and pepper.", "Arrange on a lined baking tray.", "Bake until crisp at the edges, turning halfway.", "Sprinkle with parmesan before serving."]
},
{
  id: 924,
  name: "Peach Vanilla Yogurt Oat Cups",
  category: "Snack",
  time: "10 min",
  emoji: "🍑",
  description: "Layered yogurt cups with juicy peaches, oats and a hint of vanilla.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup diced peach", "1/4 cup rolled oats", "1/4 tsp vanilla extract", "1 tbsp chopped pecans", "1 tsp honey"],
  instructions: ["Mix yogurt with vanilla and honey.", "Spoon a layer of yogurt into serving cups.", "Add rolled oats and diced peach.", "Repeat the layers if desired.", "Top with chopped pecans and chill briefly before serving."]
},
{
  id: 925,
  name: "Carrot Ginger Paneer Breakfast Paratha",
  category: "Breakfast",
  time: "25 min",
  emoji: "🫓",
  description: "Whole wheat parathas stuffed with grated carrot, paneer and fresh ginger.",
  ingredients: ["1/2 cup whole wheat flour", "1/4 cup grated carrot", "1/4 cup crumbled paneer", "1/2 tsp grated ginger", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix flour with water and knead into a soft dough.", "Combine carrot, paneer, ginger, coriander, cumin and salt.", "Divide dough into balls and flatten each one.", "Place filling in the centre and seal.", "Roll gently into parathas.", "Cook on a hot pan with a little oil until both sides are golden."]
},
{
  id: 926,
  name: "Blueberry Banana Breakfast Chia Oats",
  category: "Breakfast",
  time: "5 min",
  emoji: "🫐",
  description: "A creamy no-cook breakfast with oats, chia seeds, banana and blueberries.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup milk", "1/4 cup plain yogurt", "1/2 banana, mashed", "1 tbsp chia seeds", "1/4 cup blueberries", "1 tsp honey"],
  instructions: ["Mix oats, milk, yogurt, mashed banana and chia seeds.", "Stir until evenly combined.", "Refrigerate for at least two hours or overnight.", "Stir again before serving.", "Top with blueberries and honey."]
},
{
  id: 927,
  name: "Savory Broccoli Cheese Breakfast Toast",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥦",
  description: "Toasted whole grain bread topped with broccoli and melted cheese.",
  ingredients: ["2 slices whole grain bread", "1/2 cup finely chopped broccoli", "1/4 cup grated cheese", "1 tbsp plain yogurt", "1/4 tsp garlic powder", "Black pepper to taste"],
  instructions: ["Steam broccoli until tender and chop finely.", "Mix broccoli with cheese, yogurt, garlic powder and pepper.", "Spread the mixture over the bread slices.", "Place under a grill or in a toaster oven.", "Cook until the topping is hot and the cheese melts."]
},
{
  id: 928,
  name: "Lemon Parsley Chickpea Orzo Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A refreshing orzo salad with chickpeas, cucumber and lemon parsley dressing.",
  ingredients: ["1/2 cup cooked orzo", "1/2 cup cooked chickpeas", "1/4 cup chopped cucumber", "1/4 cup chopped tomato", "1 tbsp chopped parsley", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Cook orzo according to the packet instructions and cool slightly.", "Add chickpeas, cucumber and tomato.", "Mix parsley, lemon juice, olive oil, salt and pepper.", "Pour the dressing over the salad.", "Toss gently and serve chilled or at room temperature."]
},
{
  id: 929,
  name: "Roasted Eggplant White Bean Sandwich",
  category: "Lunch",
  time: "20 min",
  emoji: "🍆",
  description: "A hearty sandwich with roasted eggplant and mashed white beans.",
  ingredients: ["2 slices whole wheat bread", "1/2 cup eggplant slices", "1/2 cup cooked white beans", "1 tsp lemon juice", "1 tbsp chopped parsley", "1 tsp olive oil", "1/4 tsp paprika", "Salt to taste"],
  instructions: ["Toss eggplant slices with olive oil, paprika and salt.", "Roast at 200°C until tender.", "Mash white beans with lemon juice and parsley.", "Toast the bread slices.", "Spread the bean mixture over the bread.", "Add roasted eggplant and close the sandwich."]
},
{
  id: 930,
  name: "Creamy Corn Spinach Polenta Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🌽",
  description: "Soft creamy polenta served with sweet corn and sautéed spinach.",
  ingredients: ["1/2 cup polenta", "1 1/2 cups water or vegetable stock", "1/2 cup sweet corn", "1/2 cup chopped spinach", "2 tbsp grated cheese", "1 tsp olive oil", "Black pepper to taste", "Salt to taste"],
  instructions: ["Bring water or vegetable stock to a gentle boil.", "Gradually whisk in polenta.", "Cook over low heat, stirring until thick and smooth.", "Heat olive oil in another pan and cook the corn and spinach.", "Season the vegetables with salt and pepper.", "Spoon polenta into a bowl and top with vegetables and cheese."]
},
{
  id: 931,
  name: "Roasted Cauliflower Paneer Tikka Rice",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "A colourful rice bowl with roasted cauliflower and mildly spiced paneer.",
  ingredients: ["1/2 cup cooked rice", "1/2 cup cauliflower florets", "1/2 cup paneer cubes", "2 tbsp plain yogurt", "1/4 tsp turmeric", "1/4 tsp paprika", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Mix yogurt, turmeric, paprika, cumin and salt.", "Coat cauliflower and paneer with the yogurt mixture.", "Arrange on a lined baking tray and brush lightly with oil.", "Bake until the cauliflower is tender and paneer is lightly golden.", "Serve over warm rice."]
},
{
  id: 932,
  name: "Green Pea Coconut Vegetable Khichdi",
  category: "Dinner",
  time: "30 min",
  emoji: "🥥",
  description: "A comforting rice and lentil khichdi with green peas and coconut.",
  ingredients: ["1/4 cup rice", "1/4 cup yellow moong dal", "1/2 cup green peas", "1/4 cup coconut milk", "1/4 tsp turmeric", "1/4 tsp cumin seeds", "1 tsp oil", "2 cups water", "Salt to taste"],
  instructions: ["Rinse rice and moong dal together.", "Heat oil in a pot and add cumin seeds.", "Add peas, turmeric, rice and dal.", "Pour in water and add salt.", "Cover and cook until the rice and lentils are soft.", "Stir in coconut milk and simmer gently for a few minutes."]
},
{
  id: 933,
  name: "Stuffed Zucchini with Herbed Ricotta",
  category: "Dinner",
  time: "30 min",
  emoji: "🥒",
  description: "Baked zucchini boats filled with ricotta, herbs and tomato.",
  ingredients: ["2 medium zucchini", "1/2 cup ricotta cheese", "1 small tomato, chopped", "1 tbsp chopped basil", "2 tbsp grated mozzarella", "1/4 tsp black pepper", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Halve the zucchini lengthwise and scoop out the centres.", "Chop the scooped zucchini flesh.", "Mix it with ricotta, tomato, basil, pepper and salt.", "Fill the zucchini halves with the mixture.", "Sprinkle mozzarella on top and drizzle with olive oil.", "Bake until the zucchini is tender and the topping is golden."]
},
{
  id: 934,
  name: "Baked Sweet Potato Chickpea Croquettes",
  category: "Snack",
  time: "25 min",
  emoji: "🍠",
  description: "Golden baked croquettes made with sweet potato, chickpeas and herbs.",
  ingredients: ["1/2 cup mashed sweet potato", "1/2 cup cooked chickpeas", "2 tbsp breadcrumbs", "1 tbsp chopped coriander", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash chickpeas in a bowl.", "Mix in sweet potato, breadcrumbs, coriander, cumin and salt.", "Shape into small croquettes.", "Arrange on a lined tray and brush with olive oil.", "Bake until firm and golden, turning once."]
},
{
  id: 935,
  name: "Crispy Baked Garlic Parmesan Green Beans",
  category: "Snack",
  time: "20 min",
  emoji: "🫛",
  description: "Tender green beans baked with garlic and a light parmesan coating.",
  ingredients: ["1 cup fresh green beans", "1 tsp olive oil", "1 small garlic clove, minced", "2 tbsp grated parmesan", "1/4 tsp black pepper", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Wash and dry the green beans, trimming the ends.", "Toss with olive oil, garlic, pepper and salt.", "Arrange in a single layer on a baking tray.", "Sprinkle with parmesan.", "Bake until tender and lightly crisp at the edges."]
},
{
  id: 936,
  name: "Orange Almond Yogurt Fruit Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🍊",
  description: "Fresh orange segments layered with creamy yogurt and crunchy almonds.",
  ingredients: ["3/4 cup plain yogurt", "1 orange, peeled and segmented", "1 tbsp chopped almonds", "1/4 tsp cinnamon powder", "1 tsp honey"],
  instructions: ["Spoon yogurt into a serving cup.", "Arrange orange segments over the yogurt.", "Sprinkle with chopped almonds and cinnamon.", "Drizzle with honey and serve chilled."]
},
{
  id: 937,
  name: "Spinach Mushroom Breakfast Millet Porridge",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍄",
  description: "A savoury millet porridge with mushrooms, spinach and mild seasoning.",
  ingredients: ["1/2 cup foxtail millet", "1/2 cup sliced mushrooms", "1/2 cup chopped spinach", "2 tbsp chopped onion", "1/4 tsp cumin seeds", "1 tsp olive oil", "1 1/2 cups water", "Salt and pepper to taste"],
  instructions: ["Rinse millet thoroughly.", "Heat olive oil in a saucepan and add cumin seeds.", "Add onion and mushrooms and cook until softened.", "Stir in spinach and cook briefly.", "Add millet, water and salt.", "Cover and simmer until millet is tender, stirring occasionally.", "Season with pepper and serve warm."]
},
{
  id: 938,
  name: "Cocoa Hazelnut Banana Breakfast Oats",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍫",
  description: "Creamy chocolate-flavoured oats topped with banana and crunchy hazelnuts.",
  ingredients: ["1/2 cup rolled oats", "1 cup milk", "1 tsp unsweetened cocoa powder", "1/2 banana, sliced", "1 tbsp chopped hazelnuts", "1 tsp honey"],
  instructions: ["Add oats and milk to a saucepan.", "Stir in cocoa powder.", "Cook over low heat until creamy.", "Add honey and mix well.", "Serve topped with banana slices and hazelnuts."]
},
{
  id: 939,
  name: "Corn Capsicum Paneer Breakfast Sandwich",
  category: "Breakfast",
  time: "15 min",
  emoji: "🥪",
  description: "Toasted whole wheat sandwiches filled with paneer, corn and capsicum.",
  ingredients: ["2 slices whole wheat bread", "1/4 cup crumbled paneer", "1/4 cup sweet corn", "2 tbsp chopped capsicum", "1 tbsp yogurt", "1/4 tsp black pepper", "1 tsp butter", "Salt to taste"],
  instructions: ["Mix paneer, corn, capsicum, yogurt, pepper and salt.", "Spread the filling over one bread slice.", "Cover with the second slice.", "Lightly butter the outside of the bread.", "Toast in a sandwich maker or pan until golden and heated through."]
},
{
  id: 940,
  name: "Roasted Carrot Hummus Quinoa Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥕",
  description: "A nourishing quinoa bowl with roasted carrots, hummus and fresh greens.",
  ingredients: ["1/2 cup cooked quinoa", "1/2 cup carrot sticks", "1/4 cup cooked chickpeas", "2 tbsp hummus", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Toss carrot sticks with olive oil, salt and pepper.", "Roast at 200°C until tender.", "Place cooked quinoa in a bowl.", "Add chickpeas and roasted carrots.", "Top with hummus and drizzle with lemon juice.", "Finish with parsley."]
},
{
  id: 941,
  name: "Creamy Broccoli Pea Pesto Pasta",
  category: "Lunch",
  time: "20 min",
  emoji: "🥦",
  description: "Pasta tossed with a homemade green pea, broccoli and basil sauce.",
  ingredients: ["1 cup cooked pasta", "1/2 cup steamed broccoli", "1/4 cup cooked green peas", "1 tbsp fresh basil", "1 tbsp grated parmesan", "1 tbsp yogurt", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Blend broccoli, peas, basil, parmesan, yogurt and olive oil.", "Add a little water to make a smooth sauce.", "Warm the sauce gently in a pan.", "Add cooked pasta and toss until coated.", "Season with black pepper and serve."]
},
{
  id: 942,
  name: "Cucumber Avocado White Bean Pita",
  category: "Lunch",
  time: "10 min",
  emoji: "🥑",
  description: "Fresh pita pockets filled with creamy avocado, white beans and cucumber.",
  ingredients: ["1 whole wheat pita", "1/2 ripe avocado", "1/2 cup cooked white beans", "1/4 cup chopped cucumber", "1 tsp lemon juice", "1 tbsp chopped coriander", "Salt and pepper to taste"],
  instructions: ["Mash avocado with lemon juice.", "Stir in white beans and coriander.", "Season with salt and pepper.", "Warm the pita and open the pocket.", "Fill with the avocado mixture and cucumber.", "Serve immediately."]
},
{
  id: 943,
  name: "Pumpkin Paneer Tomato Rice Bake",
  category: "Dinner",
  time: "30 min",
  emoji: "🎃",
  description: "A comforting baked rice dish with pumpkin, paneer and tomato sauce.",
  ingredients: ["1 cup cooked rice", "1/2 cup pumpkin cubes", "1/2 cup paneer cubes", "1/2 cup tomato puree", "1/4 tsp oregano", "2 tbsp grated mozzarella", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cook pumpkin cubes until just tender.", "Mix rice, pumpkin, paneer, tomato puree, oregano, salt and pepper.", "Transfer to a lightly greased baking dish.", "Sprinkle mozzarella over the top.", "Bake until hot and the cheese has melted."]
},
{
  id: 944,
  name: "Lentil Mushroom Spinach Shepherd's Pie",
  category: "Dinner",
  time: "40 min",
  emoji: "🥧",
  description: "A hearty vegetarian pie with lentils and mushrooms under a mashed potato topping.",
  ingredients: ["1/2 cup cooked brown lentils", "1/2 cup chopped mushrooms", "1/2 cup chopped spinach", "1 cup mashed potatoes", "1 small onion, chopped", "1/2 cup vegetable stock", "1 tsp olive oil", "Black pepper and salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Heat olive oil and cook onion and mushrooms until softened.", "Add lentils, spinach and vegetable stock.", "Simmer until the mixture thickens slightly.", "Transfer the filling to a baking dish.", "Spread mashed potatoes evenly over the filling.", "Bake until the top is lightly golden and the filling is bubbling."]
},
{
  id: 945,
  name: "Creamy Cauliflower Pea Paneer Soup",
  category: "Dinner",
  time: "25 min",
  emoji: "🥣",
  description: "A smooth cauliflower soup with green peas and small paneer cubes.",
  ingredients: ["1 cup cauliflower florets", "1/4 cup green peas", "1/2 cup paneer cubes", "1 small onion, chopped", "1 cup vegetable stock", "1/4 cup milk", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a saucepan.", "Add onion and cook until softened.", "Add cauliflower and vegetable stock.", "Simmer until cauliflower is tender.", "Blend the mixture until smooth, allowing it to cool slightly before blending.", "Return to the pan and stir in milk and peas.", "Add paneer and simmer gently until heated through."]
},
{
  id: 946,
  name: "Baked Herbed Chickpea Zucchini Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🥒",
  description: "Small baked bites made with chickpeas, grated zucchini and fresh herbs.",
  ingredients: ["1/2 cup cooked chickpeas", "1/2 cup grated zucchini, squeezed dry", "2 tbsp breadcrumbs", "1 tbsp chopped parsley", "1/4 tsp garlic powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash chickpeas in a bowl.", "Add zucchini, breadcrumbs, parsley, garlic powder, salt and pepper.", "Mix until the mixture holds together.", "Shape into small bites and place on a lined tray.", "Brush lightly with olive oil and bake until firm and golden."]
},
{
  id: 947,
  name: "Crispy Baked Apple Walnut Oat Cookies",
  category: "Snack",
  time: "25 min",
  emoji: "🍪",
  description: "Simple oat cookies naturally sweetened with apple and topped with walnuts.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup grated apple", "1/4 cup whole wheat flour", "2 tbsp chopped walnuts", "1/4 tsp cinnamon powder", "1 tbsp melted butter", "1 tsp honey"],
  instructions: ["Preheat the oven to 180°C.", "Mix oats, flour, apple, walnuts and cinnamon.", "Add melted butter and honey.", "Stir until a soft dough forms.", "Shape into small cookies and place on a lined tray.", "Bake until set and lightly golden.", "Cool before serving."]
},
{
  id: 948,
  name: "Kiwi Coconut Yogurt Chia Parfait",
  category: "Snack",
  time: "5 min",
  emoji: "🥝",
  description: "A refreshing layered parfait with kiwi, coconut and chia yogurt.",
  ingredients: ["3/4 cup plain yogurt", "1 kiwi, peeled and diced", "1 tbsp chia seeds", "1 tbsp grated coconut", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Mix yogurt, chia seeds and honey.", "Let the mixture rest for five minutes.", "Spoon half into a serving glass.", "Add a layer of diced kiwi.", "Add the remaining yogurt mixture.", "Top with coconut and chopped almonds."]
},
{
  id: 949,
  name: "Vegetable Moong Dal Breakfast Handvo",
  category: "Breakfast",
  time: "30 min",
  emoji: "🥘",
  description: "A savoury baked lentil cake with carrots, peas and gentle spices.",
  ingredients: ["1/2 cup soaked yellow moong dal", "1/4 cup grated carrot", "1/4 cup green peas", "2 tbsp yogurt", "1/4 tsp turmeric", "1/4 tsp cumin powder", "1/2 tsp baking soda", "1 tsp oil", "Salt to taste"],
  instructions: ["Drain the soaked moong dal and blend with a little water into a thick batter.", "Mix in yogurt, carrot, peas, turmeric, cumin and salt.", "Stir in baking soda just before baking.", "Transfer to a lightly greased baking dish.", "Bake at 180°C until firm and golden.", "Cool slightly, cut into squares and serve."]
},
{
  id: 950,
  name: "Cherry Almond Breakfast Overnight Quinoa",
  category: "Breakfast",
  time: "5 min",
  emoji: "🍒",
  description: "A chilled quinoa breakfast with cherries, almonds and creamy yogurt.",
  ingredients: ["1/2 cup cooked quinoa", "1/2 cup milk", "1/4 cup plain yogurt", "1/3 cup pitted chopped cherries", "1 tbsp chopped almonds", "1/4 tsp vanilla extract", "1 tsp honey"],
  instructions: ["Mix cooked quinoa, milk, yogurt, vanilla and honey.", "Fold in half of the chopped cherries.", "Cover and refrigerate overnight.", "Stir before serving.", "Top with the remaining cherries and almonds."]
},
{
  id: 951,
  name: "Masala Sweet Corn Breakfast Dalia",
  category: "Breakfast",
  time: "20 min",
  emoji: "🌽",
  description: "A comforting broken wheat porridge with sweet corn and mild Indian spices.",
  ingredients: ["1/2 cup broken wheat", "1/4 cup sweet corn", "2 tbsp chopped onion", "1/4 cup chopped tomato", "1/4 tsp cumin seeds", "1/4 tsp turmeric", "1 tsp oil", "1 1/2 cups water", "Salt to taste"],
  instructions: ["Rinse broken wheat thoroughly.", "Heat oil in a saucepan and add cumin seeds.", "Add onion and tomato and cook until softened.", "Stir in sweet corn and turmeric.", "Add broken wheat, water and salt.", "Cover and cook until the wheat is tender, stirring occasionally."]
},
{
  id: 952,
  name: "Roasted Sweet Potato Hummus Grain Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🍠",
  description: "A colourful grain salad with roasted sweet potato, chickpeas and hummus dressing.",
  ingredients: ["1/2 cup cooked farro or barley", "1/2 cup sweet potato cubes", "1/4 cup cooked chickpeas", "2 tbsp hummus", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Toss sweet potato cubes with olive oil, salt and pepper.", "Roast at 200°C until tender.", "Place cooked grains in a bowl.", "Add chickpeas and roasted sweet potato.", "Mix hummus with lemon juice and a little water.", "Drizzle the dressing over the salad and finish with parsley."]
},
{
  id: 953,
  name: "Creamy Roasted Red Pepper Paneer Pasta",
  category: "Lunch",
  time: "25 min",
  emoji: "🍝",
  description: "Pasta coated in a smooth roasted pepper sauce with tender paneer cubes.",
  ingredients: ["1 cup cooked pasta", "1 roasted red bell pepper", "1/2 cup paneer cubes", "2 tbsp milk", "1 small garlic clove", "1 tbsp grated cheese", "1 tsp olive oil", "Black pepper and salt to taste"],
  instructions: ["Blend roasted pepper, milk and garlic until smooth.", "Heat olive oil in a pan.", "Add the pepper sauce and simmer gently.", "Stir in paneer cubes and grated cheese.", "Add cooked pasta and toss until coated.", "Season with salt and pepper."]
},
{
  id: 954,
  name: "Crispy Tofu Broccoli Noodle Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥢",
  description: "A satisfying noodle bowl with tofu, broccoli and a light sesame dressing.",
  ingredients: ["1 cup cooked noodles", "1/2 cup firm tofu cubes", "1/2 cup broccoli florets", "1 tbsp soy sauce", "1/2 tsp sesame oil", "1 tsp sesame seeds", "1 small garlic clove, minced", "1 tsp oil"],
  instructions: ["Cook noodles according to the packet instructions.", "Heat oil in a pan and cook tofu until lightly golden.", "Add garlic and broccoli and stir-fry until the broccoli is tender.", "Add cooked noodles and soy sauce.", "Toss with sesame oil.", "Sprinkle with sesame seeds before serving."]
},
{
  id: 955,
  name: "Spinach Ricotta Stuffed Sweet Potatoes",
  category: "Dinner",
  time: "40 min",
  emoji: "🍠",
  description: "Baked sweet potatoes filled with creamy ricotta and sautéed spinach.",
  ingredients: ["1 large sweet potato", "1/2 cup ricotta cheese", "1/2 cup chopped spinach", "1 small garlic clove, minced", "1 tbsp grated parmesan", "1 tsp olive oil", "Black pepper and salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Wash the sweet potato and prick it with a fork.", "Bake until completely tender.", "Heat olive oil in a pan and gently sauté garlic.", "Add spinach and cook until wilted.", "Mix spinach with ricotta, parmesan, salt and pepper.", "Cut open the baked sweet potato and spoon in the filling."]
},
{
  id: 956,
  name: "Chickpea Pumpkin Peanut Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🥜",
  description: "A mild pumpkin and chickpea curry enriched with a creamy peanut sauce.",
  ingredients: ["1 cup pumpkin cubes", "1/2 cup cooked chickpeas", "1 tbsp smooth peanut butter", "1 tomato, chopped", "1/2 cup vegetable stock", "1/4 tsp cumin powder", "1/4 tsp paprika", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a saucepan and add tomato.", "Cook until softened, then stir in cumin and paprika.", "Add pumpkin, chickpeas and vegetable stock.", "Cover and simmer until pumpkin is tender.", "Mix peanut butter with a little warm water until smooth.", "Stir the peanut mixture into the curry and simmer gently."]
},
{
  id: 957,
  name: "Lemon Herb Mushroom Couscous Bake",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "A baked couscous dish with mushrooms, herbs and a light lemon flavour.",
  ingredients: ["1/2 cup couscous", "1/2 cup sliced mushrooms", "1/4 cup chopped capsicum", "1/2 cup vegetable stock", "1 tbsp lemon juice", "1 tbsp chopped parsley", "2 tbsp grated cheese", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 180°C.", "Heat olive oil and cook mushrooms and capsicum until softened.", "Place couscous in a baking dish.", "Pour in hot vegetable stock and stir in the vegetables.", "Add lemon juice, parsley, salt and pepper.", "Sprinkle cheese over the top.", "Bake until the couscous is tender and the top is lightly golden."]
},
{
  id: 958,
  name: "Baked Carrot Lentil Cheese Nuggets",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Small baked nuggets made with red lentils, grated carrot and cheese.",
  ingredients: ["1/2 cup cooked red lentils", "1/2 cup grated carrot", "1/4 cup grated cheese", "2 tbsp breadcrumbs", "1/4 tsp cumin powder", "1 tbsp chopped coriander", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash the cooked lentils in a bowl.", "Add carrot, cheese, breadcrumbs, cumin, coriander and salt.", "Mix until the mixture holds together.", "Shape into small nuggets.", "Place on a lined tray, brush lightly with oil and bake until golden."]
},
{
  id: 959,
  name: "Crispy Baked Cinnamon Pear Chips",
  category: "Snack",
  time: "35 min",
  emoji: "🍐",
  description: "Thin pear slices slowly baked with a light dusting of cinnamon.",
  ingredients: ["1 firm pear", "1/4 tsp cinnamon powder", "1 tsp lemon juice"],
  instructions: ["Preheat the oven to 110°C.", "Wash and thinly slice the pear.", "Toss slices gently with lemon juice.", "Arrange in a single layer on a lined baking tray.", "Sprinkle lightly with cinnamon.", "Bake slowly, turning once, until the slices are dry and lightly crisp.", "Cool completely before serving."]
},
{
  id: 960,
  name: "Mango Saffron Yogurt Breakfast Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🥭",
  description: "Creamy yogurt cups layered with mango, saffron and crunchy pistachios.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup diced mango", "2 tbsp milk", "A few saffron strands", "1 tbsp chopped pistachios", "1 tsp honey"],
  instructions: ["Soak saffron strands in warm milk for a few minutes.", "Mix the saffron milk into the yogurt.", "Stir in honey.", "Spoon yogurt into serving cups.", "Add diced mango and top with pistachios.", "Serve chilled."]
},
{
  id: 961,
  name: "Vegetable Paneer Breakfast Semolina Muffins",
  category: "Breakfast",
  time: "25 min",
  emoji: "🧁",
  description: "Soft savoury semolina muffins filled with paneer and colourful vegetables.",
  ingredients: ["1/2 cup semolina", "1/4 cup crumbled paneer", "1/4 cup grated carrot", "2 tbsp chopped capsicum", "1/4 cup yogurt", "1/2 tsp baking powder", "1/4 tsp cumin powder", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C.", "Mix semolina, paneer, carrot, capsicum and yogurt.", "Add cumin powder, baking powder and salt.", "Add a little water if the batter is too thick.", "Divide into lightly greased muffin cups.", "Bake until firm and lightly golden."]
},
{
  id: 962,
  name: "Banana Date Peanut Breakfast Smoothie",
  category: "Breakfast",
  time: "5 min",
  emoji: "🥤",
  description: "A creamy banana smoothie naturally sweetened with dates and peanut butter.",
  ingredients: ["1 banana", "2 pitted dates", "1 tbsp peanut butter", "3/4 cup milk", "1/4 tsp cinnamon powder", "2 ice cubes"],
  instructions: ["Add banana, dates, peanut butter and milk to a blender.", "Add cinnamon and ice cubes.", "Blend until smooth and creamy.", "Pour into a glass and serve immediately."]
},
{
  id: 963,
  name: "Spinach Corn Breakfast Besan Toast",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍞",
  description: "Whole wheat toast coated with a savoury chickpea flour batter and vegetables.",
  ingredients: ["2 slices whole wheat bread", "1/4 cup chickpea flour", "1/4 cup chopped spinach", "1/4 cup sweet corn", "1/4 tsp turmeric", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix chickpea flour, turmeric, cumin and salt.", "Add water gradually to make a pourable batter.", "Stir in spinach and sweet corn.", "Dip each bread slice into the batter.", "Cook on a lightly oiled pan on both sides until golden and cooked through."]
},
{
  id: 964,
  name: "Greek Chickpea Cucumber Orzo Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥒",
  description: "A fresh orzo bowl with chickpeas, cucumber, olives and lemon dressing.",
  ingredients: ["1/2 cup cooked orzo", "1/2 cup cooked chickpeas", "1/4 cup chopped cucumber", "2 tbsp chopped tomato", "1 tbsp sliced olives", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley"],
  instructions: ["Cook orzo according to the packet instructions and cool slightly.", "Add chickpeas, cucumber, tomato and olives.", "Mix lemon juice, olive oil and parsley.", "Pour the dressing over the orzo mixture.", "Toss gently and serve."]
},
{
  id: 965,
  name: "Roasted Pumpkin Paneer Pita Pockets",
  category: "Lunch",
  time: "20 min",
  emoji: "🥙",
  description: "Warm pita pockets filled with roasted pumpkin, paneer and mint yogurt.",
  ingredients: ["1 whole wheat pita", "1/2 cup pumpkin cubes", "1/3 cup paneer cubes", "2 tbsp plain yogurt", "1 tbsp chopped mint", "1/4 tsp paprika", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Toss pumpkin with olive oil, paprika and salt.", "Roast at 200°C until tender.", "Mix yogurt with chopped mint.", "Warm the pita and carefully open the pocket.", "Fill with roasted pumpkin and paneer.", "Add mint yogurt and serve."]
},
{
  id: 966,
  name: "Creamy Broccoli Chickpea Potato Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥔",
  description: "A filling salad with potatoes, chickpeas and broccoli in a yogurt dressing.",
  ingredients: ["1/2 cup cooked potato cubes", "1/2 cup cooked chickpeas", "1/2 cup steamed broccoli", "2 tbsp plain yogurt", "1 tsp lemon juice", "1/4 tsp mustard powder", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Allow the cooked potatoes and broccoli to cool slightly.", "Combine potatoes, chickpeas and broccoli in a bowl.", "Mix yogurt, lemon juice, mustard powder, parsley, salt and pepper.", "Pour the dressing over the vegetables.", "Toss gently and serve chilled or at room temperature."]
},
{
  id: 967,
  name: "Paneer Mushroom Coconut Vegetable Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "Paneer and mushrooms simmered with vegetables in a mild coconut gravy.",
  ingredients: ["1/2 cup paneer cubes", "1/2 cup sliced mushrooms", "1/4 cup chopped carrots", "1/2 cup coconut milk", "1 small tomato, chopped", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté ginger paste.", "Add tomato and turmeric and cook until softened.", "Add mushrooms and carrots and stir briefly.", "Pour in a little water and simmer until vegetables are tender.", "Add coconut milk and paneer.", "Simmer gently for a few minutes and serve."]
},
{
  id: 968,
  name: "Lemon Garlic Tofu Vegetable Rice Bake",
  category: "Dinner",
  time: "30 min",
  emoji: "🍋",
  description: "A baked rice casserole with tofu, vegetables and a fresh lemon garlic flavour.",
  ingredients: ["1 cup cooked rice", "1/2 cup firm tofu cubes", "1/4 cup chopped broccoli", "1/4 cup chopped carrots", "1 small garlic clove, minced", "1 tbsp lemon juice", "2 tbsp grated cheese", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Heat olive oil and gently sauté garlic.", "Add broccoli, carrots and tofu and cook briefly.", "Mix with cooked rice, lemon juice, salt and pepper.", "Transfer to a lightly greased baking dish.", "Sprinkle cheese over the top and bake until heated through."]
},
{
  id: 969,
  name: "Creamy Tomato Lentil Stuffed Shells",
  category: "Dinner",
  time: "35 min",
  emoji: "🍝",
  description: "Large pasta shells filled with lentils and ricotta in a tomato sauce.",
  ingredients: ["6 large pasta shells", "1/2 cup cooked brown lentils", "1/4 cup ricotta cheese", "3/4 cup tomato sauce", "1 tbsp chopped basil", "2 tbsp grated mozzarella", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Cook pasta shells according to the packet instructions.", "Mix lentils, ricotta, basil and black pepper.", "Spread tomato sauce across a baking dish.", "Fill each shell with the lentil mixture.", "Arrange shells in the dish and sprinkle with mozzarella.", "Bake at 180°C until hot and bubbling."]
},
{
  id: 970,
  name: "Baked Broccoli Chickpea Cheese Balls",
  category: "Snack",
  time: "25 min",
  emoji: "🧆",
  description: "Golden baked snack balls made with broccoli, chickpeas and cheese.",
  ingredients: ["1/2 cup cooked chickpeas", "1/2 cup finely chopped cooked broccoli", "1/4 cup grated cheese", "2 tbsp breadcrumbs", "1/4 tsp garlic powder", "1 tbsp chopped parsley", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash chickpeas in a bowl.", "Add broccoli, cheese, breadcrumbs, garlic powder, parsley and salt.", "Mix until the ingredients hold together.", "Shape into small balls.", "Arrange on a lined tray, brush lightly with oil and bake until golden."]
},
{
  id: 971,
  name: "Crispy Cinnamon Pumpkin Oat Squares",
  category: "Snack",
  time: "25 min",
  emoji: "🎃",
  description: "Soft-centred baked oat squares made with pumpkin puree and cinnamon.",
  ingredients: ["1/2 cup rolled oats", "1/2 cup pumpkin puree", "1/4 cup whole wheat flour", "1 tbsp chopped pecans", "1/2 tsp cinnamon powder", "1 tbsp honey", "1/4 tsp baking powder"],
  instructions: ["Preheat the oven to 180°C.", "Mix oats, pumpkin puree and whole wheat flour.", "Add pecans, cinnamon, honey and baking powder.", "Spread the mixture evenly in a small lined baking dish.", "Bake until set and lightly golden.", "Cool completely before cutting into squares."]
},
{
  id: 972,
  name: "Pineapple Blueberry Coconut Yogurt Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🍍",
  description: "Refreshing yogurt cups layered with pineapple, blueberries and coconut.",
  ingredients: ["3/4 cup plain yogurt", "1/4 cup diced pineapple", "1/4 cup blueberries", "1 tbsp grated coconut", "1 tbsp chopped almonds", "1 tsp honey"],
  instructions: ["Spoon yogurt into serving cups.", "Add pineapple and blueberries.", "Sprinkle with grated coconut and chopped almonds.", "Drizzle with honey.", "Serve chilled."]
},
{
  id: 973,
  name: "Mushroom Spinach Paneer Breakfast Wrap",
  category: "Breakfast",
  time: "15 min",
  emoji: "🌯",
  description: "A warm whole wheat wrap filled with sautéed mushrooms, spinach and paneer.",
  ingredients: ["1 whole wheat tortilla", "1/3 cup crumbled paneer", "1/4 cup sliced mushrooms", "1/4 cup chopped spinach", "1 tbsp chopped onion", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat oil in a pan and sauté onion and mushrooms.", "Add spinach, cumin, salt and pepper.", "Stir in crumbled paneer and cook briefly.", "Warm the tortilla in a pan.", "Place the filling in the centre and roll tightly.", "Serve warm."]
},
{
  id: 974,
  name: "Strawberry Chia Almond Breakfast Pudding",
  category: "Breakfast",
  time: "5 min + chilling",
  emoji: "🍓",
  description: "A creamy make-ahead breakfast pudding with strawberries and almonds.",
  ingredients: ["3 tbsp chia seeds", "3/4 cup milk", "1/4 cup chopped strawberries", "1 tbsp chopped almonds", "1 tsp honey", "1/4 tsp vanilla extract"],
  instructions: ["Mix chia seeds, milk, honey and vanilla in a bowl.", "Stir well to prevent clumps.", "Cover and refrigerate until thickened, preferably overnight.", "Stir again before serving.", "Top with strawberries and almonds."]
},
{
  id: 975,
  name: "Savory Carrot Pea Breakfast Rice Cakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥕",
  description: "Pan-cooked rice cakes mixed with carrots, peas and mild spices.",
  ingredients: ["1 cup cooked rice", "1/4 cup grated carrot", "1/4 cup cooked peas", "2 tbsp chickpea flour", "1/4 tsp cumin seeds", "1 tbsp chopped coriander", "1 tsp oil", "Salt to taste"],
  instructions: ["Mash the cooked rice lightly in a bowl.", "Add carrot, peas, chickpea flour, cumin, coriander and salt.", "Mix until the ingredients hold together.", "Shape into small flat cakes.", "Heat oil in a pan and cook the cakes on both sides until golden."]
},
{
  id: 976,
  name: "Roasted Cauliflower Hummus Couscous Bowl",
  category: "Lunch",
  time: "25 min",
  emoji: "🥗",
  description: "Fluffy couscous topped with spiced roasted cauliflower and creamy hummus.",
  ingredients: ["1/2 cup cooked couscous", "1 cup cauliflower florets", "2 tbsp hummus", "1 tbsp lemon juice", "1/4 tsp smoked paprika", "1 tsp olive oil", "1 tbsp chopped parsley", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss cauliflower with olive oil, paprika and salt.", "Roast until tender and lightly browned.", "Prepare couscous according to the packet instructions.", "Arrange couscous and cauliflower in a bowl.", "Add hummus, lemon juice and parsley."]
},
{
  id: 977,
  name: "Avocado White Bean Tomato Toast",
  category: "Lunch",
  time: "10 min",
  emoji: "🥑",
  description: "Whole grain toast topped with mashed avocado, white beans and fresh tomato.",
  ingredients: ["2 slices whole grain bread", "1/2 ripe avocado", "1/3 cup cooked white beans", "1 small tomato, chopped", "1 tsp lemon juice", "1 tbsp chopped coriander", "Black pepper to taste"],
  instructions: ["Toast the bread until crisp.", "Mash avocado with lemon juice and black pepper.", "Gently mash half of the white beans.", "Spread avocado over each toast slice.", "Add the beans and chopped tomato.", "Finish with coriander and serve."]
},
{
  id: 978,
  name: "Lemon Dill Paneer Barley Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🍋",
  description: "A refreshing barley salad with grilled paneer, cucumber and dill dressing.",
  ingredients: ["1/2 cup cooked barley", "1/3 cup paneer cubes", "1/4 cup chopped cucumber", "2 tbsp chopped tomato", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped dill", "Salt and pepper to taste"],
  instructions: ["Cook barley according to the packet instructions and cool.", "Lightly grill paneer cubes in a pan.", "Combine barley, cucumber and tomato.", "Mix lemon juice, olive oil, dill, salt and pepper.", "Add the dressing and toss.", "Top with grilled paneer and serve."]
},
{
  id: 979,
  name: "Sweet Potato Black Bean Enchilada Bake",
  category: "Dinner",
  time: "35 min",
  emoji: "🍠",
  description: "A comforting oven-baked dish with sweet potato, black beans and tomato sauce.",
  ingredients: ["1 cup diced sweet potato", "1/2 cup cooked black beans", "1/2 cup tomato enchilada sauce", "1/4 cup chopped capsicum", "1/4 cup grated cheese", "1/4 tsp cumin powder", "1 tsp olive oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cook sweet potato until just tender.", "Mix sweet potato, black beans, capsicum and cumin.", "Spread some sauce in a baking dish.", "Add the vegetable mixture and cover with remaining sauce.", "Sprinkle cheese on top and bake until bubbling."]
},
{
  id: 980,
  name: "Creamy Spinach Pea Ricotta Gnocchi",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Tender gnocchi tossed with spinach, peas and a light ricotta sauce.",
  ingredients: ["1 cup potato gnocchi", "1/2 cup chopped spinach", "1/4 cup cooked peas", "1/4 cup ricotta cheese", "1 small garlic clove, minced", "2 tbsp milk", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Cook gnocchi according to the packet instructions.", "Heat olive oil and gently sauté garlic.", "Add spinach and peas and cook until the spinach wilts.", "Stir ricotta and milk together to make a smooth sauce.", "Add the sauce and cooked gnocchi to the pan.", "Toss gently, season with pepper and serve."]
},
{
  id: 981,
  name: "Tomato Lentil Coconut Vegetable Stew",
  category: "Dinner",
  time: "30 min",
  emoji: "🥣",
  description: "A hearty one-pot stew with lentils, vegetables and creamy coconut milk.",
  ingredients: ["1/2 cup cooked red lentils", "1 small tomato, chopped", "1/4 cup diced carrots", "1/4 cup chopped zucchini", "1/2 cup coconut milk", "1/2 tsp ginger paste", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a saucepan and sauté ginger paste.", "Add tomato and turmeric and cook until soft.", "Add carrots, zucchini and a little water.", "Simmer until the vegetables are tender.", "Stir in cooked lentils and coconut milk.", "Cook gently for a few minutes and serve warm."]
},
{
  id: 982,
  name: "Baked Zucchini White Bean Parmesan Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🥒",
  description: "Small baked bites combining grated zucchini, white beans and Parmesan.",
  ingredients: ["1/2 cup grated zucchini", "1/2 cup cooked white beans", "2 tbsp breadcrumbs", "2 tbsp grated Parmesan", "1 tbsp chickpea flour", "1/4 tsp garlic powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Squeeze excess moisture from the grated zucchini.", "Mash the white beans in a bowl.", "Add zucchini, breadcrumbs, Parmesan, chickpea flour and seasonings.", "Shape into small bites and place on a lined baking tray.", "Brush lightly with oil and bake until golden, turning once."]
},
{
  id: 983,
  name: "Crispy Baked Paprika Sweet Potato Coins",
  category: "Snack",
  time: "25 min",
  emoji: "🍠",
  description: "Oven-roasted sweet potato rounds seasoned with paprika and herbs.",
  ingredients: ["1 medium sweet potato", "1 tsp olive oil", "1/2 tsp paprika", "1/4 tsp dried oregano", "1 tbsp chopped parsley", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Wash the sweet potato and slice into even rounds.", "Toss with olive oil, paprika, oregano and salt.", "Arrange in a single layer on a lined baking tray.", "Bake until tender and lightly crisp, turning halfway.", "Sprinkle with parsley before serving."]
},
{
  id: 984,
  name: "Peach Raspberry Vanilla Yogurt Parfait",
  category: "Snack",
  time: "5 min",
  emoji: "🍑",
  description: "A colourful layered yogurt parfait with juicy peaches, raspberries and crunchy oats.",
  ingredients: ["3/4 cup plain yogurt", "1/4 cup diced peach", "1/4 cup raspberries", "2 tbsp rolled oats", "1 tbsp chopped walnuts", "1/4 tsp vanilla extract", "1 tsp honey"],
  instructions: ["Mix yogurt with vanilla and honey.", "Spoon half the yogurt into a serving glass.", "Add a layer of peaches and raspberries.", "Add the remaining yogurt.", "Top with oats and chopped walnuts.", "Serve immediately or chill briefly."]
},
{
  id: 985,
  name: "Methi Carrot Paneer Breakfast Cheela",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Savoury chickpea flour pancakes filled with fresh fenugreek, carrot and paneer.",
  ingredients: ["1/2 cup chickpea flour", "1/4 cup crumbled paneer", "2 tbsp chopped fresh methi", "1/4 cup grated carrot", "1/4 tsp turmeric", "1/4 tsp cumin powder", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix chickpea flour, turmeric, cumin and salt.", "Add water gradually to make a smooth batter.", "Stir in methi and grated carrot.", "Heat a lightly oiled pan and spread a ladle of batter.", "Sprinkle paneer over the top.", "Cook both sides until golden and cooked through."]
},
{
  id: 986,
  name: "Chocolate Cherry Breakfast Oat Bowl",
  category: "Breakfast",
  time: "10 min",
  emoji: "🍒",
  description: "Warm chocolate oats topped with cherries and crunchy almonds.",
  ingredients: ["1/2 cup rolled oats", "3/4 cup milk", "1 tsp cocoa powder", "1/4 cup pitted chopped cherries", "1 tbsp chopped almonds", "1 tsp honey", "1/4 tsp vanilla extract"],
  instructions: ["Combine oats, milk and cocoa powder in a saucepan.", "Cook over medium-low heat until creamy.", "Stir in honey and vanilla.", "Transfer to a bowl.", "Top with cherries and chopped almonds."]
},
{
  id: 987,
  name: "Cottage Cheese Cucumber Breakfast Pockets",
  category: "Breakfast",
  time: "10 min",
  emoji: "🥪",
  description: "Fresh whole wheat pockets filled with cottage cheese, cucumber and herbs.",
  ingredients: ["1 whole wheat pita", "1/2 cup cottage cheese", "1/4 cup chopped cucumber", "1 tbsp chopped mint", "1 tsp lemon juice", "1/4 tsp black pepper", "A pinch of salt"],
  instructions: ["Mix cottage cheese, cucumber and mint.", "Add lemon juice, pepper and salt.", "Warm the pita slightly and cut it open.", "Fill the pocket with the cottage cheese mixture.", "Serve fresh."]
},
{
  id: 988,
  name: "Roasted Eggplant Chickpea Couscous Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🍆",
  description: "A Mediterranean-inspired salad with roasted eggplant, chickpeas and fluffy couscous.",
  ingredients: ["1/2 cup cooked couscous", "1/2 cup diced eggplant", "1/3 cup cooked chickpeas", "2 tbsp chopped tomato", "1 tbsp lemon juice", "1 tsp olive oil", "1 tbsp chopped parsley", "1/4 tsp cumin powder", "Salt to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss eggplant with olive oil, cumin and salt.", "Roast until soft and lightly browned.", "Prepare couscous according to the packet instructions.", "Combine couscous, chickpeas, tomato and roasted eggplant.", "Add lemon juice and parsley, then toss."]
},
{
  id: 989,
  name: "Creamy Avocado Broccoli Pasta Salad",
  category: "Lunch",
  time: "20 min",
  emoji: "🥑",
  description: "A chilled pasta salad with tender broccoli and a smooth avocado dressing.",
  ingredients: ["3/4 cup cooked pasta", "1/2 cup steamed broccoli", "1/2 ripe avocado", "1 tbsp lemon juice", "1 tbsp plain yogurt", "1 tbsp chopped basil", "1 tbsp sweet corn", "Salt and pepper to taste"],
  instructions: ["Cook pasta according to the packet instructions and cool.", "Mash avocado with lemon juice and yogurt.", "Add basil, salt and pepper to the dressing.", "Combine pasta, broccoli and sweet corn.", "Fold in the avocado dressing.", "Serve chilled or at room temperature."]
},
{
  id: 990,
  name: "Paneer Beetroot Mint Grain Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🥗",
  description: "A colourful grain bowl with beetroot, paneer and refreshing mint yogurt.",
  ingredients: ["1/2 cup cooked quinoa", "1/3 cup paneer cubes", "1/2 cup cooked beetroot cubes", "2 tbsp plain yogurt", "1 tbsp chopped mint", "1 tsp lemon juice", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Cook quinoa according to the packet instructions.", "Lightly sauté paneer in olive oil.", "Mix yogurt, mint, lemon juice and black pepper.", "Place quinoa and beetroot in a serving bowl.", "Add the paneer cubes.", "Drizzle with mint yogurt and serve."]
},
{
  id: 991,
  name: "Roasted Red Pepper White Bean Pasta",
  category: "Dinner",
  time: "25 min",
  emoji: "🍝",
  description: "Pasta coated in a smooth roasted red pepper and white bean sauce.",
  ingredients: ["1 cup cooked pasta", "1/2 cup roasted red bell pepper", "1/3 cup cooked white beans", "1 small garlic clove", "2 tbsp milk", "1 tbsp grated Parmesan", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Blend roasted pepper, white beans, garlic and milk until smooth.", "Heat olive oil in a pan.", "Add the blended sauce and warm gently.", "Stir in Parmesan and black pepper.", "Add cooked pasta and toss until coated.", "Serve warm."]
},
{
  id: 992,
  name: "Vegetable Tofu Coconut Noodle Soup",
  category: "Dinner",
  time: "25 min",
  emoji: "🍜",
  description: "A comforting noodle soup with tofu, vegetables and a mild coconut broth.",
  ingredients: ["1 portion rice noodles", "1/2 cup firm tofu cubes", "1/4 cup sliced carrots", "1/4 cup chopped mushrooms", "1/2 cup coconut milk", "1 cup vegetable stock", "1/2 tsp grated ginger", "1 tsp soy sauce"],
  instructions: ["Prepare rice noodles according to the packet instructions.", "Heat a saucepan and sauté ginger briefly.", "Add vegetable stock, carrots and mushrooms.", "Simmer until the vegetables are tender.", "Stir in coconut milk, tofu and soy sauce.", "Add the noodles and warm gently before serving."]
},
{
  id: 993,
  name: "Spinach Ricotta Stuffed Portobello Mushrooms",
  category: "Dinner",
  time: "30 min",
  emoji: "🍄",
  description: "Large mushrooms baked with a creamy spinach and ricotta filling.",
  ingredients: ["2 large portobello mushrooms", "1/3 cup ricotta cheese", "1/2 cup chopped spinach", "1 tbsp grated Parmesan", "1 small garlic clove, minced", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Remove the mushroom stems and gently clean the caps.", "Heat olive oil and sauté garlic and spinach until wilted.", "Mix spinach with ricotta, Parmesan and black pepper.", "Fill each mushroom cap with the mixture.", "Bake until the mushrooms are tender and the filling is hot."]
},
{
  id: 994,
  name: "Baked Sweet Corn Potato Cheese Nuggets",
  category: "Snack",
  time: "25 min",
  emoji: "🌽",
  description: "Golden oven-baked nuggets made with mashed potato, sweet corn and cheese.",
  ingredients: ["1/2 cup mashed potato", "1/3 cup sweet corn", "1/4 cup grated cheddar", "2 tbsp breadcrumbs", "1 tbsp chickpea flour", "1/4 tsp paprika", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Mash the sweet corn lightly.", "Combine potato, corn, cheese, breadcrumbs and chickpea flour.", "Add paprika and salt, then mix well.", "Shape into small nuggets and place on a lined tray.", "Brush lightly with oil and bake until golden, turning once."]
},
{
  id: 995,
  name: "Crispy Baked Rosemary Chickpea Crackers",
  category: "Snack",
  time: "25 min",
  emoji: "🥨",
  description: "Thin savoury crackers made with chickpea flour, rosemary and sesame seeds.",
  ingredients: ["1/2 cup chickpea flour", "1 tbsp sesame seeds", "1/2 tsp dried rosemary", "1 tbsp olive oil", "1/4 tsp garlic powder", "Water as needed", "Salt to taste"],
  instructions: ["Preheat the oven to 180°C.", "Mix chickpea flour, sesame seeds, rosemary, garlic powder and salt.", "Add olive oil and enough water to form a firm dough.", "Roll the dough thinly between two sheets of baking paper.", "Cut into small cracker shapes and transfer to a lined tray.", "Bake until crisp and allow to cool before serving."]
},
{
  id: 996,
  name: "Watermelon Lime Coconut Yogurt Cups",
  category: "Snack",
  time: "5 min",
  emoji: "🍉",
  description: "Refreshing yogurt cups with juicy watermelon, lime and toasted coconut.",
  ingredients: ["3/4 cup plain yogurt", "1/2 cup diced seedless watermelon", "1 tsp lime juice", "1 tbsp toasted coconut", "1 tbsp chopped pistachios", "1 tsp honey"],
  instructions: ["Mix yogurt with lime juice and honey.", "Spoon into serving cups.", "Add diced watermelon.", "Sprinkle with toasted coconut and pistachios.", "Serve chilled."]
},
{
  id: 997,
  name: "Masala Vegetable Paneer Breakfast Dosa",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "A crisp dosa filled with spiced paneer, carrots and green peas.",
  ingredients: ["1 cup dosa batter", "1/3 cup crumbled paneer", "2 tbsp grated carrot", "2 tbsp cooked peas", "1 tbsp chopped onion", "1/4 tsp turmeric", "1/4 tsp cumin seeds", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and add cumin seeds.", "Add onion, carrot and peas and sauté briefly.", "Stir in paneer, turmeric and salt.", "Spread dosa batter into a thin circle on a hot pan.", "Cook until the base is crisp.", "Add the paneer filling, fold and serve."]
},
{
  id: 998,
  name: "Apple Cinnamon Almond Breakfast Millet",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍎",
  description: "Warm millet porridge cooked with apples, cinnamon and crunchy almonds.",
  ingredients: ["1/2 cup cooked millet", "1/2 cup milk", "1/2 apple, finely chopped", "1 tbsp chopped almonds", "1/2 tsp cinnamon powder", "1 tsp honey", "1/4 tsp vanilla extract"],
  instructions: ["Add cooked millet and milk to a saucepan.", "Stir in chopped apple and cinnamon.", "Cook gently until creamy and the apple softens.", "Add honey and vanilla.", "Transfer to a bowl and top with almonds."]
},
{
  id: 999,
  name: "Savory Pumpkin Spinach Breakfast Pancakes",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥞",
  description: "Soft savoury pancakes made with pumpkin puree, spinach and chickpea flour.",
  ingredients: ["1/2 cup chickpea flour", "1/4 cup pumpkin puree", "1/4 cup chopped spinach", "1/4 tsp cumin powder", "1/4 tsp turmeric", "Water as needed", "1 tsp oil", "Salt to taste"],
  instructions: ["Mix chickpea flour, pumpkin puree, cumin, turmeric and salt.", "Add water gradually to make a thick pancake batter.", "Fold in chopped spinach.", "Heat a lightly oiled pan.", "Pour small portions of batter and spread gently.", "Cook both sides until golden and cooked through."]
},
{
  id: 1000,
  name: "Mediterranean Roasted Pepper Chickpea Wrap",
  category: "Lunch",
  time: "15 min",
  emoji: "🌯",
  description: "A colourful wrap with roasted peppers, chickpeas and lemon tahini dressing.",
  ingredients: ["1 whole wheat tortilla", "1/2 cup cooked chickpeas", "1/3 cup roasted red pepper strips", "1/4 cup chopped cucumber", "1 tbsp tahini", "1 tbsp lemon juice", "1 tbsp chopped parsley", "Water as needed"],
  instructions: ["Mash half the chickpeas lightly.", "Mix tahini with lemon juice and a little water to make a dressing.", "Warm the tortilla.", "Arrange chickpeas, roasted peppers and cucumber over it.", "Add parsley and drizzle with tahini dressing.", "Roll tightly and serve."]
},
{
  id: 1001,
  name: "Creamy Lemon Zucchini White Bean Soup",
  category: "Lunch",
  time: "25 min",
  emoji: "🥣",
  description: "A smooth and comforting soup with zucchini, white beans and fresh lemon.",
  ingredients: ["1 medium zucchini, chopped", "1/2 cup cooked white beans", "1 tbsp chopped onion", "1 small garlic clove", "1 cup vegetable stock", "2 tbsp milk", "1 tbsp lemon juice", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a saucepan.", "Sauté onion and garlic until fragrant.", "Add zucchini and vegetable stock.", "Simmer until the zucchini is tender.", "Add white beans and cook for a few more minutes.", "Blend until smooth, stir in milk and lemon juice, and season to taste."]
},
{
  id: 1002,
  name: "Crispy Tofu Avocado Sesame Rice Bowl",
  category: "Lunch",
  time: "20 min",
  emoji: "🍚",
  description: "A balanced rice bowl with golden tofu, creamy avocado and sesame dressing.",
  ingredients: ["1/2 cup cooked brown rice", "1/2 cup firm tofu cubes", "1/4 avocado, sliced", "1/4 cup shredded carrot", "1 tsp soy sauce", "1 tsp sesame seeds", "1 tsp sesame oil", "1 tsp lime juice"],
  instructions: ["Pat tofu dry and cut into cubes.", "Heat sesame oil in a pan and cook tofu until golden.", "Add soy sauce and toss briefly.", "Place cooked rice in a bowl.", "Arrange tofu, avocado and carrot over the rice.", "Finish with lime juice and sesame seeds."]
},
{
  id: 1003,
  name: "Creamy Pumpkin Chickpea Spinach Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🎃",
  description: "A mild curry with pumpkin, chickpeas and spinach in a creamy tomato gravy.",
  ingredients: ["1 cup pumpkin cubes", "1/2 cup cooked chickpeas", "1/2 cup chopped spinach", "1 small tomato, chopped", "1/4 cup coconut milk", "1/2 tsp ginger paste", "1/4 tsp cumin powder", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Heat oil in a pan and sauté ginger paste.", "Add tomato, cumin and turmeric and cook until soft.", "Add pumpkin and a little water.", "Cover and cook until the pumpkin is tender.", "Stir in chickpeas, spinach and coconut milk.", "Simmer gently until the spinach wilts and serve."]
},
{
  id: 1004,
  name: "Herbed Mushroom Paneer Stuffed Zucchini",
  category: "Dinner",
  time: "30 min",
  emoji: "🥒",
  description: "Zucchini boats filled with mushrooms, paneer and fragrant herbs.",
  ingredients: ["2 small zucchini", "1/3 cup crumbled paneer", "1/3 cup chopped mushrooms", "2 tbsp chopped tomato", "1 tbsp grated cheese", "1 tbsp chopped parsley", "1 tsp olive oil", "Black pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Cut zucchini lengthwise and scoop out the centres.", "Chop the scooped zucchini flesh.", "Heat olive oil and cook mushrooms, tomato and zucchini flesh.", "Mix in paneer, parsley and black pepper.", "Fill the zucchini halves, top with cheese and bake until tender."]
},
{
  id: 1005,
  name: "Lemon Basil Broccoli Pea Risotto",
  category: "Dinner",
  time: "30 min",
  emoji: "🍋",
  description: "Creamy rice cooked with broccoli, green peas, basil and a hint of lemon.",
  ingredients: ["1/2 cup arborio rice", "1/2 cup chopped broccoli", "1/4 cup green peas", "2 cups warm vegetable stock", "1 tbsp grated Parmesan", "1 tsp olive oil", "1 tbsp chopped basil", "1 tsp lemon zest", "Salt and pepper to taste"],
  instructions: ["Heat olive oil in a saucepan and add the rice.", "Stir for a minute until lightly coated.", "Add warm vegetable stock a little at a time, stirring regularly.", "When the rice is partly cooked, add broccoli and peas.", "Continue adding stock until the rice is creamy and tender.", "Stir in Parmesan, basil and lemon zest before serving."]
},
{
  id: 1006,
  name: "Baked Carrot Paneer Sesame Patties",
  category: "Snack",
  time: "25 min",
  emoji: "🥕",
  description: "Golden baked patties made with grated carrots, paneer and sesame seeds.",
  ingredients: ["1/2 cup grated carrot", "1/3 cup crumbled paneer", "2 tbsp breadcrumbs", "1 tbsp chickpea flour", "1 tbsp sesame seeds", "1/4 tsp cumin powder", "1 tsp oil", "Salt to taste"],
  instructions: ["Preheat the oven to 190°C.", "Squeeze excess moisture from the grated carrot.", "Mix carrot, paneer, breadcrumbs and chickpea flour.", "Add sesame seeds, cumin and salt.", "Shape into small flat patties.", "Brush lightly with oil and bake until golden, turning once."]
},
{
  id: 1007,
  name: "Crispy Baked Herb Polenta Chickpea Bites",
  category: "Snack",
  time: "25 min",
  emoji: "🌿",
  description: "Crunchy-edged polenta bites seasoned with herbs and served with a simple dip.",
  ingredients: ["1/2 cup cooked firm polenta", "1/3 cup cooked chickpeas", "2 tbsp grated Parmesan", "1/4 tsp dried oregano", "1/4 tsp garlic powder", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 200°C.", "Mash chickpeas in a bowl.", "Mix in cooked polenta, Parmesan and seasonings.", "Shape into small bite-sized pieces.", "Arrange on a lined baking tray and brush with olive oil.", "Bake until the edges are crisp and golden."]
},
{
  id: 1008,
  name: "Kiwi Strawberry Lime Yogurt Parfait",
  category: "Snack",
  time: "5 min",
  emoji: "🥝",
  description: "A refreshing fruit parfait layered with yogurt, kiwi and strawberries.",
  ingredients: ["3/4 cup plain yogurt", "1 kiwi, peeled and diced", "1/4 cup chopped strawberries", "2 tbsp rolled oats", "1 tbsp chopped cashews", "1 tsp honey", "A little lime zest"],
  instructions: ["Mix yogurt with honey and a little lime zest.", "Spoon half the yogurt into a serving glass.", "Add a layer of kiwi and strawberries.", "Add the remaining yogurt.", "Top with oats and chopped cashews.", "Serve chilled."]
},
{
  id: 1009,
  name: "Vegetable Moong Dal Breakfast Appe",
  category: "Breakfast",
  time: "20 min",
  emoji: "🥘",
  description: "Soft, savoury mini pancakes made with moong dal batter and colourful vegetables.",
  ingredients: ["1/2 cup soaked yellow moong dal", "2 tbsp grated carrot", "2 tbsp chopped capsicum", "1 tbsp chopped coriander", "1/4 tsp cumin seeds", "1/4 tsp turmeric", "1/4 tsp baking soda", "1 tsp oil", "Salt to taste"],
  instructions: ["Drain the soaked moong dal and blend with a little water into a smooth batter.", "Mix in carrot, capsicum, coriander, cumin, turmeric and salt.", "Add baking soda just before cooking.", "Heat an appe pan and lightly grease the moulds.", "Pour batter into each mould.", "Cook covered, turning once, until golden and cooked through."]
},
{
  id: 1010,
  name: "Pear Cardamom Breakfast Quinoa",
  category: "Breakfast",
  time: "15 min",
  emoji: "🍐",
  description: "A gently spiced quinoa breakfast bowl with sweet pear and toasted walnuts.",
  ingredients: ["1/2 cup cooked quinoa", "1/2 cup milk", "1/2 pear, diced", "1 tbsp chopped walnuts", "1/4 tsp cardamom powder", "1 tsp honey", "1 tbsp raisins"],
  instructions: ["Add cooked quinoa and milk to a saucepan.", "Stir in diced pear and cardamom.", "Cook gently until warm and creamy.", "Add honey and raisins.", "Serve topped with chopped walnuts."]
},
{
  id: 1011,
  name: "Herbed Potato Spinach Breakfast Frittata",
  category: "Breakfast",
  time: "20 min",
  emoji: "🍳",
  description: "A simple vegetarian baked frittata with potatoes, spinach and herbs.",
  ingredients: ["2 eggs", "1/2 cup cooked diced potato", "1/2 cup chopped spinach", "2 tbsp grated cheese", "1 tbsp chopped onion", "1/4 tsp dried oregano", "1 tsp olive oil", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 180°C.", "Heat olive oil in an oven-safe pan and sauté onion.", "Add spinach and cook until wilted.", "Stir in cooked potato.", "Beat eggs with oregano, salt and pepper, then pour into the pan.", "Sprinkle cheese on top and bake until the eggs are fully set."]
},
{
  id: 1012,
  name: "Roasted Sweet Corn Avocado Pita",
  category: "Lunch",
  time: "15 min",
  emoji: "🌽",
  description: "A fresh pita pocket filled with sweet corn, avocado and crunchy vegetables.",
  ingredients: ["1 whole wheat pita", "1/2 avocado", "1/3 cup cooked sweet corn", "1/4 cup chopped cucumber", "2 tbsp chopped tomato", "1 tsp lime juice", "1 tbsp chopped coriander", "Black pepper to taste"],
  instructions: ["Mash avocado with lime juice and black pepper.", "Mix sweet corn, cucumber and tomato.", "Warm the pita slightly and open the pocket.", "Spread mashed avocado inside.", "Add the vegetable mixture and coriander.", "Serve immediately."]
},
{
  id: 1013,
  name: "Warm Barley Chickpea Roasted Carrot Salad",
  category: "Lunch",
  time: "25 min",
  emoji: "🥕",
  description: "A hearty warm salad with nutty barley, roasted carrots and chickpeas.",
  ingredients: ["1/2 cup cooked barley", "1/2 cup cooked chickpeas", "1/2 cup carrot sticks", "1 tbsp lemon juice", "1 tsp olive oil", "1/4 tsp cumin powder", "1 tbsp chopped parsley", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 200°C.", "Toss carrot sticks with olive oil, cumin and salt.", "Roast until tender and lightly browned.", "Combine cooked barley and chickpeas in a bowl.", "Add the roasted carrots and lemon juice.", "Finish with parsley and black pepper."]
},
{
  id: 1014,
  name: "Creamy Carrot Pea Cottage Cheese Sandwich",
  category: "Lunch",
  time: "10 min",
  emoji: "🥪",
  description: "A soft sandwich filling made with cottage cheese, carrots and green peas.",
  ingredients: ["2 slices whole wheat bread", "1/3 cup cottage cheese", "1/4 cup grated carrot", "1/4 cup cooked peas", "1 tbsp plain yogurt", "1/4 tsp black pepper", "1 tbsp chopped coriander"],
  instructions: ["Mash the peas lightly in a bowl.", "Mix cottage cheese, carrot, peas and yogurt.", "Add black pepper and chopped coriander.", "Spread the mixture evenly over one bread slice.", "Cover with the second slice and cut in half.", "Serve fresh or lightly toast."]
},
{
  id: 1015,
  name: "Paneer Green Pea Cashew Curry",
  category: "Dinner",
  time: "30 min",
  emoji: "🍛",
  description: "Paneer and green peas simmered in a mild, creamy cashew tomato gravy.",
  ingredients: ["1/2 cup paneer cubes", "1/2 cup green peas", "1 small tomato, chopped", "2 tbsp soaked cashews", "1/2 tsp ginger paste", "1/4 tsp cumin powder", "1/4 tsp turmeric", "1 tsp oil", "Salt to taste"],
  instructions: ["Blend soaked cashews with a little water until smooth.", "Heat oil in a pan and sauté ginger paste.", "Add tomato, cumin and turmeric and cook until soft.", "Stir in the cashew paste and a little water.", "Add peas and simmer until tender.", "Add paneer and cook gently for a few minutes."]
},
{
  id: 1016,
  name: "Lemon Herb Mushroom Lentil Pilaf",
  category: "Dinner",
  time: "30 min",
  emoji: "🍚",
  description: "A fragrant rice pilaf with mushrooms, lentils, herbs and fresh lemon.",
  ingredients: ["1/2 cup basmati rice", "1/3 cup cooked brown lentils", "1/2 cup sliced mushrooms", "1 tbsp chopped onion", "1 small garlic clove, minced", "1 cup vegetable stock", "1 tsp olive oil", "1 tsp lemon juice", "1 tbsp chopped parsley"],
  instructions: ["Rinse the rice and drain well.", "Heat olive oil in a saucepan and sauté onion and garlic.", "Add mushrooms and cook until softened.", "Stir in rice and vegetable stock.", "Cover and cook until the rice is tender and liquid is absorbed.", "Fold in cooked lentils, lemon juice and parsley."]
},
{
  id: 1017,
  name: "Creamy Cauliflower White Bean Pasta Bake",
  category: "Dinner",
  time: "35 min",
  emoji: "🧀",
  description: "A comforting pasta bake with a smooth cauliflower and white bean sauce.",
  ingredients: ["1 cup cooked pasta", "1 cup steamed cauliflower", "1/3 cup cooked white beans", "1/4 cup milk", "2 tbsp grated mozzarella", "1 small garlic clove", "1/4 tsp dried oregano", "Black pepper to taste"],
  instructions: ["Preheat the oven to 190°C.", "Blend cauliflower, white beans, milk and garlic until smooth.", "Season the sauce with oregano and black pepper.", "Mix the sauce with cooked pasta.", "Transfer to a lightly greased baking dish.", "Sprinkle mozzarella over the top and bake until lightly golden."]
},
{
  id: 1018,
  name: "Baked Spinach Corn Cottage Cheese Cups",
  category: "Snack",
  time: "25 min",
  emoji: "🧁",
  description: "Small savoury baked cups filled with spinach, sweet corn and cottage cheese.",
  ingredients: ["1/2 cup cottage cheese", "1/3 cup chopped spinach", "1/4 cup sweet corn", "1 egg", "2 tbsp grated cheese", "1 tbsp chickpea flour", "1/4 tsp garlic powder", "Salt and pepper to taste"],
  instructions: ["Preheat the oven to 180°C.", "Whisk the egg in a bowl.", "Add cottage cheese, spinach, corn, grated cheese and chickpea flour.", "Season with garlic powder, salt and pepper.", "Divide the mixture into lightly greased muffin cups.", "Bake until firm and lightly golden."]
},
{
  id: 1019,
  name: "Crispy Baked Oregano Pita Chips",
  category: "Snack",
  time: "15 min",
  emoji: "🥙",
  description: "Crunchy homemade pita chips seasoned with oregano and garlic.",
  ingredients: ["1 whole wheat pita", "1 tsp olive oil", "1/4 tsp garlic powder", "1/2 tsp dried oregano", "1/4 tsp paprika", "A pinch of salt"],
  instructions: ["Preheat the oven to 180°C.", "Cut the pita into small triangles.", "Mix olive oil, garlic powder, oregano, paprika and salt.", "Brush the mixture lightly over the pita pieces.", "Arrange in a single layer on a baking tray.", "Bake until crisp, then cool before serving."]
},
{
  id: 1020,
  name: "Plum Honey Almond Yogurt Bowl",
  category: "Snack",
  time: "5 min",
  emoji: "🍑",
  description: "Creamy yogurt topped with fresh plums, almonds and a light honey drizzle.",
  ingredients: ["3/4 cup plain yogurt", "1 fresh plum, sliced", "1 tbsp chopped almonds", "1 tbsp rolled oats", "1 tsp honey", "1/4 tsp cinnamon powder"],
  instructions: ["Spoon yogurt into a serving bowl.", "Arrange plum slices over the yogurt.", "Sprinkle with almonds and rolled oats.", "Add cinnamon and drizzle with honey.", "Serve chilled."]
},

];

const categories = [
  "All",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
];

function MealIdeas() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedMeal, setSelectedMeal] = useState(null);

  const filteredMeals = useMemo(() => {
    const term = search.trim().toLowerCase();

    return mealIdeas.filter((meal) => {
      const matchesSearch =
        meal.name.toLowerCase().includes(term) ||
        meal.description.toLowerCase().includes(term) ||
        meal.ingredients.some((ingredient) =>
          ingredient.toLowerCase().includes(term)
        );

      const matchesCategory =
        category === "All" || meal.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <section className="meal-ideas">
];
      {/* Heading */}
      <div className="meal-ideas-heading">
        <span className="meal-ideas-icon">🍽️</span>

        <div>
          <span className="meal-ideas-eyebrow">
            FIND YOUR NEXT MEAL
          </span>

          <h2>Meal Ideas</h2>

          <p>
            Explore simple meal suggestions, ingredients, and
            preparation steps.
          </p>
        </div>
      </div>

      {/* Search and Category Filters */}
      <div className="meal-ideas-filters">

        <label className="meal-ideas-search">
          <span>🔍</span>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search meals or ingredients..."
            aria-label="Search meals or ingredients"
          />
        </label>

        <label className="meal-ideas-category">
          Meal Category

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

      </div>

      {/* Results Count */}
      <div className="meal-ideas-count">
        <p>
          Showing <strong>{filteredMeals.length}</strong> meals
        </p>
      </div>

      {/* Meal Cards */}
      <div className="meal-ideas-grid">

        {filteredMeals.length > 0 ? (
          filteredMeals.map((meal) => (
            <article className="meal-card" key={meal.id}>

              <div className="meal-card-emoji">
                {meal.emoji}
              </div>

              <div className="meal-card-content">

                <span className="meal-card-category">
                  {meal.category}
                </span>

                <h3>{meal.name}</h3>

                <p>{meal.description}</p>

                <div className="meal-card-time">
                  <span>⏱️</span>

                  <span>
                    {typeof meal.time === "number"
                      ? `${meal.time} min`
                      : meal.time}
                  </span>
                </div>

                <button
                  className="meal-view-button"
                  onClick={() => setSelectedMeal(meal)}
                >
                  View Recipe →
                </button>

              </div>
            </article>
          ))
        ) : (
          <div className="meal-no-results">

            <span>🔎</span>

            <h3>No meals found</h3>

            <p>
              Try another search term or select a different category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear Filters
            </button>

          </div>
        )}

      </div>

      {/* Recipe Details Modal */}
      {selectedMeal && (
        <div
          className="meal-modal-overlay"
          onClick={() => setSelectedMeal(null)}
        >

          <div
            className="meal-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="meal-modal-close"
              onClick={() => setSelectedMeal(null)}
              aria-label="Close recipe"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="meal-modal-header">

              <span className="meal-modal-emoji">
                {selectedMeal.emoji}
              </span>

              <span className="meal-card-category">
                {selectedMeal.category}
              </span>

              <h2>{selectedMeal.name}</h2>

              <p>{selectedMeal.description}</p>

              <div className="meal-card-time">
                ⏱️{" "}
                {typeof selectedMeal.time === "number"
                  ? `${selectedMeal.time} min`
                  : selectedMeal.time}
              </div>

            </div>

            {/* Ingredients */}
            <div className="meal-modal-section">

              <h3>🥗 Ingredients</h3>

              <ul>
                {selectedMeal.ingredients.map((ingredient, index) => (
                  <li key={index}>
                    {ingredient}
                  </li>
                ))}
              </ul>

            </div>

            {/* Preparation Instructions */}
            <div className="meal-modal-section">

              <h3>👩‍🍳 Preparation Steps</h3>

              <ol>
                {selectedMeal.instructions.map((instruction, index) => (
                  <li key={index}>
                    {instruction}
                  </li>
                ))}
              </ol>

            </div>

            <button
              className="meal-modal-done"
              onClick={() => setSelectedMeal(null)}
            >
              Done
            </button>

          </div>
        </div>
      )}

    </section>
  );
}

export default MealIdeas;

