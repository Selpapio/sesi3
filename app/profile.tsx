import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#fff" style={styles.backIcon} />
        <Text style={styles.headerTitle}>Profile</Text>
        <Ionicons name="settings-outline" size={24} color="#fff" style={styles.settingsIcon} />
        <Image source={require('@/assets/images/profilanjay.jpg')} style={styles.avatar} />
        <Text style={styles.name}>Selvavio Neelva Christofani</Text>
        <Text style={styles.job}>pRO pLayer ePeP</Text>

        <View style={styles.followContainer}>
          <View>
            <Text style={styles.followCount}>999999999999</Text>
            <Text style={styles.followLabel}>Followers</Text>
          </View>
          <View>
            <Text style={styles.followCount}>0</Text>
            <Text style={styles.followLabel}>Following</Text>
          </View>
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoContainer}>
        <InfoItem icon="mail" label="Email" value="viokenceng@gmail.com" />
        <InfoItem icon="call" label="Mobile" value="1234567891" />
        <InfoItem icon="logo-twitter" label="Twitter" value="@viooo012" />
        <InfoItem icon="brush" label="Behance" value="www.behance.net/viooo012" />
        <InfoItem icon="logo-facebook" label="Facebook" value="www.facebook.com/vioooo012" />
      </View>
    </ScrollView>
  );
}

function InfoItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.infoItem}>
      <Ionicons name={icon as any} size={20} color="#555" style={{ width: 30 }} />
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingBottom: 30,
  },
  header: {
    backgroundColor: '#1976D2',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
    position: 'relative',
  },
  backIcon: {
    position: 'absolute',
    left: 20,
    top: 60,
  },
  settingsIcon: {
    position: 'absolute',
    right: 20,
    top: 60,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    marginBottom: 10,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#fff',
    marginVertical: 10,
  },
  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
  job: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 15,
  },
  followContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
  },
  followCount: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  followLabel: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
  infoContainer: {
    padding: 20,
  },
  infoItem: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#999',
  },
  value: {
    fontSize: 16,
    color: '#333',
  },
});
