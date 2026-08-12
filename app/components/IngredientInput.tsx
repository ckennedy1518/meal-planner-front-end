import { useEffect } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { DropdownSelect } from 'react-native-input-select';
import { TSelectedItem } from 'react-native-input-select/lib/typescript/src/types/index.types';
import { useMealPlannerStore } from '../state/useMealPlannerStore';
import { Ingredient, Unit, unitValues } from '../utilities/types';
import { getIngredients } from './helpers/getIngredients';

interface IIngredientInput {
    recipeIngredients: Ingredient[];
    setRecipeIngredients: React.Dispatch<React.SetStateAction<Ingredient[]>>;
}

let lastRequestedToken: string | null = null;

export function IngredientInput(props: IIngredientInput): React.JSX.Element {
    const { recipeIngredients, setRecipeIngredients } = props;
    const unitOptions = unitValues.map((unit) => ({
        label: unit,
        value: unit
    }));
    const token: string | null = useMealPlannerStore((state) => state.token);
    const ingredients: Ingredient[] = useMealPlannerStore(
        (state) => state.allIngredientsInDatabase
    );
    // TODO: edit this based on selected ingredients (can't select same ingredient twice)
    const ingredientSelectOptions = ingredients.map((ingredient) => ({
        label: ingredient.name,
        value: ingredient.name
    }));

    useEffect(() => {
        // if the token has changed, request ingredient info from the server
        if (token !== null && token !== lastRequestedToken) {
            lastRequestedToken = token;
            getIngredients(token);
        }

        if (token === null) {
            lastRequestedToken = null;
        }
    }, [token]);

    // TODO: styles
    // TODO: allow adding new ingredients to database if not found in dropdown

    return (
        <View style={styles.container}>
            {recipeIngredients.map((ingredient, index) => (
                <View
                    key={'recipe_ingredient_adding_' + index}
                    style={styles.ingredientContainer}
                >
                    <DropdownSelect
                        label="Ingredient Name"
                        placeholder="Select an ingredient"
                        options={ingredientSelectOptions}
                        onValueChange={(
                            selectedItems: TSelectedItem | TSelectedItem[]
                        ) => {
                            const [ingredientName, isStaple] =
                                getIngredientInfoFromSelectedItems(
                                    selectedItems,
                                    ingredients
                                );
                            setRecipeIngredients((prev: Ingredient[]) =>
                                prev.map((i, iIndex) =>
                                    iIndex === index
                                        ? {
                                              ...i,
                                              name: ingredientName,
                                              isStaple: isStaple
                                          }
                                        : i
                                )
                            );
                        }}
                        selectedValue={undefined}
                        isSearchable
                        isMultiple={false}
                    />
                    <TextInput
                        style={styles.textInput}
                        placeholder="0"
                        keyboardType="numeric"
                        value={ingredient.quantity.toString()}
                        onChangeText={(text) =>
                            setRecipeIngredients((prev: Ingredient[]) =>
                                prev.map((i, iIndex) =>
                                    iIndex === index
                                        ? {
                                              ...i,
                                              quantity:
                                                  parseFloat(
                                                      text.replace(
                                                          /[^0-9.]/g,
                                                          ''
                                                      )
                                                  ) || 0
                                          }
                                        : i
                                )
                            )
                        }
                    />
                    <Dropdown
                        data={unitOptions}
                        labelField="label"
                        valueField="value"
                        value={ingredient.unit}
                        onChange={({ value }: { value: Unit }) => {
                            setRecipeIngredients((prev: Ingredient[]) =>
                                prev.map((i, iIndex) =>
                                    iIndex === index ? { ...i, unit: value } : i
                                )
                            );
                        }}
                    />
                </View>
            ))}
            <Button
                title="Add Ingredient"
                onPress={() =>
                    setRecipeIngredients((prev: Ingredient[]) => [
                        ...prev,
                        { name: '', quantity: 0, unit: 'C', isStaple: false }
                    ])
                }
            />
        </View>
    );
}

function getIngredientInfoFromSelectedItems(
    selectedItems: TSelectedItem | TSelectedItem[],
    ingredients: Ingredient[]
): [string, boolean] {
    let firstItem: TSelectedItem | null = null;
    if (Array.isArray(selectedItems)) {
        if (selectedItems.length > 0) {
            firstItem = selectedItems[0];
        }
    } else {
        firstItem = selectedItems;
    }

    if (firstItem === null) {
        return ['', false];
    }

    const ingredient = ingredients.find((i) => i.name === firstItem);
    return [ingredient?.name ?? '', ingredient?.isStaple || false];
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24
    },
    textInput: {},
    ingredientContainer: {}
});
