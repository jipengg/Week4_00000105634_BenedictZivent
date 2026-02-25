import { Stack } from "expo-router";
import { Image, ScrollView, Text, View, TextInput, TouchableOpacity, Modal, StyleSheet, Button } from "react-native";
import { useState } from "react";
import userData from "../../data.json";
import styles from "../AppStyles";

export default function App() {
    const { query, setQuery, filteredUsers } = useFilteredUsers();
    const [selectedUser, setSelectedUser] = useState<any | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <>
            <Stack.Screen options={{ title: "User List" }} />

            <TextInput
                placeholder="Search users..."
                value={query}
                onChangeText={setQuery}
                style={{
                    margin: 12,
                    padding: 8,
                    borderWidth: 1,
                    borderRadius: 8,
                }}
            />

            <ScrollView style={{ backgroundColor: '#fff' }} contentContainerStyle={{ paddingBottom: 24 }}>
                {filteredUsers.map((users: any, index: number) => (
                    <View style={styles.container} key={index}>
                        <TouchableOpacity
                            onPress={() => {
                                setSelectedUser(users);
                                setModalVisible(true);
                            }}
                            activeOpacity={0.8}
                        >
                            <View style={styles.card}>
                                <Image
                                    source={{ uri: users.photo_url }}
                                    style={styles.avatar}
                                />
                                <View>
                                    <Text style={styles.boldText}>{users.name}</Text>
                                    <Text>{users.email}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            <Modal
                visible={modalVisible}
                animationType="fade"
                transparent
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={localStyles.overlay}>
                    <View style={localStyles.popup}>
                        {selectedUser ? (
                            <>
                                <Image source={{ uri: selectedUser.photo_url }} style={localStyles.avatar} />
                                <Text style={localStyles.name}>{selectedUser.name}</Text>
                                <Text>{selectedUser.email}</Text>
                                <View style={{ marginTop: 12 }}>
                                    <Button title="Close" onPress={() => setModalVisible(false)} />
                                </View>
                            </>
                        ) : null}
                    </View>
                </View>
            </Modal>
        </>
    );
}

function useFilteredUsers() {
    const [query, setQuery] = useState("");
    const filteredUsers = userData.filter((u: any) =>
        u.name.toLowerCase().includes(query.trim().toLowerCase())
    );
    return { query, setQuery, filteredUsers };
}

// expose query/setQuery/filteredUsers to component via hook

const localStyles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    popup: {
        width: 320,
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 999,
        marginBottom: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
});

