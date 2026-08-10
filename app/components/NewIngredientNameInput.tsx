import { useCallback, useState } from 'react';
import { Button, Modal, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useMealPlannerStore } from '../state/useMealPlannerStore';
import { ThemedText } from './ThemedText';

interface INewIngredientNameInput {
    setIsAddingNewIngredient: (isAddingNewIngredient: boolean) => void;
}

export function NewIngredientNameInput(
    props: INewIngredientNameInput
): React.JSX.Element {
    const { setIsAddingNewIngredient } = props;

    const [ingredientName, setIngredientName] = useState('');

    // TODO: add check for duplicate/similar ingredient names before adding to pantry
    const addIngredient = useCallback(() => {
        const trimmedName = ingredientName.trim();
        if (trimmedName === '') {
            return;
        }

        useMealPlannerStore.getState().addAddingIngredient({
            name: trimmedName,
            quantity: 0,
            unit: 'C',
            isStaple: false
        });
        setIsAddingNewIngredient(false);
    }, [ingredientName, setIsAddingNewIngredient]);

    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <Modal
                    animationType="slide"
                    transparent={false}
                    visible={true}
                    onRequestClose={() => setIsAddingNewIngredient(false)}
                >
                    <View style={styles.container}>
                        <ThemedText style={styles.message} type="title">
                            Enter the name of the new ingredient:
                        </ThemedText>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Ingredient name"
                            value={ingredientName}
                            onChangeText={setIngredientName}
                        />
                        <Button
                            title="Add Ingredient"
                            onPress={addIngredient}
                        />
                        <Button
                            title="Cancel"
                            onPress={() => setIsAddingNewIngredient(false)}
                        />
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
    textInput: {}
});
