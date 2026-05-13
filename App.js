import { useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Button,
} from "react-native";

import GoalItem from "./component/GoalItem";
import GoalInput from "./component/GoalInput";

export default function App() {

  const [enteredGoalText, setEneredGoalText] = useState("");
  const [courseGoal, setCourseGoal] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  function startAddGoalHandler() {
    setModalVisible(true);
  }

  function endAddGoalHandler() {
    setModalVisible(false);
  }

  function goalInputHandler(enterdText) {
    setEneredGoalText(enterdText);
  }

  function addGoalHandler() {
    setCourseGoal((currentCourseGoals) => [
      ...currentCourseGoals,
      {
        text: enteredGoalText,
        id: Math.random().toString(),
      },
    ]);

    setEneredGoalText("");
    setModalVisible(false);
  }

  function deleteItemHandler(id) {
    setCourseGoal((currentGoals) => {
      return currentGoals.filter((goal) => goal.id !== id);
    });
  }

  return (
    <View style={styles.appContainer}>

      <Button
        title="Add Goal"
        color={"#11dbdb"}
        onPress={startAddGoalHandler}
      />

      <GoalInput
        visible={modalVisible}
        onInputChange={goalInputHandler}
        enteredGoalText={enteredGoalText}
        onAddGoal={addGoalHandler}
        onCancel={endAddGoalHandler}
      />

      <FlatList
        data={courseGoal}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => {
          return (
            <GoalItem
              item={itemData.item}
              onDeleteItem={deleteItemHandler}
            />
          );
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
});