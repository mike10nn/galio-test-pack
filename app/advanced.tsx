import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import {Toast, DeckSwiper, Accordion, Card,Slider, Text as Typography, Button, Icon} from 'galio-framework'

export default function AdvancedScreen() {
  const [toastVisible, setToastVisible] = React.useState(false);
  const [toastMessage, setToastMessage] = React.useState('');
  const [toastColor, setToastColor] = React.useState('primary');
  const [toastPosition, setToastPosition] = React.useState<'top' | 'center' | 'bottom'>('top');
  const [swipeCount, setSwipeCount] = React.useState(0);
  const [swipeDirection, setSwipeDirection] = React.useState('');
  const [value, setValue] = React.useState('');
  const [sliderValue, setSliderValue] = React.useState<number>(0);
  const [sliderValues, setSliderValues] = React.useState({
    basic: 50,
    customRange: 75,
    stepped: 25,
    disabled: 40,
    customColor: 30,
    smallRange: 2,
    largeRange: 500,
    negativeRange: -25,
  });

  const handleSliderChange = (key: string, value: number) => {
    setSliderValues(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const showToast = (message: string, color: string = 'primary', position: 'top' | 'center' | 'bottom' = 'top') => {
    console.log('showToast called:', { message, color, position });
    setToastMessage(message);
    setToastColor(color);
    setToastPosition(position);
    setToastVisible(true);
    
    console.log('Toast state set to visible');
    
    setTimeout(() => {
      console.log('Hiding toast after 3 seconds');
      setToastVisible(false);
    }, 3000);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Typography h4 bold center color="#2E86AB">
            Advanced Components
          </Typography>
          <Typography p muted center>
            Toast, DeckSwiper, Accordion and other advanced components
          </Typography>
        </View>

        <View style={styles.section}>
          <Typography h4 bold color="#2E86AB">
            🍞 Toast Components
          </Typography>

          <View style={styles.subsection}>
            <Typography h4 bold>Toast Controls</Typography>
            <Typography p muted>
              Click buttons below to show different types of toasts
            </Typography>
            
            <Button 
              color="danger" 
              onPress={() => {
                console.log('Test button pressed');
                setToastVisible(true);
                setToastMessage('Test toast message');
                setToastColor('danger');
              }}
              style={styles.button}
            >
              <Typography color="white">Test Toast (Simple)</Typography>
            </Button>
            
            <View style={styles.buttonRow}>
              <Button 
                color="primary" 
                onPress={() => showToast('This is a primary toast message!', 'primary', 'top')}
                style={styles.smallButton}
              >
                <Typography color="white">Primary Toast</Typography>
              </Button>
              
              <Button 
                color="success" 
                onPress={() => showToast('Success! Operation completed successfully.', 'success', 'center')}
                style={styles.smallButton}
              >
                <Typography color="white">Success Toast</Typography>
              </Button>
            </View>
            
            <View style={styles.buttonRow}>
              <Button 
                color="warning" 
                onPress={() => showToast('Warning: Please check your input.', 'warning', 'bottom')}
                style={styles.smallButton}
              >
                <Typography color="white">Warning Toast</Typography>
              </Button>
              
              <Button 
                color="error" 
                onPress={() => showToast('Error: Something went wrong!', 'error', 'top')}
                style={styles.smallButton}
              >
                <Typography color="white">Error Toast</Typography>
              </Button>
            </View>
            
            <View style={styles.buttonRow}>
              <Button 
                color="info" 
                onPress={() => showToast('Info: Here is some helpful information.', 'info', 'center')}
                style={styles.smallButton}
              >
                <Typography color="white">Info Toast</Typography>
              </Button>
              
              <Button 
                color="black" 
                onPress={() => showToast('Custom: This is a custom colored toast!', 'warning', 'bottom')}
                style={styles.smallButton}
              >
                <Typography color="white">Custom Toast</Typography>
              </Button>
            </View>
          </View>

          <View style={styles.subsection}>
            <Typography h4 bold>Toast Positions</Typography>
            <Typography p muted>
              Test different toast positions
            </Typography>
            
            <View style={styles.buttonRow}>
              <Button 
                color="primary" 
                onPress={() => showToast('Top position toast', 'primary', 'top')}
                style={styles.smallButton}
              >
                <Typography color="white">Top</Typography>
              </Button>
              
              <Button 
                color="primary" 
                onPress={() => showToast('Center position toast', 'primary', 'center')}
                style={styles.smallButton}
              >
                <Typography color="white">Center</Typography>
              </Button>
              
              <Button 
                color="primary" 
                onPress={() => showToast('Bottom position toast', 'primary', 'bottom')}
                style={styles.smallButton}
              >
                <Typography color="white">Bottom</Typography>
              </Button>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Typography h4 bold color="#2E86AB">
            📋 Accordion Components
          </Typography>

          {/* Basic Accordion */}
          <View style={styles.subsection}>
            <Typography h4 bold>Basic Accordion</Typography>
            <Typography p muted>
              Simple accordion with expandable content sections
            </Typography>
            <Accordion
              dataArray={[
                {
                  title: "Getting Started",
                  content: "Learn the basics of React Native development, including setup, components, and navigation patterns."
                },
                {
                  title: "Component Library",
                  content: "Explore our comprehensive component library with pre-built UI elements for faster development."
                },
                {
                  title: "Best Practices",
                  content: "Follow industry best practices for React Native development, performance optimization, and code organization."
                }
              ]}
              icon={{
                name: "plus",
                family: "antdesign",
                size: 16,
                color: "#2E86AB"
              }}
              expandedIcon={{
                name: "minus",
                family: "antdesign",
                size: 16,
                color: "#2E86AB"
              }}
              style={styles.accordion}
            />
          </View>

          {/* Accordion with Custom Styling */}
          <View style={styles.subsection}>
            <Typography h4 bold>Custom Styled Accordion</Typography>
            <Typography p muted>
              Accordion with custom header and content styling
            </Typography>
            <Accordion
              dataArray={[
                {
                  title: "Advanced Features",
                  content: "Discover advanced React Native features like navigation, state management, and performance optimization techniques."
                },
                {
                  title: "Testing Strategies",
                  content: "Learn about different testing approaches including unit tests, integration tests, and end-to-end testing for React Native apps."
                },
                {
                  title: "Deployment Guide",
                  content: "Step-by-step guide to deploying your React Native app to both iOS App Store and Google Play Store."
                }
              ]}
              headerStyle={{
                backgroundColor: '#f8f9fa',
                borderRadius: 8,
                marginVertical: 4,
                padding: 12
              }}
              contentStyle={{
                backgroundColor: '#ffffff',
                padding: 16,
                borderRadius: 8,
                marginTop: 4,
                borderLeftWidth: 3,
                borderLeftColor: '#2E86AB'
              }}
              style={styles.accordion}
            />
          </View>

          {/* Interactive Accordion */}
          <View style={styles.subsection}>
            <Typography h4 bold>Interactive Accordion</Typography>
            <Typography p muted>
              Accordion with event handlers for open/close events
            </Typography>
            <Accordion
              dataArray={[
                {
                  title: "Click to expand this section",
                  content: "This accordion item demonstrates the smooth animation and interaction. Try clicking on different items to see the expand/collapse behavior."
                },
                {
                  title: "Another interactive item",
                  content: "Notice how only one item can be expanded at a time. This creates a clean, organized interface for displaying related information."
                },
                {
                  title: "Smooth animations",
                  content: "The accordion uses React Native's Animated API to provide smooth transitions when expanding and collapsing content."
                }
              ]}
              onAccordionOpen={(item, index) => {
                console.log(`Opened: ${item.title} at index ${index}`);
              }}
              onAccordionClose={(item, index) => {
                console.log(`Closed: ${item.title} at index ${index}`);
              }}
              style={styles.accordion}
            />
          </View>

          {/* Accordion with Pre-opened Item */}
          <View style={styles.subsection}>
            <Typography h4 bold>Pre-opened Accordion</Typography>
            <Typography p muted>
              Accordion with a pre-expanded item
            </Typography>
            <Accordion
              dataArray={[
                {
                  title: "This item starts expanded",
                  content: "This accordion item is pre-opened to show important information immediately when the component loads."
                },
                {
                  title: "Collapsed by default",
                  content: "This item starts collapsed and can be expanded by clicking on the header."
                },
                {
                  title: "Another collapsed item",
                  content: "You can have multiple items in the accordion, with one or more pre-opened as needed."
                }
              ]}
              opened={0}
              style={styles.accordion}
            />
          </View>
        </View>

          <Typography h4 bold color="#2E86AB">
            🃏 DeckSwiper Components
          </Typography>

          {/* DeckSwiper Section */}
        <View style={styles.section}>
          <Typography h2 bold color="#2E86AB">
            🃏 DeckSwiper Components
          </Typography>

          {/* Basic DeckSwiper */}
          <View style={styles.subsection}>
            <Typography h3 bold>Basic DeckSwiper</Typography>
            <Typography p muted>
              Swipe left or right to navigate through cards. Swipe count: {swipeCount} | Last direction: {swipeDirection}
            </Typography>
            <View style={styles.deckSwiperContainer}>
              <DeckSwiper
                onSwipeRight={() => {
                  setSwipeCount(prev => prev + 1);
                  setSwipeDirection('Right');
                }}
                onSwipeLeft={() => {
                  setSwipeCount(prev => prev + 1);
                  setSwipeDirection('Left');
                }}
                components={[
                  <Card 
                    title="Card 1" 
                    caption="Swipe me right or left!"
                    avatar="https://via.placeholder.com/40x40/FF6B6B/FFFFFF?text=1"
                    style={styles.swipeCard}
                  />,
                  <Card 
                    title="Card 2" 
                    caption="Keep swiping to see more!"
                    avatar="https://via.placeholder.com/40x40/4ECDC4/FFFFFF?text=2"
                    style={styles.swipeCard}
                  />,
                  <Card 
                    title="Card 3" 
                    caption="Almost there!"
                    avatar="https://via.placeholder.com/40x40/45B7D1/FFFFFF?text=3"
                    style={styles.swipeCard}
                  />,
                  <Card 
                    title="Card 4" 
                    caption="Last card! Reset to start over."
                    avatar="https://via.placeholder.com/40x40/96CEB4/FFFFFF?text=4"
                    style={styles.swipeCard}
                  />
                ]}
                style={styles.deckSwiper}
              />
            </View>
            <Button 
              color="primary" 
              onPress={() => {
                setSwipeCount(0);
                setSwipeDirection('');
              }}
              style={styles.button}
            >
              <Typography color="white">Reset Counter</Typography>
            </Button>
          </View>

          {/* Custom Styled DeckSwiper */}
          <View style={styles.subsection}>
            <Typography h3 bold>Custom Styled DeckSwiper</Typography>
            <View style={styles.deckSwiperContainer}>
              <DeckSwiper
                onSwipeRight={() => alert('Swiped Right!')}
                onSwipeLeft={() => alert('Swiped Left!')}
                focusedElementStyle={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                  elevation: 8,
                }}
                nextElementStyle={{
                  opacity: 0.7,
                  transform: [{ scale: 0.9 }],
                }}
                components={[
                  <View style={[styles.customCard, { backgroundColor: '#FF6B6B' }]}>
                    <Icon family="antdesign" name="heart" size={50} color="white" />
                    <Typography h4 bold color="white" center>
                      Love Card
                    </Typography>
                    <Typography p color="white" center>
                      Swipe to see more emotions
                    </Typography>
                  </View>,
                  <View style={[styles.customCard, { backgroundColor: '#4ECDC4' }]}>
                    <Icon family="antdesign" name="smileo" size={50} color="white" />
                    <Typography h4 bold color="white" center>
                      Happy Card
                    </Typography>
                    <Typography p color="white" center>
                      Keep the good vibes going!
                    </Typography>
                  </View>,
                  <View style={[styles.customCard, { backgroundColor: '#45B7D1' }]}>
                    <Icon family="antdesign" name="star" size={50} color="white" />
                    <Typography h4 bold color="white" center>
                      Star Card
                    </Typography>
                    <Typography p color="white" center>
                      You're doing great!
                    </Typography>
                  </View>
                ]}
                style={styles.deckSwiper}
              />
            </View>
          </View>

          {/* Interactive DeckSwiper */}
          <View style={styles.subsection}>
            <Typography h3 bold>Interactive DeckSwiper</Typography>
            <Typography p muted>
              This deck shows different content based on swipe direction
            </Typography>
            <View style={styles.deckSwiperContainer}>
              <DeckSwiper
                onSwipeRight={() => setValue('You swiped RIGHT! 👍')}
                onSwipeLeft={() => setValue('You swiped LEFT! 👎')}
                swipeThreshold={80}
                components={[
                  <View style={[styles.interactiveCard, { backgroundColor: '#F39C12' }]}>
                    <Typography h3 bold color="white" center>
                      Interactive Card
                    </Typography>
                    <Typography p color="white" center>
                      Swipe right for 👍 or left for 👎
                    </Typography>
                    <Typography p color="white" center>
                      {value || 'Swipe to see the result!'}
                    </Typography>
                  </View>,
                  <View style={[styles.interactiveCard, { backgroundColor: '#9B59B6' }]}>
                    <Typography h3 bold color="white" center>
                      Another Interactive Card
                    </Typography>
                    <Typography p color="white" center>
                      Keep swiping to explore more!
                    </Typography>
                  </View>
                ]}
                style={styles.deckSwiper}
              />
            </View>
          </View>

          {/* Compact DeckSwiper */}
          <View style={styles.subsection}>
            <Typography h3 bold>Compact DeckSwiper</Typography>
            <View style={styles.deckSwiperContainer}>
              <DeckSwiper
                cardWidth={200}
                swipeThreshold={50}
                components={[
                  <View style={[styles.compactCard, { backgroundColor: '#E74C3C' }]}>
                    <Typography h5 bold color="white" center>
                      Compact
                    </Typography>
                  </View>,
                  <View style={[styles.compactCard, { backgroundColor: '#2ECC71' }]}>
                    <Typography h5 bold color="white" center>
                      Small
                    </Typography>
                  </View>,
                  <View style={[styles.compactCard, { backgroundColor: '#3498DB' }]}>
                    <Typography h5 bold color="white" center>
                      Cards
                    </Typography>
                  </View>
                ]}
                style={styles.deckSwiper}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Typography h4 bold color="#2E86AB">
            🎚️ Slider Components
          </Typography>
          
          {/* Basic Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Basic Slider</Typography>
            <Typography p muted>
              Standard slider with 0-100 range.
            </Typography>
            <Slider
              value={sliderValues.basic}
              onValueChange={(value) => handleSliderChange('basic', value)}
              minimumValue={0}
              maximumValue={100}
              activeColor="#2E86AB"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.basic}
            </Typography>
          </View>

          {/* Custom Range Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Custom Range Slider</Typography>
            <Typography p muted>
              Slider with custom range (0-200).
            </Typography>
            <Slider
              value={sliderValues.customRange}
              onValueChange={(value) => handleSliderChange('customRange', value)}
              minimumValue={0}
              maximumValue={200}
              activeColor="#FF6B6B"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.customRange}
            </Typography>
          </View>

          {/* Stepped Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Stepped Slider</Typography>
            <Typography p muted>
              Slider with step increments of 5.
            </Typography>
            <Slider
              value={sliderValues.stepped}
              onValueChange={(value) => handleSliderChange('stepped', value)}
              minimumValue={0}
              maximumValue={100}
              step={5}
              activeColor="#4ECDC4"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.stepped} (step: 5)
            </Typography>
          </View>

          {/* Disabled Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Disabled Slider</Typography>
            <Typography p muted>
              Slider in disabled state.
            </Typography>
            <Slider
              value={sliderValues.disabled}
              onValueChange={(value) => handleSliderChange('disabled', value)}
              minimumValue={0}
              maximumValue={100}
              disabled={true}
              activeColor="#95A5A6"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.disabled} (disabled)
            </Typography>
          </View>

          {/* Custom Color Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Custom Color Slider</Typography>
            <Typography p muted>
              Slider with custom colors and styling.
            </Typography>
            <Slider
              value={sliderValues.customColor}
              onValueChange={(value) => handleSliderChange('customColor', value)}
              minimumValue={0}
              maximumValue={100}
              activeColor="#9B59B6"
              containerStyle={StyleSheet.flatten([styles.slider, { backgroundColor: '#F8F9FA' }])}
              trackStyle={{ height: 6, borderRadius: 3 }}
              thumbStyle={{ 
                width: 30, 
                height: 30, 
                borderRadius: 15,
                borderWidth: 3,
                borderColor: '#9B59B6',
                backgroundColor: '#FFFFFF'
              }}
            />
            <Typography p muted>
              Current value: {sliderValues.customColor}
            </Typography>
          </View>

          {/* Small Range Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Small Range Slider</Typography>
            <Typography p muted>
              Slider with small range (0-10).
            </Typography>
            <Slider
              value={sliderValues.smallRange}
              onValueChange={(value) => handleSliderChange('smallRange', value)}
              minimumValue={0}
              maximumValue={10}
              step={1}
              activeColor="#E67E22"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.smallRange}
            </Typography>
          </View>

          {/* Large Range Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Large Range Slider</Typography>
            <Typography p muted>
              Slider with large range (0-1000).
            </Typography>
            <Slider
              value={sliderValues.largeRange}
              onValueChange={(value) => handleSliderChange('largeRange', value)}
              minimumValue={0}
              maximumValue={1000}
              step={10}
              activeColor="#E74C3C"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.largeRange}
            </Typography>
          </View>

          {/* Negative Range Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Negative Range Slider</Typography>
            <Typography p muted>
              Slider with negative range (-50 to 50).
            </Typography>
            <Slider
              value={sliderValues.negativeRange}
              onValueChange={(value) => handleSliderChange('negativeRange', value)}
              minimumValue={-50}
              maximumValue={50}
              step={5}
              activeColor="#34495E"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValues.negativeRange}
            </Typography>
          </View>

          {/* Decimal Step Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Decimal Step Slider</Typography>
            <Typography p muted>
              Slider with decimal step increments (0.1).
            </Typography>
            <Slider
              value={sliderValue}
              onValueChange={(value) => setSliderValue(value)}
              minimumValue={0}
              maximumValue={1}
              step={0.1}
              activeColor="#16A085"
              containerStyle={styles.slider}
            />
            <Typography p muted>
              Current value: {sliderValue.toFixed(1)}
            </Typography>
          </View>

          {/* Compact Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Compact Slider</Typography>
            <Typography p muted>
              Slider with compact styling and smaller dimensions.
            </Typography>
            <Slider
              value={sliderValues.basic}
              onValueChange={(value) => handleSliderChange('basic', value)}
              minimumValue={0}
              maximumValue={100}
              activeColor="#F39C12"
              containerStyle={StyleSheet.flatten([styles.slider, { height: 30 }])}
              trackStyle={{ height: 3, borderRadius: 1.5 }}
              thumbStyle={{ 
                width: 20, 
                height: 20, 
                borderRadius: 10,
                borderWidth: 2,
                borderColor: '#F39C12',
                backgroundColor: '#FFFFFF'
              }}
            />
            <Typography p muted>
              Current value: {sliderValues.basic}
            </Typography>
          </View>

          {/* Accessibility Slider */}
          <View style={styles.subsection}>
            <Typography h4 bold>Accessibility Slider</Typography>
            <Typography p muted>
              Slider with custom accessibility labels and hints.
            </Typography>
            <Slider
              value={sliderValues.basic}
              onValueChange={(value) => handleSliderChange('basic', value)}
              minimumValue={0}
              maximumValue={100}
              activeColor="#8E44AD"
              containerStyle={styles.slider}
              accessibilityLabel="Volume control slider"
              accessibilityHint="Drag to adjust volume level from 0 to 100"
            />
            <Typography p muted>
              Current value: {sliderValues.basic}
            </Typography>
          </View>

          {/* Interactive Example */}
          <View style={styles.subsection}>
            <Typography h4 bold>Interactive Example</Typography>
            <Typography p muted>
              All slider values: Basic: {sliderValues.basic} | Custom: {sliderValues.customRange} | Stepped: {sliderValues.stepped} | Color: {sliderValues.customColor} | Small: {sliderValues.smallRange} | Large: {sliderValues.largeRange} | Negative: {sliderValues.negativeRange}
            </Typography>
            <Button 
              color="primary" 
              onPress={() => setSliderValues({
                basic: 50,
                customRange: 75,
                stepped: 25,
                disabled: 40,
                customColor: 30,
                smallRange: 2,
                largeRange: 500,
                negativeRange: -25,
              })}
              style={styles.button}
            >
              <Typography color="white">Reset All Sliders</Typography>
            </Button>
          </View>
        </View>


        <View style={styles.footer}>
          <Typography p center muted>
            Advanced Component Library
          </Typography>
          <Typography small center muted>
            Built with React Native & TypeScript
          </Typography>
        </View>
      </ScrollView>

      {/* Toast rendered outside ScrollView to ensure proper positioning */}
      <Toast
        isShow={toastVisible}
        color={toastColor}
        positionIndicator={toastPosition}
        positionOffset={100}
      >
        {toastMessage}
      </Toast>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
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
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
    gap: 8,
  },
  smallButton: {
    marginVertical: 5,
    borderRadius: 5,
    flex: 1,
    minWidth: 0,
    marginHorizontal: 4,
  },
  button: {
    marginVertical: 8,
    borderRadius: 8,
    alignSelf: 'stretch',
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
  accordion: {
    marginVertical: 8,
    borderRadius: 8,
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
  
  deckSwiper: {
    height: 300,
    marginVertical: 10,
  },
  deckSwiperContainer: {
    height: 300,
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swipeCard: {
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: '#E5E5E5',
    backgroundColor: '#ffffff',
    width: '100%',
    height: 250,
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
  customCard: {
    width: '100%',
    height: 250,
    borderRadius: 16,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      } as any,
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
      },
    }),
  },
  interactiveCard: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
      } as any,
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.15)',
      },
    }),
  },
  compactCard: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  slider: {
    width: '100%',
    height: 50,
    marginVertical: 10,
  },
}); 