import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function RentScreen({ navigation }) {

  return (

    <View style={styles.container}>

      <View style={styles.layout}>

        <View style={styles.sidebar}>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.navigate('Home')}
          >

            <Text style={styles.menuText}>
              HOME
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

          <View style={styles.buttonContainer}>

            <TouchableOpacity
              style={styles.typeButton}
              onPress={() => navigation.navigate('Apart')}
            >

              <Text style={styles.buttonText}>
                Apart
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.typeButton}
              onPress={() => navigation.navigate('House')}
            >

              <Text style={styles.buttonText}>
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
    fontStyle: 'italic'
  },

  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  typeButton: {
    backgroundColor: '#9fe0ff',
    borderWidth: 1,
    borderRadius: 5,
    width: 200,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20
  },

  buttonText: {
    fontSize: 18,
    fontWeight: 'bold'
  }

});