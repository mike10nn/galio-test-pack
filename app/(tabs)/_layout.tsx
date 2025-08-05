import { Tabs } from 'expo-router';
import { Platform, View } from 'react-native';
import Icon from '../../components/ui/ions/icon';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2E86AB',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 0,
          height: Platform.OS === 'ios' ? 150 : 100,
          paddingTop: Platform.OS === 'ios' ? 10 : 8,
          paddingBottom: Platform.OS === 'ios' ? 20 : 12,
          paddingHorizontal: 24,
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.1,
              shadowRadius: 8,
            },
            android: {
              elevation: 12,
            },
            web: {
              boxShadow: '0px -4px 12px rgba(0, 0, 0, 0.1)',
            },
          }),
        },
        tabBarItemStyle: {
          paddingVertical: 8,
          paddingHorizontal: 12,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: '600',
          marginTop: 8,
        },
        tabBarIconStyle: {
          marginBottom: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon name="home" color={color} size={focused ? size + 2 : size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="components"
        options={{
          title: 'Components',
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon name="appstore" color={color} size={focused ? size + 2 : size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="advanced"
        options={{
          title: 'Advanced',
          tabBarIcon: ({ color, size, focused }) => (
            <TabBarIcon name="setting" color={color} size={focused ? size + 2 : size} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

function TabBarIcon({ name, color, size, focused }: { name: string; color: string; size: number; focused?: boolean }) {
  // Map icon names to antdesign icons with better choices
  const iconMap: { [key: string]: string } = {
    'home': 'home',
    'appstore': 'appstore1',
    'setting': 'setting'
  };

  const iconName = iconMap[name] || 'question';
  
  return (
    <View style={{ 
      alignItems: 'center', 
      justifyContent: 'center',
      paddingVertical: 4,
    }}>
      <Icon 
        family="antdesign" 
        name={iconName} 
        size={size} 
        color={color} 
      />
      {focused && (
        <View style={{
          position: 'absolute',
          bottom: -6,
          width: 6,
          height: 6,
          borderRadius: 3,
          backgroundColor: color,
        }} />
      )}
    </View>
  );
} 