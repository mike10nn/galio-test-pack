import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import {Toast, DeckSwiper, Accordion, Card, Slider, Text as Typography, Button, Icon, Block} from 'galio-framework'

export default function IconsScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Icon Components
        </Typography>
        <Typography p muted center>
          Various icon families and styles
        </Typography>
      </View>

      {/* Icon Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          🎨 Icon Components
        </Typography>

        {/* Different Icon Families */}
        <View style={styles.subsection}>
          <Typography h3 bold>Icon Families</Typography>
          <View style={styles.iconRow}>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="hearto" size={30} color="#FF6B6B" />
              <Typography small center>AntDesign</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="entypo" name="star" size={30} color="#FFD93D" />
              <Typography small center>Entypo</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="evilicons" name="like" size={30} color="#4ECDC4" />
              <Typography small center>EvilIcons</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="feather" name="home" size={30} color="#45B7D1" />
              <Typography small center>Feather</Typography>
            </View>
          </View>

          <View style={styles.iconRow}>
            <View style={styles.iconItem}>
              <Icon family="font-awesome" name="star" size={30} color="#FF6B6B" />
              <Typography small center>FontAwesome</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="foundation" name="social-twitter" size={30} color="#1DA1F2" />
              <Typography small center>Foundation</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="ionicon" name="heart" size={30} color="#FF6B6B" />
              <Typography small center>Ionicons</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="material" name="favorite" size={30} color="#E91E63" />
              <Typography small center>MaterialIcons</Typography>
            </View>
          </View>
        </View>

        {/* Icon Sizes */}
        <View style={styles.subsection}>
          <Typography h3 bold>Icon Sizes</Typography>
          <View style={styles.iconRow}>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="star" size={16} color="#FFD93D" />
              <Typography small center>16px</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="star" size={24} color="#FFD93D" />
              <Typography small center>24px</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="star" size={32} color="#FFD93D" />
              <Typography small center>32px</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="star" size={48} color="#FFD93D" />
              <Typography small center>48px</Typography>
            </View>
          </View>
        </View>

        {/* Icon Colors */}
        <View style={styles.subsection}>
          <Typography h3 bold>Icon Colors</Typography>
          <View style={styles.iconRow}>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="hearto" size={30} color="#FF6B6B" />
              <Typography small center>Red</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="hearto" size={30} color="#4ECDC4" />
              <Typography small center>Teal</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="hearto" size={30} color="#45B7D1" />
              <Typography small center>Blue</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="hearto" size={30} color="#96CEB4" />
              <Typography small center>Green</Typography>
            </View>
          </View>
        </View>

        {/* Popular Icons */}
        <View style={styles.subsection}>
          <Typography h3 bold>Popular Icons</Typography>
          <View style={styles.iconRow}>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="home" size={30} color="#2E86AB" />
              <Typography small center>Home</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="user" size={30} color="#2E86AB" />
              <Typography small center>User</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="setting" size={30} color="#2E86AB" />
              <Typography small center>Settings</Typography>
            </View>
            <View style={styles.iconItem}>
              <Icon family="antdesign" name="search1" size={30} color="#2E86AB" />
              <Typography small center>Search</Typography>
            </View>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Icon Component Library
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
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  iconItem: {
    alignItems: 'center',
    padding: 10,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 