import React, { useEffect, useState } from 'react'
import { View, Text, TextInput, StyleSheet, TouchableOpacity, FlatList, ScrollView, Alert, Modal } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

const STORAGE_KEY = '@todo_list'

const ToDo = () => {

    const [task, setTask] = useState('')
    const [tasklist, setTasklist] = useState([])


    const [ModalVisible, setModalVisible] = useState(false)
    const [editText, setEditText] = useState('');
    const [editIndex, setEditIndex] = useState(null);

    useEffect(() => {
        loadTasks()
    }, [])

    const loadTasks = async () => {
        try {
            storedTasks = await AsyncStorage.getItem(STORAGE_KEY)
            if (storedTasks !== null) {
                setTasklist(JSON.parse(storedTasks)) // convert string to array

            }
        } catch (error) {
            console.log("Error loading Tasks ", error)
        }

    }

    const saveTasks = async (tasks) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
        } catch {
            console.log('Error saving tasks ', error)
        }
    }

    const editTask = (index) => {
        setEditIndex(index)
        setEditText(tasklist[index])
        setModalVisible(true)
    }

    const updateTask = () => {
        if (!editText.trim()) {
            Alert.alert("Please enter Valid Task..")
            return;
        }
        const updatedTaskList = [...tasklist]
        updatedTaskList[editIndex] = editText
        setTasklist(updatedTaskList)
        saveTasks(updatedTaskList);
        setModalVisible(false)
        setEditIndex(null)
        setEditText('')
    }


    // Add Task
    const AddTask = () => {
        if (!task.trim()) {
            Alert.alert("Please enter valid task.")
            return;
        }
        setTasklist([...tasklist, task])
        setTask("")
        saveTasks([...tasklist, task])
    }
    //Delete 
    const deleteTask = (index) => {
        Alert.alert(
            "Delete Task",
            "Are you sure you want to delete this task?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete", style: "destructive", onPress: () => {
                        const updatedTask = [...tasklist]
                        updatedTask.splice(index, 1)
                        setTasklist(updatedTask)
                        saveTasks(updatedTask)
                    }
                }
            ]

        )

    }

    return (
        <ScrollView style={{ margin: 15, }}>
            <Text style={Styles.title}>Add Daily Tasks</Text>
            <TextInput
                placeholder='Add your daily Task..'
                placeholderTextColor={"#000"}
                style={Styles.Input}
                value={task}
                onChangeText={setTask}
            />
            <TouchableOpacity style={Styles.Btn} onPress={AddTask}>
                <Text style={{ textAlign: 'center', }}> Add Task </Text>
            </TouchableOpacity>
            <View style={Styles.separator} />
            <FlatList
                data={tasklist}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <View style={Styles.taskItem}>
                        <Text style={Styles.taskText}>{item}</Text>
                        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }}>
                            <TouchableOpacity style={Styles.Edit} onPress={() => editTask(index)}>
                                <Text style={Styles.EditBtn}>Edit</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[Styles.Edit, Styles.delBtn]} onPress={() => deleteTask(index)}>
                                <Text style={Styles.EditBtn}>Delete</Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                )}
            />

            {/* Modal */}
            <Modal visible={ModalVisible} animationType="slide" transparent>
                <View style={Styles.modalContainer}>
                    <View style={Styles.modalBox}>
                        <Text style={Styles.modalTitle}>Edit Task</Text>
                        <TextInput
                            value={editText}
                            onChangeText={setEditText}
                            placeholder='Edit Task'
                            style={Styles.Input}
                            placeholderTextColor='#000'
                        />
                        <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                            <TouchableOpacity
                                style={[Styles.Btn, Styles.delBtn]}
                                onPress={() => setModalVisible(false)}
                            >
                                <Text style={{ textAlign: 'center' }}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={Styles.Btn} onPress={updateTask}>
                                <Text style={{ textAlign: 'center' }}>Update</Text>
                            </TouchableOpacity>

                        </View>
                    </View>

                </View>
            </Modal>

        </ScrollView>
    )
}
const Styles = StyleSheet.create({
    Input: {
        borderColor: "#5fc5ceff",
        borderWidth: 1,
        borderRadius: 20,
        padding: 15,
        color: '#000',
    },
    title: {
        textAlign: 'center',
        fontSize: 25,
        marginBottom: 25,
    },
    Btn: {
        backgroundColor: '#5fc5ceff',
        marginTop: 25,
        padding: 15,
        width: 100,
        textAlign: 'center',
        borderRadius: 25,
    },
    taskItem: {
        margin: 10,
        padding: 15,
        borderBottomWidth: 1,
        borderColor: "#ddd",
        backgroundColor: '#5fc5ceff',
        borderRadius: 20,
        elevation: 5,
    },
    taskText: {
        fontSize: 20,
        color: '#fff',
    },
    Edit: {
        backgroundColor: '#77ff5f',
        width: 70,
        padding: 10,
        borderRadius: 15,
        marginHorizontal: 5,
        marginTop: 5,
    },
    EditBtn: {
        textAlign: 'center',
        fontSize: 20,
    },
    delBtn: {
        backgroundColor: '#ef5b5bff'
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)', // dim background
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBox: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
    },
    modalTitle: {
        fontSize: 22,
        textAlign: 'center',
        marginBottom: 15,
    },
    separator: {
        marginVertical: 15,
        borderBottomColor: '#737373',
        borderBottomWidth: 0.5,
    },

})

export default ToDo

