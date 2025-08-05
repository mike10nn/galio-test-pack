import React from 'react';
import { Platform, ScrollView, StyleSheet, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Card from '../components/Card';
import Typography from '../components/ui/ions/text';
import Block from '../components/Block';

const { width } = Dimensions.get('window');

const cards = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1494252713559-f26b4bf0b174?w=840&q=300',
    avatar: 'http://i.pravatar.cc/100',
    title: 'Christopher Moon',
    caption: '138 minutes ago',
    location: 'Los Angeles, CA',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1503631285924-e1544dce8b28?&w=1200&h=1600&fit=crop&crop=entropy&q=300',
    avatar: 'http://i.pravatar.cc/100',
    title: 'Christopher Moon',
    caption: '138 minutes ago',
    location: 'Los Angeles, CA',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1497802176320-541c8e8de98d?&w=1600&h=900&fit=crop&crop=entropy&q=300',
    avatar: 'http://i.pravatar.cc/100',
    title: 'Christopher Moon',
    caption: '138 minutes ago',
    location: 'Los Angeles, CA',
    padded: true,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1490049350474-498de43bc885?&w=1600&h=900&fit=crop&crop=entropy&q=300',
    avatar: 'http://i.pravatar.cc/100',
    title: 'Christopher Moon',
    caption: '138 minutes ago',
    location: 'Los Angeles, CA',
    padded: true,
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1493612216891-65cbf3b5c420?&w=1500&h=900&fit=crop&crop=entropy&q=300',
    avatar: 'http://i.pravatar.cc/100',
    title: 'Christopher Moon',
    caption: '138 minutes ago',
    full: true,
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1506321806993-0e39f809ae59?&w=1500&h=1900&fit=crop&crop=entropy&q=300',
    avatar: 'http://i.pravatar.cc/100',
    title: 'Christopher Moon',
    caption: '138 minutes ago',
    full: true,
  },
];

export default function CardsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Card Components
        </Typography>
        <Typography p muted center>
          Various card layouts and styles with real images
        </Typography>
      </View>

      {/* Original Galio Cards Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          🃏 Galio Cards
        </Typography>
        <Typography p muted>
          Cards with real Unsplash images and LinearGradient effects
        </Typography>
        
        <View style={styles.cardsContainer}>
          <Block flex space="between">
            {cards && cards.map((card, id) => (
              <Card
                key={`card-${card.image}`}
                flex
                borderless
                shadowColor="#000"
                titleColor={card.full ? '#FFFFFF' : undefined}
                style={styles.card}
                title={card.title}
                caption={card.caption}
                location={card.location}
                avatar={`${card.avatar}?${id}`}
                image={card.image}
                imageStyle={card.padded ? styles.rounded : undefined}
                imageBlockStyle={card.padded ? { padding: 8 } : card.full ? {} : styles.noRadius}
                footerStyle={card.full ? styles.full : undefined}
              >
                {card.full ? (
                  <LinearGradient 
                    colors={['transparent', 'rgba(0,0,0, 0.8)']} 
                    style={styles.gradient} 
                  />
                ) : null}
              </Card>
            ))}
          </Block>
        </View>
      </View>

      {/* Basic Cards Section */}
      <View style={styles.section}>
        
        {/* Business Card */}
        <View style={styles.subsection}>
          <Typography h3 bold>Business Card</Typography>
          <Card 
            title="Business Card"
            caption="Professional business meeting"
            location="New York, NY"
            locationColor="#2ECC71"
            avatar="https://via.placeholder.com/40x40/9B59B6/FFFFFF?text=BS"
            style={styles.basicCard}
          />
        </View>
      </View>

      {/* Card Grid Section */}
      <View style={styles.section}>
        <Typography h2 bold color="#2E86AB">
          📱 Card Grid
        </Typography>

        <View style={styles.cardGrid}>
          <Card 
            title="Card 1"
            caption="First card in grid"
            avatar="https://via.placeholder.com/40x40/FF6B6B/FFFFFF?text=1"
            style={styles.smallCard}
          />
          <Card 
            title="Card 2"
            caption="Second card in grid"
            avatar="https://via.placeholder.com/40x40/4ECDC4/FFFFFF?text=2"
            style={styles.smallCard}
          />
          <Card 
            title="Card 3"
            caption="Third card in grid"
            avatar="https://via.placeholder.com/40x40/45B7D1/FFFFFF?text=3"
            style={styles.smallCard}
          />
          <Card 
            title="Card 4"
            caption="Fourth card in grid"
            avatar="https://via.placeholder.com/40x40/96CEB4/FFFFFF?text=4"
            style={styles.smallCard}
          />
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Card Component Library
        </Typography>
        <Typography small center muted>
          Built with React Native & TypeScript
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
    paddingTop: 40,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  section: {
    margin: 16,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: '#E5E5E5',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      } as any,
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
      },
    }),
  },
  subsection: {
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  cardsContainer: {
    width: '100%',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  card: {
    backgroundColor: '#ffffff',
    width: width - 32,
    marginVertical: 7,
    elevation: 2,
  },
  basicCard: {
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#E5E5E5',
    backgroundColor: '#ffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      } as any,
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  smallCard: {
    width: '45%', // Adjust as needed for grid layout
    marginVertical: 10,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#E5E5E5',
    backgroundColor: '#ffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      } as any,
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  full: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
  },
  noRadius: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  rounded: {
    borderRadius: 3,
  },
  gradient: {
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    position: 'absolute',
    overflow: 'hidden',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 