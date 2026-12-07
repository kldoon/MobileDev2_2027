import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';

const AboutScreen = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Async Await
  const getDriversAsync = async () => {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users', { method: 'GET' });
      const data = await res.json();
      console.log(data);
      setDrivers(data);
    } catch (err) {
      setError('Could not load drivers');
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  // .then .catch
  const getDrivers = () => {
    fetch('https://jsonplaceholder.typicode.com/users', { method: 'GET' })
      .then((response) => {

        response.json().then(data => {
          setDrivers(data);
          console.log(data)
        });

      }).catch(error => {
        setError('Could not load drivers');
        console.log(error);
      }).finally(() => {
        setLoading(false);
      });

    console.log("next line, this will run after line 25 (fetch) ");
    // ...
  };

  const addDriver = async (data) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users',
        { method: 'POST', body: JSON.stringify(data), headers: { Authorization: "(*&(*&^*&%^%&^_Secret_TOKEN_only_ALLOWED_USERS_CAN ADD" } }
      );

      // if (response.status === 201) {
      if (response.ok) {
        console.log('User Added Successfully');
      } else {
        console.log('Failed to add user');
      }
    } catch (error) {
      console.log('Failed to add user');
    }
  }

  useEffect(() => {
    // getDrivers();
    getDriversAsync();
  }, []);

  const renderDriver = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>🚕 {item.name}</Text>
      <Text>Phone: {item.phone}</Text>
      <Text>City: {item.address.city}</Text>
      <Text>Taxi No: TX-{1000 + item.id}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Taxi App</Text>
      <Text style={styles.subtitle}>Our drivers</Text>

      {loading && <ActivityIndicator size="large" />}
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={drivers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDriver}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold' },
  subtitle: { fontSize: 16, marginBottom: 12, color: 'gray' },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  error: { color: 'red' },
});

export default AboutScreen;