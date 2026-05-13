import { View, Text, StyleSheet, Pressable } from "react-native";

function GoalItem(props) {
  return (
    
      <View style={styles.goalItem}>

        <Pressable android_ripple={{color:"#ffffff"}} 
        onPress={() => props.onDeleteItem(props.item.id)}
         style={(pressed)=> pressed && styles.pressedItem}>

        <Text style={styles.goalText}>
          {props.item.text}
        </Text>
        </Pressable>
      </View>
    
  );
}

export default GoalItem;

const styles = StyleSheet.create({
  goalItem: {
    margin: 10,
    backgroundColor: "purple",
    borderRadius: 20,
  },

  goalText: {
    color: "#f8f8f8",
    padding: 10,

  },
  pressedItem: {
    opacity: 0.5,
  },
});