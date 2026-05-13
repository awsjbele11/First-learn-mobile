import { View, TextInput, Button, StyleSheet, Modal } from "react-native";

function GoalInput(props) {
  return (
    <Modal visible={props.visible} animationType="fade">
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="your course goal"
          style={styles.textInput}
          onChangeText={props.onInputChange}
          value={props.enteredGoalText}
        />

        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title="Add Goal" onPress={props.onAddGoal} />
          </View>

          <View style={styles.button}>
            <Button
              title="Cancel"
              color="#f31282"
              onPress={props.onCancel}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#311b6b",
  },

  textInput: {
    borderWidth: 1,
    borderColor: "#cccccc",
    backgroundColor: "#ffffff",
    color: "#120438",
    borderRadius: 6,
    width: "100%",
    padding: 16,
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 16,
  },

  button: {
    width: 100,
    marginHorizontal: 8,
  },
});