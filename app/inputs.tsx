import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import {Toast, Input, DeckSwiper, Accordion, Card, Slider, Text as Typography, Button, Icon, Block} from 'galio-framework'

export default function InputsScreen() {
  const [value, setValue] = React.useState('');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Input Components
        </Typography>
        <Typography p muted center>
          Form input components with various styles
        </Typography>
      </View>

      {/* Input Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          📝 Input Components
        </Typography>

        {/* Basic Inputs */}
        <View style={styles.subsection}>
          <Typography h3 bold>Basic Inputs</Typography>
          <Input
            placeholder="Enter your name"
            label="Name"
            style={styles.input}
          />
          <Input
            placeholder="Enter your email"
            label="Email"
            keyboardType="email-address"
            style={styles.input}
          />
          <Input
            placeholder="Enter your phone number"
            label="Phone"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        {/* Inputs with Icons */}
        <View style={styles.subsection}>
          <Typography h3 bold>Inputs with Icons</Typography>
          <Input
            placeholder="Search..."
            icon="home"
            family="antdesign"
            left={true}
            right={false}
            style={styles.input}
          />
          <Input
            placeholder="Enter username"
            icon="user"
            family="antdesign"
            left={true}
            right={false}
            style={styles.input}
          />
          <Input
            placeholder="Enter email"
            icon="mail"
            family="antdesign"
            left={true}
            right={false}
            style={styles.input}
          />
          <Input
            placeholder="Enter password"
            icon="lock"
            family="antdesign"
            left={true}
            right={false}
            password={true}
            viewPass={true}
            style={styles.input}
          />
        </View>

        {/* Password Inputs */}
        <View style={styles.subsection}>
          <Typography h3 bold>Password Inputs</Typography>
          <Input
            placeholder="Enter password"
            label="Password"
            password={true}
            viewPass={true}
            style={styles.input}
          />
          <Input
            placeholder="Confirm password"
            label="Confirm Password"
            password={true}
            viewPass={true}
            icon="lock"
            family="antdesign"
            style={styles.input}
          />
        </View>

        {/* Input Styles */}
        <View style={styles.subsection}>
          <Typography h3 bold>Input Styles</Typography>
          <Input
            placeholder="Rounded input"
            rounded={true}
            style={styles.input}
          />
          <Input
            placeholder="Borderless input"
            borderless={true}
            style={styles.input}
          />
          <Input
            placeholder="Custom background"
            bgColor="#f0f8ff"
            style={styles.input}
          />
        </View>

        {/* Input States */}
        <View style={styles.subsection}>
          <Typography h3 bold>Input States</Typography>
          <Input
            placeholder="Normal input"
            style={styles.input}
          />
          <Input
            placeholder="Error input"
            error={true}
            help="This field is required"
            style={styles.input}
          />
          <Input
            placeholder="Disabled input"
            editable={false}
            style={styles.input}
          />
        </View>

        {/* Input with Help Text */}
        <View style={styles.subsection}>
          <Typography h3 bold>Input with Help Text</Typography>
          <Input
            placeholder="Enter username"
            label="Username"
            help="Username must be at least 3 characters long"
            style={styles.input}
          />
          <Input
            placeholder="Enter email"
            label="Email"
            help="We'll never share your email with anyone else"
            helpStyles={{ color: '#6c757d', fontSize: 12 }}
            style={styles.input}
          />
        </View>

        {/* Multiline Input */}
        <View style={styles.subsection}>
          <Typography h3 bold>Multiline Input</Typography>
          <Input
            placeholder="Enter your message..."
            label="Message"
            multiline={true}
            numberOfLines={4}
            style={styles.input}
          />
        </View>

        {/* Input with Right Icon */}
        <View style={styles.subsection}>
          <Typography h3 bold>Input with Right Icon</Typography>
          <Input
            placeholder="Enter amount"
            label="Amount"
            icon="wallet"
            family="antdesign"
            left={false}
            right={true}
            style={styles.input}
          />
          <Input
            placeholder="Enter percentage"
            label="Percentage"
            icon="calculator"
            family="antdesign"
            left={false}
            right={true}
            style={styles.input}
          />
        </View>

        {/* Interactive Input Example */}
        <View style={styles.subsection}>
          <Typography h3 bold>Interactive Example</Typography>
          <Input
            placeholder="Type something..."
            label="Interactive Input"
            value={value}
            onChangeText={setValue}
            icon="edit"
            family="antdesign"
            style={styles.input}
          />
          <Typography small muted>
            You typed: {value || 'Nothing yet'}
          </Typography>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Input Component Library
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
  input: {
    marginVertical: 8,
    borderRadius: 8,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 