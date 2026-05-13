import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
 ScrollView
} from 'react-native';

import axios from 'axios';

export default function HouseScreen({ navigation }) {

  const [data, setData] = useState([]);

  const getData = async () => {

    try {

      const response = await axios.get(
        'http://10.1.9.133:8080/buildings/type/2'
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

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('Home')}
          >

            <Text style={styles.menuText}>
              ALL
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.menuActive}>

            <Text style={styles.menuText}>
              RENT
            </Text>

          </TouchableOpacity>

        </View>

        <View style={styles.mainContent}>

          <Text style={styles.header}>
            In The House Apps
          </Text>

          <ScrollView>

            {
              data.map((item, index) => (

                <TouchableOpacity
                  key={item.idBuilding}
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate(
                      'Detail',
                      { building: item }
                    )
                  }
                >

                  <Text style={styles.number}>
                    {index + 1}
                  </Text>

                  <View>

                    <Text style={styles.name}>
                      {item.buildingName}
                    </Text>

                    <Text style={styles.location}>
                      {item.location}
                    </Text>

                    <Text style={styles.price}>
                      price : {item.price}
                    </Text>

                  </View>

                </TouchableOpacity>

              ))
            }

          </ScrollView>

          <View style={styles.bottomButton}>

            <TouchableOpacity
              style={styles.typeButton}
              onPress={() => navigation.navigate('Apart')}
            >

              <Text>
                Apart
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.typeButton}
            >

              <Text>
                House
              </Text>

            </TouchableOpacity>

          </View>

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

  card: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingBottom: 15,
    marginBottom: 20
  },

  number: {
    fontSize: 36,
    fontWeight: 'bold',
    marginRight: 15
  },

  name: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    fontSize: 18
  },

  location: {
    fontSize: 15
  },

  price: {
    fontSize: 14,
    fontStyle: 'italic'
  },

  bottomButton: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20
  },

  typeButton: {
    backgroundColor: '#9fe0ff',
    borderWidth: 1,
    borderRadius: 5,
    width: 100,
    padding: 10,
    alignItems: 'center',
    marginLeft: 10
  }

});