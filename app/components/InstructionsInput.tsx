import { Button, StyleSheet, TextInput, View } from 'react-native';

interface IInstructionsInput {
    recipeInstructions: string[];
    setRecipeInstructions: React.Dispatch<React.SetStateAction<string[]>>;
}

export function InstructionsInput(
    props: IInstructionsInput
): React.JSX.Element {
    const { recipeInstructions, setRecipeInstructions } = props;

    // TODO: select ingredient names ??
    // TODO: isStaple (from selected ingredient) ??
    // TODO: styles

    return (
        <View style={styles.container}>
            {recipeInstructions.map((instruction, index) => (
                <View
                    key={'recipe_instruction_adding_' + index}
                    style={styles.ingredientContainer}
                >
                    <TextInput
                        style={styles.textInput}
                        placeholder="Instruction"
                        value={instruction}
                        onChangeText={(text) =>
                            setRecipeInstructions((prev: string[]) =>
                                prev.map((i, iIndex) =>
                                    iIndex === index ? text : i
                                )
                            )
                        }
                    />
                </View>
            ))}
            <Button
                title="Add Instruction"
                onPress={() =>
                    setRecipeInstructions((prev: string[]) => [
                        ...prev,
                        'Add instruction text here'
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
