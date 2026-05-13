import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet
} from 'react-native';

import axios from 'axios';

export default function DetailScreen({ navigation, route }) {

  const building = route.params?.building;

  const [buildingName, setBuildingName] = useState('');
  const [buildingType, setBuildingType] = useState('');
  const [location, setLocation] = useState('');
  const [buildingArea, setBuildingArea] = useState('');

  useEffect(() => {

    if (building) {

      setBuildingName(building.buildingName);
      setBuildingType(building.buildingType.toString());
      setLocation(building.location);
      setBuildingArea(building.buildingArea.toString());

    }

  }, []);

  const addData = async () => {

    try {

      await axios.post(
        'http://10.1.9.133:8080/buildings',
        {
          buildingName,
          buildingType,
          location,
          buildingArea: parseInt(buildingArea)
        }
      );

      Alert.alert('Success Add Data');

      navigation.navigate('Home');

    } catch (error) {

      console.log(error);

    }
  };

  const deleteData = async () => {

    if (!building) {

      Alert.alert('No Data Selected');
      return;

    }

    try {

      await axios.delete(
        `http://10.1.9.133:8080/buildings/${building.idBuilding}`
      );

      Alert.alert('Success Delete Data');

      navigation.navigate('Home');

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <View style={styles.container}>

      <View style={styles.layout}>

        <View style={styles.mainContent}>

          <Text style={styles.header}>
            In The House Apps
          </Text>

          <Text style={styles.label}>
            Building Name
          </Text>

          <TextInput
            style={styles.input}
            value={buildingName}
            onChangeText={setBuildingName}
          />

          <Text style={styles.label}>
            Building Type
          </Text>

          <TextInput
            style={styles.input}
            value={buildingType}
            onChangeText={setBuildingType}
          />

          <Text style={styles.label}>
            Location
          </Text>

          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>
            Building Area
          </Text>

          <TextInput
            style={styles.input}
            value={buildingArea}
            onChangeText={setBuildingArea}
            keyboardType="numeric"
          />

          <Text style={styles.label}>
            Price
          </Text>

          <TextInput
            style={styles.input}
            value={
              buildingType === '1'
              ? (parseInt(buildingArea || 0) * 150000).toString()
              : (parseInt(buildingArea || 0) * 180000).toString()
            }
            editable={false}
          />

          <View style={styles.buttonContainer}>

            <TouchableOpacity
              style={styles.addButton}
              onPress={addData}
            >

              <Text style={styles.buttonText}>
                + Add Data
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={deleteData}
            >

              <Text style={styles.buttonText}>
                Delete
              </Text>

            </TouchableOpacity>

          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Home')}
          >

            <Text style={styles.backText}>
              Back To Home
            </Text>

          </TouchableOpacity>

        </View>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#dcdcdc',
    justifyContent: 'center',
    alignItems: 'center'
  },

   layout: {
    width: '92%',
    height: '85%',
    maxWidth: 760,
    maxHeight: 540,
    backgroundColor: '#efefef',
    borderWidth: 2
  },

  mainContent: {
    flex: 1,
    padding: 18
  },

  header: {
    fontSize: 20,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 15
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 4,
    marginTop: 10,
    fontSize: 14
  },

  input: {
    borderWidth: 2,
    borderColor: '#1d3d4f',
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 10,
    height: 40,
    fontSize: 13
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 25
  },

  addButton: {
    backgroundColor: '#bfe8f7',
    width: 130,
    padding: 10,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center'
  },

  deleteButton: {
    backgroundColor: '#ff4d4d',
    width: 110,
    padding: 10,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center'
  },

  buttonText: {
    fontWeight: 'bold',
    fontSize: 14
  },

  backButton: {
    marginTop: 18,
    backgroundColor: '#1e9ed8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },

  backText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14
  }

});