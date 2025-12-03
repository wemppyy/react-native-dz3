import { useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Users() {
  const [users, setUsers] = useState([
    { id: Date.now() + 1, name: "Олена Коваль", email: "olena@example.com", age: 28 },
    { id: Date.now() + 2, name: "Петро Сидоренко", email: "petro@example.com", age: 32 },
  ]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const addUser = () => {
    if (name.trim() === '' || email.trim() === '' || age.trim() === '') {
      Alert.alert('Помилка', 'Всі поля повинні бути заповнені');
      return;
    }

    const parsedAge = parseInt(age);
    if (isNaN(parsedAge) || parsedAge <= 0 || parsedAge >= 150) {
      Alert.alert('Помилка', 'Вік повинен бути числом від 1 до 149');
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      age: parsedAge,
    };
    setUsers([...users, newUser]);
    setName('');
    setEmail('');
    setAge('');
  };

  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <Text style={styles.userName}>{item.name}</Text>
      <Text style={styles.userEmail}>{item.email}</Text>
      <Text style={styles.userAge}>Вік: {item.age}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Додати користувача</Text>
      <TextInput
        style={styles.input}
        placeholder="Ім'я"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Вік"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />
      <Button title="Додати користувача" onPress={addUser} />
      
      <Text style={styles.listTitle}>Список користувачів</Text>
      <FlatList
        data={users}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    backgroundColor: 'white',
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  userCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  userAge: {
    fontSize: 14,
    color: '#888',
  },
});