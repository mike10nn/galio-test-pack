import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';


import {Toast, DeckSwiper, Checkbox,Radio,Accordion, Card, Slider, Text as Typography, Button, Icon, Block, Switch} from 'galio-framework'

export default function FormsScreen() {
  const [checkboxStates, setCheckboxStates] = React.useState({
    basic: false,
    withLabel: false,
    disabled: false,
    customColor: false,
    customIcon: false,
    large: false,
    small: false,
    image: false,
  });
  const [radioStates, setRadioStates] = React.useState({
    basic: false,
    withLabel: false,
    disabled: false,
    customColor: false,
    customStyle: false,
    large: false,
    small: false,
    column: false,
    rowReverse: false,
  });
  const [sliderValues, setSliderValues] = React.useState({
    basic: 50,
    customColor: 30,
    customRange: 75,
    stepped: 25,
    disabled: 40,
    smallRange: 2,
  });
  const [switchStates, setSwitchStates] = React.useState({
    basic: false,
    customColor: false,
    disabled: false,
    large: false,
    small: false,
  });

  const handleCheckboxChange = (key: string, checked: boolean) => {
    setCheckboxStates(prev => ({
      ...prev,
      [key]: checked
    }));
  };

  const handleRadioChange = (key: string, checked: boolean) => {
    setRadioStates(prev => ({
      ...prev,
      [key]: checked
    }));
  };

  const handleSliderChange = (key: string, value: number) => {
    setSliderValues(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSwitchChange = (key: string, value: boolean) => {
    setSwitchStates(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Form Components
        </Typography>
        <Typography p muted center>
          Interactive form elements and controls
        </Typography>
      </View>

      {/* Checkbox Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          ✅ Checkbox Components
        </Typography>

        {/* Basic Checkboxes */}
        <View style={styles.subsection}>
          <Typography h3 bold>Basic Checkboxes</Typography>
          <Checkbox
            label="Basic Checkbox"
            initialValue={checkboxStates.basic}
            onChange={(checked) => handleCheckboxChange('basic', checked)}
            style={styles.checkbox}
          />
          <Checkbox
            label="Disabled Checkbox"
            initialValue={checkboxStates.disabled}
            onChange={(checked) => handleCheckboxChange('disabled', checked)}
            disabled
            style={styles.checkbox}
          />
          <Checkbox
            label="Custom Color Checkbox"
            initialValue={checkboxStates.customColor}
            onChange={(checked) => handleCheckboxChange('customColor', checked)}
            color="#FF6B6B"
            style={styles.checkbox}
          />
          <Checkbox
            label="Custom Icon Checkbox"
            initialValue={checkboxStates.customIcon}
            onChange={(checked) => handleCheckboxChange('customIcon', checked)}
            iconName="star"
            iconFamily="antdesign"
            style={styles.checkbox}
          />
        </View>

        {/* Checkbox Layouts */}
        <View style={styles.subsection}>
          <Typography h4 bold>Checkbox Layouts</Typography>
          <Checkbox
            label="Row Layout (Default)"
            initialValue={checkboxStates.withLabel}
            onChange={(checked) => handleCheckboxChange('withLabel', checked)}
            flexDirection="row"
            style={styles.checkbox}
          />
          <Checkbox
            label="Row Reverse Layout"
            initialValue={checkboxStates.large}
            onChange={(checked) => handleCheckboxChange('large', checked)}
            flexDirection="row-reverse"
            style={styles.checkbox}
          />
          <Checkbox
            label="Column Layout"
            initialValue={checkboxStates.small}
            onChange={(checked) => handleCheckboxChange('small', checked)}
            flexDirection="column"
            style={styles.checkbox}
          />
        </View>

        {/* Interactive Example */}
        <View style={styles.subsection}>
          <Typography h4 bold>Interactive Example</Typography>
          <Typography p muted>
            Selected checkboxes: {Object.entries(checkboxStates).filter(([_, checked]) => checked).map(([key, _]) => key).join(', ') || 'None'}
          </Typography>
          <Button 
            color="primary" 
            onPress={() => setCheckboxStates({
              basic: false,
              withLabel: false,
              disabled: false,
              customColor: false,
              customIcon: false,
              large: false,
              small: false,
              image: false,
            })}
            style={styles.button}
          >
            <Typography color="white">Clear All</Typography>
          </Button>
        </View>
      </View>

      {/* Radio Section */}
      <View style={styles.section}>
        <Typography h3 bold color="#2E86AB">
          🔘 Radio Components
        </Typography>

        {/* Basic Radios */}
        <View style={styles.subsection}>
          <Typography h4 bold>Basic Radios</Typography>
          <Radio
            label="Basic Radio"
            initialValue={radioStates.basic}
            onChange={(checked) => handleRadioChange('basic', checked)}
            color="primary"
            containerStyle={styles.radio}
          />
          <Radio
            label="Disabled Radio"
            initialValue={radioStates.disabled}
            onChange={(checked) => handleRadioChange('disabled', checked)}
            disabled
            containerStyle={styles.radio}
          />
          <Radio
            label="Custom Color Radio"
            initialValue={radioStates.customColor}
            onChange={(checked) => handleRadioChange('customColor', checked)}
            color="#FF6B6B"
            containerStyle={styles.radio}
          />
        </View>

        {/* Radio Layouts */}
        <View style={styles.subsection}>
          <Typography h4 bold>Radio Layouts</Typography>
          <Radio
            label="Row Layout (Default)"
            initialValue={radioStates.withLabel}
            onChange={(checked) => handleRadioChange('withLabel', checked)}
            flexDirection="row"
            containerStyle={styles.radio}
          />
          <Radio
            label="Row Reverse Layout"
            initialValue={radioStates.rowReverse}
            onChange={(checked) => handleRadioChange('rowReverse', checked)}
            flexDirection="row-reverse"
            containerStyle={styles.radio}
          />
          <Radio
            label="Column Layout"
            initialValue={radioStates.column}
            onChange={(checked) => handleRadioChange('column', checked)}
            flexDirection="column"
            containerStyle={styles.radio}
          />
        </View>

        {/* Interactive Example */}
        <View style={styles.subsection}>
          <Typography h4 bold>Interactive Example</Typography>
          <Typography p muted>
            Selected radios: {Object.entries(radioStates).filter(([_, checked]) => checked).map(([key, _]) => key).join(', ') || 'None'}
          </Typography>
          <Button 
            color="primary" 
            onPress={() => setRadioStates({
              basic: false,
              withLabel: false,
              disabled: false,
              customColor: false,
              customStyle: false,
              large: false,
              small: false,
              column: false,
              rowReverse: false,
            })}
            style={styles.button}
          >
            <Typography color="white">Clear All</Typography>
          </Button>
        </View>
      </View>
      {/* Switch Section */}
      <View style={styles.section}>
        <Typography h3 bold color="#2E86AB">
          🔄 Switch Components
        </Typography>

        {/* Basic Switches */}
        <View style={styles.subsection}>
          <Typography h4 bold>Basic Switches</Typography>
          <View style={styles.switchRow}>
            <Typography p>Basic Switch: {switchStates.basic ? 'ON' : 'OFF'}</Typography>
            <Switch
              value={switchStates.basic}
              onValueChange={(value) => handleSwitchChange('basic', value)}
            />
          </View>
          
          <View style={styles.switchRow}>
            <Typography p>Custom Color Switch: {switchStates.customColor ? 'ON' : 'OFF'}</Typography>
            <Switch
              value={switchStates.customColor}
              color="#FF6B6B"
              onValueChange={(value) => handleSwitchChange('customColor', value)}
            />
          </View>
        </View>

        {/* Switch States */}
        <View style={styles.subsection}>
          <Typography h4 bold>Switch States</Typography>
          <View style={styles.switchRow}>
            <Typography p>Disabled Switch</Typography>
            <Switch
              value={true}
              disabled
              onValueChange={() => {}}
            />
          </View>
          
          <View style={styles.switchRow}>
            <Typography p>Large Switch: {switchStates.large ? 'ON' : 'OFF'}</Typography>
            <Switch
              value={switchStates.large}
              onValueChange={(value) => handleSwitchChange('large', value)}
              containerStyle={{ transform: [{ scale: 1.2 }] }}
            />
          </View>
          
          <View style={styles.switchRow}>
            <Typography p>Small Switch: {switchStates.small ? 'ON' : 'OFF'}</Typography>
            <Switch
              value={switchStates.small}
              onValueChange={(value) => handleSwitchChange('small', value)}
              containerStyle={{ transform: [{ scale: 0.8 }] }}
            />
          </View>
        </View>

        {/* Interactive Example */}
        <View style={styles.subsection}>
          <Typography h4 bold>Interactive Example</Typography>
          <Typography p muted>
            All switches: Basic: {switchStates.basic ? 'ON' : 'OFF'} | Color: {switchStates.customColor ? 'ON' : 'OFF'} | Large: {switchStates.large ? 'ON' : 'OFF'} | Small: {switchStates.small ? 'ON' : 'OFF'}
          </Typography>
          <Button 
            color="primary" 
            onPress={() => setSwitchStates({
              basic: false,
              customColor: false,
              disabled: false,
              large: false,
              small: false,
            })}
            style={styles.button}
          >
            <Typography color="white">Reset All Switches</Typography>
          </Button>
        </View>
      </View>

      {/* Slider Section */}
      <View style={styles.section}>
        <Typography h3 bold color="#2E86AB">
          🎚️ Slider Components
        </Typography>

        {/* Basic Sliders */}
        <View style={styles.subsection}>
          <Typography h4 bold>Basic Sliders</Typography>
          <Typography p muted>Basic Slider: {sliderValues.basic}</Typography>
          <Slider
            value={sliderValues.basic}
            onValueChange={(value) => handleSliderChange('basic', value)}
            minimumValue={0}
            maximumValue={100}
            activeColor="#2E86AB"
            containerStyle={styles.slider}
          />
          
          <Typography p muted>Custom Color Slider: {sliderValues.customColor}</Typography>
          <Slider
            value={sliderValues.customColor}
            onValueChange={(value) => handleSliderChange('customColor', value)}
            minimumValue={0}
            maximumValue={100}
            activeColor="#FF6B6B"
            containerStyle={styles.slider}
          />
        </View>

        {/* Advanced Sliders */}
        <View style={styles.subsection}>
          <Typography h4 bold>Advanced Sliders</Typography>
          <Typography p muted>Custom Range Slider: {sliderValues.customRange}</Typography>
          <Slider
            value={sliderValues.customRange}
            onValueChange={(value) => handleSliderChange('customRange', value)}
            minimumValue={0}
            maximumValue={200}
            activeColor="#4ECDC4"
            containerStyle={styles.slider}
          />
          
          <Typography p muted>Stepped Slider: {sliderValues.stepped} (step: 5)</Typography>
          <Slider
            value={sliderValues.stepped}
            onValueChange={(value) => handleSliderChange('stepped', value)}
            minimumValue={0}
            maximumValue={100}
            step={5}
            activeColor="#9B59B6"
            containerStyle={styles.slider}
          />
        </View>

        {/* Special Sliders */}
        <View style={styles.subsection}>
          <Typography h4 bold>Special Sliders</Typography>
          <Typography p muted>Disabled Slider: {sliderValues.disabled}</Typography>
          <Slider
            value={sliderValues.disabled}
            onValueChange={(value) => handleSliderChange('disabled', value)}
            minimumValue={0}
            maximumValue={100}
            disabled={true}
            activeColor="#95A5A6"
            containerStyle={styles.slider}
          />
          
          <Typography p muted>Small Range Slider: {sliderValues.smallRange}</Typography>
          <Slider
            value={sliderValues.smallRange}
            onValueChange={(value) => handleSliderChange('smallRange', value)}
            minimumValue={0}
            maximumValue={10}
            step={1}
            activeColor="#E67E22"
            containerStyle={styles.slider}
          />
        </View>

        {/* Interactive Example */}
        <View style={styles.subsection}>
          <Typography h4 bold>Interactive Example</Typography>
          <Typography p muted>
            All slider values: Basic: {sliderValues.basic} | Custom: {sliderValues.customColor} | Range: {sliderValues.customRange} | Stepped: {sliderValues.stepped} | Small: {sliderValues.smallRange}
          </Typography>
          <Button 
            color="primary" 
            onPress={() => setSliderValues({
              basic: 50,
              customColor: 30,
              customRange: 75,
              stepped: 25,
              disabled: 40,
              smallRange: 2,
            })}
            style={styles.button}
          >
            <Typography color="white">Reset All Sliders</Typography>
          </Button>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Form Component Library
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
  checkbox: {
    marginVertical: 8,
  },
  radio: {
    marginVertical: 8,
  },
  slider: {
    marginVertical: 10,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 5,
  },
  button: {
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