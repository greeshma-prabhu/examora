import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Stack } from 'expo-router';

export default function ProfileScreen() {
  const settings = [
    { icon: '✏️', label: 'Edit profile & preferences' },
    { icon: '🔔', label: 'Notification settings' },
    { icon: '🌐', label: 'Language & voice (Kannada)' },
    { icon: '🔖', label: 'Saved jobs' },
    { icon: '📄', label: 'Download admit cards' },
    { icon: '❓', label: 'Help & FAQ' },
    { icon: '🔒', label: 'Privacy policy' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* HEADER */}
      <View style={{ backgroundColor: '#1A2C5B', padding: 16, paddingTop: 20, paddingBottom: 30 }}>
        <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
          My Profile
        </Text>
      </View>

      {/* PROFILE CARD - overlaps header */}
      <View style={{
        backgroundColor: 'white',
        marginHorizontal: 16,
        marginTop: -20,
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        borderWidth: 0.5,
        borderColor: '#eee'
      }}>
        <View style={{
          width: 70,
          height: 70,
          borderRadius: 35,
          backgroundColor: '#E6F1FB',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 10
        }}>
          <Text style={{ fontSize: 28 }}>👤</Text>
        </View>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1a1a1a' }}>
          Rahul Sharma
        </Text>
        <Text style={{ fontSize: 13, color: '#888', marginTop: 3 }}>
          rahul@email.com · Karnataka
        </Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
          <View style={{
            backgroundColor: '#E6F1FB',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 20
          }}>
            <Text style={{ fontSize: 11, color: '#185FA5', fontWeight: '500' }}>
              OBC
            </Text>
          </View>
          <View style={{
            backgroundColor: '#EAF3DE',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 20
          }}>
            <Text style={{ fontSize: 11, color: '#3B6D11', fontWeight: '500' }}>
              Graduate
            </Text>
          </View>
          <View style={{
            backgroundColor: '#EEEDFE',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 20
          }}>
            <Text style={{ fontSize: 11, color: '#534AB7', fontWeight: '500' }}>
              SSC · Banking
            </Text>
          </View>
        </View>
      </View>

      {/* STATS ROW */}
      <View style={{ flexDirection: 'row', gap: 10, marginHorizontal: 16, marginTop: 16 }}>
        {[
          { num: '7', label: 'Applied' },
          { num: '14', label: 'Eligible' },
          { num: '3', label: 'Saved' },
          { num: '2', label: 'Results' },
        ].map((stat) => (
          <View key={stat.label} style={{
            flex: 1,
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 12,
            alignItems: 'center',
            borderWidth: 0.5,
            borderColor: '#eee'
          }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#1A2C5B' }}>
              {stat.num}
            </Text>
            <Text style={{ fontSize: 10, color: '#888', marginTop: 2 }}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      {/* SETTINGS LIST */}
      <ScrollView style={{ marginTop: 16, marginHorizontal: 16 }}>
        <View style={{
          backgroundColor: 'white',
          borderRadius: 14,
          borderWidth: 0.5,
          borderColor: '#eee',
          overflow: 'hidden'
        }}>
          {settings.map((item, index, arr) => (
            <TouchableOpacity key={item.label}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 14,
                gap: 12,
                borderBottomWidth: index < arr.length - 1 ? 0.5 : 0,
                borderBottomColor: '#f0f0f0'
              }}>
              <Text style={{ fontSize: 16 }}>{item.icon}</Text>
              <Text style={{ flex: 1, fontSize: 14, color: '#1a1a1a' }}>
                {item.label}
              </Text>
              <Text style={{ color: '#ccc', fontSize: 16 }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SIGN OUT */}
        <TouchableOpacity style={{
          backgroundColor: 'white',
          borderRadius: 14,
          padding: 14,
          marginTop: 10,
          alignItems: 'center',
          borderWidth: 0.5,
          borderColor: '#eee'
        }}>
          <Text style={{ fontSize: 14, color: '#A32D2D', fontWeight: '500' }}>
            Sign out
          </Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}
