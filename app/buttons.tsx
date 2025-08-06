import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';


import {Toast, DeckSwiper, Accordion, Card, Slider, Text as Typography, Button, Icon} from 'galio-framework'

export default function ButtonsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Button Components
        </Typography>
        <Typography p muted center>
          Various button styles and interactions
        </Typography>
      </View>

      {/* Button Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          🔘 Button Components
        </Typography>

        {/* Button Colors */}
        <View style={styles.subsection}>
          <Typography h3 bold>Button Colors</Typography>
          <Button color="primary" style={styles.button}>
            <Typography color="white">Primary Button</Typography>
          </Button>
          <Button color="info" style={styles.button}>
            <Typography color="white">Info Button</Typography>
          </Button>
          <Button color="danger" style={styles.button}>
            <Typography color="white">Danger Button</Typography>
          </Button>
          <Button color="warning" style={styles.button}>
            <Typography color="white">Warning Button</Typography>
          </Button>
          <Button color="success" style={styles.button}>
            <Typography color="white">Success Button</Typography>
          </Button>
          <Button color="white" style={styles.button}>
            <Typography color="black">White Button</Typography>
          </Button>
          <Button color="black" style={styles.button}>
            <Typography color="white">Black Button</Typography>
          </Button>
          <Button color="transparent" style={StyleSheet.flatten([styles.button, { borderWidth: 1, borderColor: '#2E86AB' }])}>
            <Typography color="#2E86AB">Transparent Button</Typography>
          </Button>
        </View>

        {/* Button Sizes */}
        <View style={styles.subsection}>
          <Typography h3 bold>Button Sizes</Typography>
          <Button color="primary" size="large" style={styles.button}>
            <Typography color="white" bold>Large Button</Typography>
          </Button>
          <Button color="primary" style={styles.button}>
            <Typography color="white">Default Button</Typography>
          </Button>
          <Button color="primary" size="small" style={styles.button}>
            <Typography color="white" small>Small Button</Typography>
          </Button>
        </View>

        {/* Button with Icons */}
        <View style={styles.subsection}>
          <Typography h3 bold>Buttons with Icons</Typography>
          <Button 
            color="primary" 
            icon="heart" 
            iconFamily="antdesign"
            style={styles.button}
          >
            <Typography color="white">Like Button</Typography>
          </Button>
          <Button 
            color="success" 
            icon="check" 
            iconFamily="antdesign"
            style={styles.button}
          >
            <Typography color="white">Confirm Button</Typography>
          </Button>
          <Button 
            color="danger" 
            icon="close" 
            iconFamily="antdesign"
            style={styles.button}
          >
            <Typography color="white">Cancel Button</Typography>
          </Button>
          <Button 
            color="info" 
            icon="arrowright" 
            iconFamily="antdesign"
            iconRight
            style={styles.button}
          >
            <Typography color="white">Next Button</Typography>
          </Button>
        </View>

        {/* Icon Only Buttons */}
        <View style={styles.subsection}>
          <Typography h3 bold>Icon Only Buttons</Typography>
          <View style={styles.iconButtonRow}>
            <Button 
              color="primary" 
              icon="home" 
              iconFamily="antdesign"
              onlyIcon
              style={styles.iconButton}
            />
            <Button 
              color="success" 
              icon="check" 
              iconFamily="antdesign"
              onlyIcon
              style={styles.iconButton}
            />
            <Button 
              color="danger" 
              icon="close" 
              iconFamily="antdesign"
              onlyIcon
              style={styles.iconButton}
            />
            <Button 
              color="warning" 
              icon="star" 
              iconFamily="antdesign"
              onlyIcon
              style={styles.iconButton}
            />
          </View>
        </View>

        {/* Button States */}
        <View style={styles.subsection}>
          <Typography h3 bold>Button States</Typography>
          <Button color="primary" style={styles.button}>
            <Typography color="white">Normal Button</Typography>
          </Button>
          <Button color="primary" disabled style={styles.button}>
            <Typography color="white">Disabled Button</Typography>
          </Button>
          <Button color="primary" loading style={styles.button}>
            <Typography color="white">Loading Button</Typography>
          </Button>
          <Button color="primary" loading loadingSize="large" style={styles.button}>
            <Typography color="white">Large Loading</Typography>
          </Button>
        </View>

        {/* Round Buttons */}
        <View style={styles.subsection}>
          <Typography h3 bold>Round Buttons</Typography>
          <Button color="primary" round style={styles.button}>
            <Typography color="white">Round Button</Typography>
          </Button>
          <Button 
            color="success" 
            icon="check" 
            iconFamily="antdesign"
            round
            onlyIcon
            style={styles.iconButton}
          />
        </View>

        {/* Text Transform */}
        <View style={styles.subsection}>
          <Typography h3 bold>Text Transform</Typography>
          <Button color="primary" uppercase style={styles.button}>
            <Typography color="white">Uppercase Button</Typography>
          </Button>
          <Button color="primary" lowercase style={styles.button}>
            <Typography color="white">Lowercase Button</Typography>
          </Button>
          <Button color="primary" capitalize style={styles.button}>
            <Typography color="white">Capitalize Button</Typography>
          </Button>
        </View>

        {/* Shadowless Buttons */}
        <View style={styles.subsection}>
          <Typography h3 bold>Shadowless Buttons</Typography>
          <Button color="primary" shadowless style={styles.button}>
            <Typography color="white">No Shadow</Typography>
          </Button>
          <Button color="info" shadowless style={styles.button}>
            <Typography color="white">Flat Button</Typography>
          </Button>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Button Component Library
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
  button: {
    marginVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  iconButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  iconButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 