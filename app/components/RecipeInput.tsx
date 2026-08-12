import { useCallback, useState } from 'react';
import { Button, Modal, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useMealPlannerStore } from '../state/useMealPlannerStore';
import { Ingredient } from '../utilities/types';
import { IngredientInput } from './IngredientInput';
import { InstructionsInput } from './InstructionsInput';
import { ThemedText } from './ThemedText';

interface IRecipeInput {
    setIsAddingRecipe: (isAddingRecipe: boolean) => void;
}

export function RecipeInput(props: IRecipeInput): React.JSX.Element {
    const { setIsAddingRecipe } = props;
    const plannedRecipes = useMealPlannerStore((state) => state.plannedRecipes);
    const [recipeName, setRecipeName] = useState('');
    const [doesRecipeExist, setDoesRecipeExist] = useState(false);
    const [recipeIngredients, setRecipeIngredients] = useState<Ingredient[]>(
        []
    );
    const [recipeInstructions, setRecipeInstructions] = useState<string[]>([]);

    const addRecipe = useCallback(() => {
        const trimmedName = recipeName.trim();
        if (trimmedName === '') {
            return;
        }
        if (plannedRecipes.some((recipe) => recipe.name === trimmedName)) {
            setDoesRecipeExist(true);
            return;
        }

        useMealPlannerStore.getState().addStoredRecipe({
            name: trimmedName,
            ingredients: recipeIngredients,
            instructions: recipeInstructions,
            datePlanned: null,
            lastMade: null
        });
        setIsAddingRecipe(false);
    }, [recipeName, recipeIngredients, recipeInstructions, setIsAddingRecipe]);

    // TODO: styles

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <Modal
                    animationType="slide"
                    transparent={false}
                    visible={true}
                    onRequestClose={() => setIsAddingRecipe(false)}
                >
                    <View style={styles.container}>
                        <ThemedText style={styles.message} type="title">
                            Enter the name of the new recipe:
                        </ThemedText>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Recipe name"
                            value={recipeName}
                            onChangeText={setRecipeName}
                        />
                        <IngredientInput
                            recipeIngredients={recipeIngredients}
                            setRecipeIngredients={setRecipeIngredients}
                        />
                        <InstructionsInput
                            recipeInstructions={recipeInstructions}
                            setRecipeInstructions={setRecipeInstructions}
                        />
                        <Button title="Add Recipe" onPress={addRecipe} />
                        <Button
                            title="Cancel"
                            onPress={() => setIsAddingRecipe(false)}
                        />
                        {doesRecipeExist && (
                            <ThemedText style={styles.errorMessage}>
                                Recipe already exists!
                            </ThemedText>
                        )}
                    </View>
                </Modal>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24
    },
    message: {
        textAlign: 'center',
        marginBottom: 24
    },
    textInput: {},
    errorMessage: {
        color: 'red',
        marginTop: 12
    }
});
