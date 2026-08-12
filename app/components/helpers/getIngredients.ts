import { useMealPlannerStore } from '@/app/state/useMealPlannerStore';
import { IPv4_ADRESS } from '@/app/utilities/constants';
import { GetIngredientsResponse, Ingredient } from '@/app/utilities/types';

export async function getIngredients(token: string): Promise<void> {
    if (token === null) {
        return;
    }

    try {
        // TODO: get url based on if running locally?
        // need local ip rather than localhost since phone isn't running backend
        const response = await fetch(
            `http://${IPv4_ADRESS}:8080/getIngredients`,
            {
                method: 'GET',
                headers: {
                    Accept: '*/*',
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error('getIngredients response not ok.');
        }

        const getPantryInfoResponse =
            (await response?.json()) as GetIngredientsResponse;

        const ingredientsInDatabase: Ingredient[] = [];
        getPantryInfoResponse?.ingredients?.forEach((ingredient) => {
            ingredientsInDatabase.push({
                name: ingredient.name,
                isStaple: ingredient.isStaple,
                quantity: 0,
                unit: 'C'
            });
        });

        useMealPlannerStore
            .getState()
            .setAllIngredientsInDatabase(ingredientsInDatabase);
    } catch (error) {
        console.warn(`Error in getIngredients: ${error}`);
    }
}
