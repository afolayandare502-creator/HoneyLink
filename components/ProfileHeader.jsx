import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Entypo } from '@expo/vector-icons'; 
import { styles } from '../style'; 

const ProfileHeader = () => {
  return (
    <View style={styles.headerRow}>
      <TouchableOpacity style={styles.backButton}>
        <Entypo name="chevron-left" size={30} color="black" />
      </TouchableOpacity>
      
      <Text style={styles.profileTitle}>Profile</Text>
      
      <TouchableOpacity>
        <Text style={styles.editButton}>Edit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileHeader;