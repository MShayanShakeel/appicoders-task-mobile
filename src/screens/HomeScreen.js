import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';

const HomeScreen = ({ navigation }) => {
    const { email } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: () => {
                        dispatch(logout());
                    },
                },
            ],
            { cancelable: false }
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <View style={styles.welcomeContainer}>
                    <Text style={styles.welcomeTitle}>Welcome!</Text>
                    <Text style={styles.emailText}>{email}</Text>
                    <Text style={styles.subtitle}>
                        You are successfully logged in to the app.
                    </Text>
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.infoTitle}>🎉 Authentication Success</Text>
                    <Text style={styles.infoText}>
                        Your login state is persisted using Redux Persist with AsyncStorage.
                    </Text>
                    <Text style={styles.infoText}>
                        Try closing the app completely and reopening it - you'll stay logged in!
                    </Text>
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutButtonText}>Logout</Text>
                </TouchableOpacity>

                <Text style={styles.note}>
                    This demo shows Redux Toolkit + redux-persist integration
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    welcomeContainer: {
        backgroundColor: 'white',
        padding: 30,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    welcomeTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    emailText: {
        fontSize: 18,
        color: '#007AFF',
        fontWeight: '600',
        marginBottom: 15,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    infoContainer: {
        backgroundColor: '#E8F5E8',
        padding: 20,
        borderRadius: 12,
        marginBottom: 30,
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: 10,
    },
    infoText: {
        fontSize: 14,
        color: '#2E7D32',
        lineHeight: 20,
        marginBottom: 8,
    },
    logoutButton: {
        backgroundColor: '#FF3B30',
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    logoutButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
    note: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
        fontStyle: 'italic',
    },
});

export default HomeScreen;
