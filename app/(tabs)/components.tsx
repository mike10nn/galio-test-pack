import React from 'react';
import { ScrollView, StyleSheet, View, Platform } from 'react-native';
import Typography from '../../components/ui/ions/text';
import Button from '../../components/ui/atoms/Button';
import Icon from '../../components/ui/ions/icon';
import { useRouter } from 'expo-router';

export default function ComponentsScreen() {
  const router = useRouter();
  
  const components = [
    {
      title: 'Typography',
      subtitle: 'Text components and styles',
      icon: 'filetext1',
      color: '#4ECDC4',
      route: '/typography'
    },
    {
      title: 'Icons',
      subtitle: 'Icon library and usage',
      icon: 'star',
      color: '#45B7D1',
      route: '/icons'
    },
    {
      title: 'Buttons',
      subtitle: 'Interactive button components',
      icon: 'appstore1',
      color: '#96CEB4',
      route: '/buttons'
    },
    {
      title: 'Inputs',
      subtitle: 'Form input components',
      icon: 'edit',
      color: '#FFEAA7',
      route: '/inputs'
    },
    {
      title: 'Cards',
      subtitle: 'Content display cards',
      icon: 'creditcard',
      color: '#DDA0DD',
      route: '/cards'
    },
    {
      title: 'Forms',
      subtitle: 'Checkbox, Radio, Slider, Switch',
      icon: 'form',
      color: '#FF6B6B',
      route: '/forms'
    },
    {
      title: 'Navigation',
      subtitle: 'NavBar components',
      icon: 'enviromento',
      color: '#A8E6CF',
      route: '/navigation'
    },
    {
        title: 'Advanced',
        subtitle: 'Toast, DeckSwiper, Accordion',
        icon: 'rocket',
        color: '#FF8E53',
        route: '/advanced'
    }
  ];
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          UI Components
        </Typography>
        <Typography p muted center>
          Explore individual component categories
        </Typography>
      </View>
      
      {/* Components Grid */}
      <View style={styles.componentsSection}>
        <View style={styles.componentsGrid}>
          {components.map((component, index) => (
            <View key={index} style={styles.componentCard}>
              <Button 
                color="white"
                style={[styles.componentButton, { borderLeftColor: component.color }] as any}
                onPress={() => router.push(component.route as any)}
              >
                <View style={styles.componentContent}>
                  <View style={[styles.iconContainer, { backgroundColor: component.color }]}>
                    <Icon 
                      family="antdesign" 
                      name={component.icon} 
                      size={20} 
                      color="white" 
                    />
                  </View>
                  <View style={styles.componentText}>
                    <Typography h5 bold color="#2E86AB">
                      {component.title}
                    </Typography>
                    <Typography small muted>
                      {component.subtitle}
                    </Typography>
                  </View>
                  <Icon 
                    family="antdesign" 
                    name="right" 
                    size={14} 
                    color="#6C757D" 
                  />
                </View>
              </Button>
            </View>
          ))}
        </View>
      </View>
      
      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Select a component category to explore
        </Typography>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  componentsSection: {
    padding: 20,
  },
  componentsGrid: {
    gap: 12,
  },
  componentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    height: 80,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
      },
    }),
  },
  componentButton: {
    borderLeftWidth: 4,
    borderRadius: 12,
    height: 60,
    width: '70%',
    padding: 0,
  },
  componentContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  componentText: {
    flex: 1,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 