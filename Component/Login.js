import React, { useState } from 'react'
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native'

const Login = () => {

    const [Username, setUsername] = useState('')
    const [Password, setPassword] = useState('')
    const [data, showData] = useState(false)
    const handlepage = () => {
        showData(true)
    }

    return (
        <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 25, marginTop: 10 }}>
                Login Page
            </Text>
            <View>
                <TextInput
                    value={Username}
                    onChangeText={setUsername}

                    placeholder='Username'
                    style={Styles.Input}
                    placeholderTextColor={'#000'} co
                />
                <TextInput
                    placeholder='Password'
                    value={Password}
                    onChangeText={setPassword}
                    style={Styles.Input}
                    placeholderTextColor={'#000'}
                />
                <TouchableOpacity style={Styles.Btn}>
                    <Text style={{ textAlign: 'center', color: 'white' }} onPress={handlepage}>Login</Text>

                </TouchableOpacity>

            </View>

            {
                data && (
                    <View>
                        <Text>Username : {Username}</Text>
                        <Text>Password : {Password}</Text>
                    </View>
                )
            }

        </View>
    )
}

const Styles = StyleSheet.create({
    Input: {
        borderWidth: 1,
        borderColor: '#000',
        width: 200,
        marginBottom: 15,
        color: '#000'
    },
    Btn: {
        backgroundColor: '#a74b4bff',
        width: 70,
        padding: 12,
        borderRadius: 25,
    }
})

export default Login
