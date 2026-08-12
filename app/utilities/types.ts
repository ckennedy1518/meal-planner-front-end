export const unitValues = [
    'Tbsp',
    'tsp',
    'C',
    'oz',
    'fl oz',
    'lbs',
    'mL',
    'g'
] as const;
export type Unit = (typeof unitValues)[number];
export type Mode = 'cook' | 'pantry' | 'plan' | 'settings' | null;

export type Recipe = {
    name: string;
    ingredients: Ingredient[];
    instructions: string[];
    datePlanned: Date | null;
    lastMade: Date | null;
};

export type IngredientInDatabase = {
    name: string;
    isStaple: boolean;
};
export type Ingredient = IngredientInDatabase & {
    quantity: number;
    unit: Unit;
};
export type GroceryListIngredient = Ingredient & {
    quantity_purchased: number;
};

export type GroceryList = {
    date: Date;
    ingredients: GroceryListIngredient[];
};
export type GroceryListWrapper = {
    date: string;
    ingredients: GroceryListIngredient[];
};

export type GetPantryInfoResponse = {
    message: string;
    pantry_items: Ingredient[];
};
export type GetGroceryListsResponse = {
    message: string;
    grocery_lists: GroceryListWrapper[];
};
export type GetIngredientsResponse = {
    message: string;
    ingredients: IngredientInDatabase[];
};
