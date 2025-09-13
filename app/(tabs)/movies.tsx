import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Movies() {
  return (
    <View style={styles.container}>
      <Text>In movies tab</Text>
    </View>
  )
}

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });