import { Button, StyleSheet, TextInput, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { Ingredient, Unit, unitValues } from '../utilities/types';

interface IIngredientInput {
    recipeIngredients: Ingredient[];
    setRecipeIngredients: React.Dispatch<React.SetStateAction<Ingredient[]>>;
}

export function IngredientInput(props: IIngredientInput): React.JSX.Element {
    const { recipeIngredients, setRecipeIngredients } = props;
    const unitOptions = unitValues.map((unit) => ({
        label: unit,
        value: unit
    }));

    // TODO: select ingredient names ??
    // TODO: isStaple (from selected ingredient) ??
    // TODO: styles

    return (
        <View style={styles.container}>
            {recipeIngredients.map((ingredient, index) => (
                <View
                    key={'recipe_ingredient_adding_' + index}
                    style={styles.ingredientContainer}
                >
                    <TextInput
                        style={styles.textInput}
                        placeholder="Ingredient Name"
                        value={ingredient.name}
                        onChangeText={(text) =>
                            setRecipeIngredients((prev: Ingredient[]) =>
                                prev.map((i, iIndex) =>
                                    iIndex === index ? { ...i, name: text } : i
                                )
                            )
                        }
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
