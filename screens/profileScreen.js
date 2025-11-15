import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Progress,
  ProgressFilledTrack,
  HStack, 
  VStack
} from '@gluestack-ui/themed';

const COLORS = {
  BACKGROUND_GRADIENT: ['#0f2027', '#203a43', '#2c5364'],
  CARD: 'rgba(30, 39, 46, 0.9)',
  TEXT_MAIN: '#f5f6fa',
  TEXT_SUBTLE: '#b2bec3',
  ACCENT: '#74b9ff',
  BORDER: '#3c4043',
  GREEN: '#10B981',
  WHITE: '#fff',
};

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [selectedInterest, setSelectedInterest] = useState(null);

  const userData = {
    name: 'Cristian Gonzalez',
    title: 'Ingeniería en TIC',
    profilePic:
      'https://imgs.search.brave.com/QxnQRyr3ABJ6wBn8OZ0rhvS_G56yiZZ4bi9YxBKNAmY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/aGVsbG8tanVqdXRz/dWZvbGstc2hvdy1t/ZS15b3VyLWpqay1y/ZWxhdGVkLXdhbGxw/YXBlcnMtdjAtbDNh/MHp0b20yNjFlMS5w/bmc_d2lkdGg9MTA4/MCZhdXRvPXdlYnAm/cz0zOWJkMTliZDcz/YjkyNWM1ZWQwYzFl/ZDNhNGFmNjE5ODEw/MTNjOWMw',
    progress: 72,
    interests: ['Desarrollo', 'IA', 'Ciberseguridad', 'Diseño UI', 'Bases de Datos'],
    metrics: [
      { id: 1, value: 44, label: 'Siguiendo' },
      { id: 2, value: 4, label: 'Seguidores' },
      { id: 3, value: 0, label: 'Likes' },
    ],
  };

  const galleryImages = [
    'https://imgs.search.brave.com/UAb5WIeviClPPcclOssON2soX4ZeYm0pXzWpX5m95E4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tb3Rp/b25iZ3MuY29tL2kv/Yy8zNjR4MjA1L21l/ZGlhLzQ1MzYvc2F0/b3J1LWpqay5qcGc',
    'https://imgs.search.brave.com/ROkIxIKg-UWW1dSvuOQShpp2p07cLl1dIZOSgZmmZGU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Q1L2Mx/L2NlL2Q1YzFjZTlj/NzE3YzcxZmZiYjdl/OTVkMmYxMTllZjdh/LmpwZw',
    'https://imgs.search.brave.com/kclE8Cq-HEd7WZT2Po5RDrUhV_hZUZuVvnfFT1XRiPU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/aGVsbG8tanVqdXRz/dWZvbGstc2hvdy1t/ZS15b3VyLWpqay1y/ZWxhdGVkLXdhbGxw/YXBlcnMtdjAtNHlo/MHEwN2Q2NjFlMS5w/bmc_d2lkdGg9NDA5/NiZhdXRvPXdlYnAm/cz1hMGQwZWU4NjY4/MTM4ZjUxOTY3MjQx/Y2I3ZTAxMGVkMzM1/ZDcxNjMx',
  ];

  const handleSignOut = () => {
    navigation.navigate('Login');
  };

  return (
    <LinearGradient colors={COLORS.BACKGROUND_GRADIENT} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
  
          <View style={styles.profileCard}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: userData.profilePic }} style={styles.avatar} />
              <View style={styles.statusBadge} />
            </View>
            <Text style={styles.name}>{userData.name}</Text>
            <Text style={styles.title}>{userData.title}</Text>

          
          </View>

          
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Estadísticas</Text>
            <View style={styles.metricsContainer}>
              {userData.metrics.map((metric, index) => (
                <React.Fragment key={metric.id}>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricValue}>{metric.value}</Text>
                    <Text style={styles.metricLabel}>{metric.label}</Text>
                  </View>
                  {index < userData.metrics.length - 1 && <View style={styles.verticalSeparator} />}
                </React.Fragment>
              ))}
            </View>
          </View>

         
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Progreso del perfil</Text>
            <Box w="90%" alignSelf="center" mt={4}>
              <Progress value={userData.progress} size="md" bgColor="#2d3436">
                <ProgressFilledTrack bgColor={COLORS.ACCENT} />
              </Progress>
              <Text style={styles.progressText}>
                {userData.progress}% completado
              </Text>
            </Box>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Intereses</Text>
            <View style={styles.interestsContainer}>
              {userData.interests.map((interest, idx) => {
                const selected = selectedInterest === interest;
                return (
                  <Pressable
                    key={idx}
                    onPress={() =>
                      setSelectedInterest(selected ? null : interest)
                    }
                    style={[
                      styles.interestChip,
                      selected && styles.interestChipSelected,
                    ]}
                  >
                    <MaterialIcons
                      name={selected ? 'check' : 'star-border'}
                      size={18}
                      color={selected ? COLORS.WHITE : COLORS.ACCENT}
                    />
                    <Text
                      style={[
                        styles.interestText,
                        selected && { color: COLORS.WHITE },
                      ]}
                    >
                      {interest}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

        
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Sobre mí</Text>
            <View style={styles.infoRow}>
              <MaterialIcons name="info" size={22} color={COLORS.ACCENT} />
              <Text style={styles.bioText}>
                Apasionado por el desarrollo móvil, React Native y la tecnología.
                Siempre aprendiendo nuevas herramientas para crear soluciones
                modernas e intuitivas.
              </Text>
            </View>
          </View>

        
          <View style={styles.card}>
  <Text style={styles.cardTitle}>Galería</Text>

  <HStack space="md">
    <Box flex={1}>
      <Image
        source={{ uri: galleryImages[0] }}
        style={styles.galleryImage}
      />
    </Box>

    <VStack flex={1} space="sm">
      <Image
        source={{ uri: galleryImages[1] }}
        style={styles.galleryNestedImage}
      />
      <Image
        source={{ uri: galleryImages[2] }}
        style={styles.galleryNestedImage}
      />
    </VStack>
  </HStack>
</View>



          
          <TouchableOpacity onPress={handleSignOut} style={styles.submitButton}>
            <LinearGradient colors={['#243B55', '#141E30']} style={styles.buttonGradient}>
              <Text style={styles.submitButtonText}>Cerrar sesión</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scrollContent: { 
    padding: 20, 
    alignItems: 'center' 
  },
  profileCard: { 
    alignItems: 'center', 
    backgroundColor: COLORS.CARD,
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
    width: '100%',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: COLORS.ACCENT,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 18,
    height: 18,
    backgroundColor: COLORS.GREEN,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: COLORS.CARD,
  },
  name: { 
    color: COLORS.WHITE, 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginTop: 10 
  },
  title: { 
    color: COLORS.TEXT_SUBTLE, 
    fontSize: 14, 
    marginBottom: 5 
  },
  card: {
    backgroundColor: COLORS.CARD,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  cardTitle: {
    color: COLORS.ACCENT,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10,
  },
  progressText: {
    color: COLORS.TEXT_MAIN,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricValue: {
    color: COLORS.TEXT_MAIN,
    fontSize: 18,
    fontWeight: 'bold',
  },
  metricLabel: {
    color: COLORS.TEXT_SUBTLE,
    fontSize: 14,
  },
  verticalSeparator: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.BORDER,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  interestChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.ACCENT,
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 14,
    margin: 4,
    backgroundColor: '#2d3436',
  },
  interestChipSelected: { 
    backgroundColor: COLORS.ACCENT 
  },
  interestText: {
    color: COLORS.TEXT_MAIN,
    marginLeft: 6,
    fontSize: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bioText: { 
    color: COLORS.TEXT_MAIN, 
    fontSize: 14, 
    lineHeight: 20,
    marginLeft: 8,
    flex: 1,
  },
  galleryImage: {
  width: '100%',
  height: 180,
  borderRadius: 15,
  },
  galleryNestedImage: {
    width: '100%',
    height: 85,
    borderRadius: 10,
  },
  submitButton: { 
    borderRadius: 20, 
    overflow: 'hidden', 
    marginTop: 10,
    width: '100%',
  },
  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 20,
  },
  submitButtonText: {
    color: COLORS.WHITE,
    fontSize: 17,
    fontWeight: 'bold',
  },
});