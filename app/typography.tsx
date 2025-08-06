import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import {Toast, DeckSwiper, Accordion, Card, Slider, Text as Typography, Button, Icon, Block} from 'galio-framework'


export default function TypographyScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Typography Components
        </Typography>
        <Typography p muted center>
          Text components with various styles and sizes
        </Typography>
      </View>

      {/* Typography Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          📝 Typography Components
        </Typography>
        
        {/* Headings */}
        <View style={styles.subsection}>
          <Typography h3 bold>Headings</Typography>
          <Typography h1>Heading 1 - Main Title</Typography>
          <Typography h2>Heading 2 - Section Title</Typography>
          <Typography h3>Heading 3 - Subsection</Typography>
          <Typography h4>Heading 4 - Minor Section</Typography>
          <Typography h5>Heading 5 - Small Section</Typography>
          <Typography h6>Heading 6 - Tiny Section</Typography>
        </View>

        {/* Text Styles */}
        <View style={styles.subsection}>
          <Typography h3 bold>Text Styles</Typography>
          <Typography p>Paragraph text - Normal body text</Typography>
          <Typography body>Body text - Smaller than paragraph</Typography>
          <Typography small>Small text - For captions and notes</Typography>
          <Typography p bold>Bold text - For emphasis</Typography>
          <Typography p italic>Italic text - For quotes or emphasis</Typography>
          <Typography p bold italic>Bold & Italic - Maximum emphasis</Typography>
        </View>

        {/* Text Colors */}
        <View style={styles.subsection}>
          <Typography h3 bold>Text Colors</Typography>
          <Typography p color="#FF6B6B">Red text</Typography>
          <Typography p color="#4ECDC4">Teal text</Typography>
          <Typography p color="#45B7D1">Blue text</Typography>
          <Typography p color="#96CEB4">Green text</Typography>
          <Typography p color="#FFEAA7">Yellow text</Typography>
          <Typography p muted>Muted text</Typography>
          <Typography p neutral>Neutral text</Typography>
        </View>

        {/* Text Alignment */}
        <View style={styles.subsection}>
          <Typography h3 bold>Text Alignment</Typography>
          <Typography p center>Center aligned text</Typography>
          <Typography p>Left aligned text (default)</Typography>
          <Typography p center color="#FF6B6B" bold>Centered bold red text</Typography>
        </View>

        {/* Custom Sizes */}
        <View style={styles.subsection}>
          <Typography h3 bold>Custom Sizes</Typography>
          <Typography size={8}>8px text</Typography>
          <Typography size={12}>12px text</Typography>
          <Typography size={16}>16px text</Typography>
          <Typography size={20}>20px text</Typography>
          <Typography size={24}>24px text</Typography>
          <Typography size={32}>32px text</Typography>
        </View>

        {/* Text with Shadow */}
        <View style={styles.subsection}>
          <Typography h3 bold>Text with Shadow</Typography>
          <Typography h2 shadow color="#2E86AB" center>
            Shadowed Text
          </Typography>
          <Typography p shadow color="#FF6B6B" center>
            Red shadowed text
          </Typography>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Typography Component Library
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
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 