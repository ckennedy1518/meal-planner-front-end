import { useEffect, useState } from 'react';
import { Button } from 'react-native';
import { useIsLoggedIn } from '../hooks/useIsLoggedIn';
import { useMealPlannerStore } from '../state/useMealPlannerStore';
import { RecipeInput } from './RecipeInput';
import { ThemedText } from './ThemedText';

/**
 * this is inside a Parallax scroll view
 * @returns Recipe planning information & options
 */
export function PlanningScreen(): React.JSX.Element {
    const { isChecking, isLoggedIn } = useIsLoggedIn();

    const [isAddingRecipe, setIsAddingRecipe] = useState(false);

    useEffect(() => {
        if (!isChecking && !isLoggedIn) {
            useMealPlannerStore.getState().reset();
        }
    }, [isChecking, isLoggedIn]);

    // TODO: Add recipe (link or image or manual) - maybe start with just manual?
    // TODO: Choose which recipe(s) for which days
    // TODO: Generate shopping list
    //          At moment of generation, give option to add each item
    //          Suggested parts at top?
    // TODO: Add recipe dates to calendar (and grocery shopping time)
    // TODO: (day 2) suggest recipe based on ingredients in pantry

    return (
        <>
            <ThemedText>Planning Screen</ThemedText>
            {isAddingRecipe && (
                <RecipeInput setIsAddingRecipe={setIsAddingRecipe} />
            )}
            <Button
                title="Add Recipe"
                onPress={() => setIsAddingRecipe(true)}
            />
        </>
    );
}
