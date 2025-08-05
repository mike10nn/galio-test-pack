import React from 'react';
import { ScrollView, StyleSheet, View, Platform } from 'react-native';
import Typography from '../../components/ui/ions/text';
import Button from '../../components/ui/atoms/Button';
import Icon from '../../components/ui/ions/icon';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  
  const components = [
    {
      title: 'Typography',
      subtitle: 'Text components and styles',
      icon: 'text',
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
      icon: 'hand-pointer-o',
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
      icon: 'credit-card',
      color: '#DDA0DD',
      route: '/cards'
    },
    {
      title: 'Forms',
      subtitle: 'Checkbox, Radio, Slider, Switch',
      icon: 'check-square-o',
      color: '#FF6B6B',
      route: '/forms'
    },
    {
      title: 'Navigation',
      subtitle: 'NavBar components',
      icon: 'bars',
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
      
      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Typography h4 bold center color="#2E86AB" style={styles.sectionTitle}>
          Why GalioModern?
        </Typography>
        <Typography h5 center color="#6C757D" style={styles.heroSubtitle}>
            Component Library
        </Typography>
        
        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <Icon 
              family="antdesign" 
              name="checkcircleo" 
              size={28} 
              color="#28A745" 
              style={styles.featureIcon}
            />
            <Typography h5 bold center color="#2E86AB">
              TypeScript Ready
            </Typography>
            <Typography small muted center>
              Full TypeScript support with proper type definitions
            </Typography>
          </View>
          
          <View style={styles.featureCard}>
            <Icon 
              family="antdesign" 
              name="mobile1" 
              size={28} 
              color="#007BFF" 
              style={styles.featureIcon}
            />
            <Typography h5 bold center color="#2E86AB">
              Cross Platform
            </Typography>
            <Typography small muted center>
              Works seamlessly on iOS, Android, and Web
            </Typography>
          </View>
        </View>
      </View>
      
      {/* Components Grid */}
      <View style={styles.componentsSection}>
        <Typography h4 bold center color="#2E86AB" style={styles.sectionTitle}>
          Explore Components
        </Typography>
        <Typography p muted center style={styles.sectionSubtitle}>
          Click on any component to see it in action
        </Typography>
        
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
                      family="fontawesome" 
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
      
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  hero: {
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 40,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  heroContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroIcon: {
    marginBottom: 16,
  },
  heroTitle: {
    marginBottom: 8,
  },
  heroSubtitle: {
    marginBottom: 16,
  },
  heroDescription: {
    maxWidth: 300,
    lineHeight: 24,
  },
  componentsSection: {
    padding: 20,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  sectionSubtitle: {
    marginBottom: 24,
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
  featuresSection: {
    padding: 20,
    backgroundColor: '#ffffff',
    marginTop: 20,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginTop: 20,
  },
  featureCard: {
    width: '40%',
    alignItems: 'center',
    padding: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginBottom: 16,
  },
  featureIcon: {
    marginBottom: 12,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
  footerSubtext: {
    marginTop: 8,
  },
});