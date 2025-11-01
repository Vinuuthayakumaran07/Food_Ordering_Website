export interface FoodCategory {
  id: string;
  name: string;
  icon: string;
  description?: string;
  popularItems?: string[];
}

export const foodCategories: FoodCategory[] = [
  {
    id: "pizza",
    name: "Pizza",
    icon: "🍕",
    description: "Delicious hand-tossed pizzas with various toppings",
    popularItems: ["Margherita", "Pepperoni", "Hawaiian", "Vegetarian"]
  },
  {
    id: "burger",
    name: "Burger",
    icon: "🍔",
    description: "Juicy burgers with premium ingredients",
    popularItems: ["Cheeseburger", "Bacon Burger", "Chicken Burger", "Veggie Burger"]
  },
  {
    id: "sushi",
    name: "Sushi",
    icon: "🍣",
    description: "Fresh and authentic Japanese sushi",
    popularItems: ["California Roll", "Salmon Nigiri", "Tuna Sashimi", "Dragon Roll"]
  },
  {
    id: "pasta",
    name: "Pasta",
    icon: "🍝",
    description: "Italian pasta dishes with homemade sauces",
    popularItems: ["Spaghetti Carbonara", "Fettuccine Alfredo", "Penne Arrabbiata", "Lasagna"]
  },
  {
    id: "salad",
    name: "Salad",
    icon: "🥗",
    description: "Fresh and healthy salad options",
    popularItems: ["Caesar Salad", "Greek Salad", "Caprese Salad", "Quinoa Salad"]
  },
  {
    id: "dessert",
    name: "Dessert",
    icon: "🍰",
    description: "Sweet treats to finish your meal",
    popularItems: ["Chocolate Cake", "Cheesecake", "Tiramisu", "Ice Cream Sundae"]
  },
  {
    id: "bbq",
    name: "BBQ",
    icon: "🍖",
    description: "Smoky and flavorful barbecue dishes",
    popularItems: ["Ribs", "Pulled Pork", "Brisket", "Grilled Chicken"]
  },
  {
    id: "vegan",
    name: "Vegan",
    icon: "🌱",
    description: "Plant-based delicious options",
    popularItems: ["Vegan Burger", "Buddha Bowl", "Tofu Stir Fry", "Lentil Curry"]
  }
];

export const getCategoryById = (id: string) => {
  return foodCategories.find(category => category.id === id);
};