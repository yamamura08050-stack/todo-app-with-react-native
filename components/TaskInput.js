import React from 'react'
import { View, TouchableOpacity,TextInput, StyleSheet, Text } from 'react-native'

function TaskInput({taskText, setTaskText, handleSaveTask, isEditing}) {
    return (
        <View>
            <TextInput placeholder="タスクを入力" style={styles.input} onChangeText={setTaskText} value={taskText}/>
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveTask}>
                <Text style={styles.saveButtonText}>{isEditing ? "編集" : "追加"}</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,

    },
    input: {
        borderWidth: 1,
        borderColor: "#ccceee",
        padding: 10,
        marginBottom: 10,
        borderRadius: 6,
    },
    saveButton: {
        backgroundColor: "green",
        padding: 10,
        borderRadius: 5,
        marginBottom: 20,
    },
    saveButtonText: {
        color: "#fff",
        textAlign: "center",
    },
});

export default TaskInput