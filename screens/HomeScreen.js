import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

import axios from 'axios';

export default function HomeScreen({ navigation }) {

  const [data, setData] = useState([]);

  const getData = async () => {

    try {

      const response = await axios.get(
          'http://10.1.9.133:8080/buildings'
      );

      setData(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    getData();

  }, []);

  return (

    <View style={styles.container}>

      <View style={styles.layout}>

        <View style={styles.sidebar}>

          <TouchableOpacity style={styles.menuActive}>

            <Text style={styles.menuText}>
              Home
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('House')}
          >

            <Text style={styles.menuText}>
              RENT
            </Text>

          </TouchableOpacity>

        </View>

        <View style={styles.mainContent}>

          <Text style={styles.header}>
            In The House Apps
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('Detail')}
          >

            <Text style={styles.addButtonText}>
              + Add Data
            </Text>

          </TouchableOpacity>

          <ScrollView>

            {
              data.map((item, index) => (

                <TouchableOpacity
                  key={item.idBuilding}
                  style={styles.itemContainer}
                  onPress={() =>
                    navigation.navigate(
                      'Detail',
                      { building: item }
                    )
                  }
                >

                  <View style={styles.numberContainer}>

                    <Text style={styles.numberText}>
                      {index + 1}
                    </Text>

                  </View>

                  <View>

                    <Text style={styles.nameText}>
                      {item.buildingName}
                    </Text>

                    <Text style={styles.locationText}>
                      {item.location}
                    </Text>

                    <Text style={styles.priceText}>
                      price : {item.price}
                    </Text>

                  </View>

                </TouchableOpacity>

              ))
            }

          </ScrollView>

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
    width: '95%',
    height: '90%',
    maxWidth: 900,
    maxHeight: 650,
    backgroundColor: '#efefef',
    borderWidth: 2,
    flexDirection: 'row'
  },

  sidebar: {
    width: 80,
    borderRightWidth: 2
  },

  menuButton: {
    borderBottomWidth: 1,
    paddingVertical: 18,
    alignItems: 'center'
  },

  menuActive: {
    backgroundColor: '#1e9ed8',
    borderBottomWidth: 1,
    paddingVertical: 18,
    alignItems: 'center'
  },

  menuText: {
    fontWeight: 'bold',
    fontSize: 12
  },

  mainContent: {
    flex: 1,
    padding: 20
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 20
  },

  addButton: {
    backgroundColor: '#bfe8f7',
    width: 140,
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    marginBottom: 20
  },

  addButtonText: {
    fontWeight: 'bold',
    fontSize: 15
  },

  itemContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingVertical: 25
  },

  numberContainer: {
    width: 40,
    justifyContent: 'center'
  },

  numberText: {
    fontSize: 24,
    fontWeight: 'bold'
  },

  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline'
  },

  locationText: {
    fontSize: 14,
    marginTop: 2
  },

  priceText: {
    fontSize: 14,
    marginTop: 3,
    fontStyle: 'italic'
  }

});