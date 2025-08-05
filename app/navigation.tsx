import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import NavBar from '../components/NavBar';
import Typography from '../components/ui/ions/text';
import Button from '../components/ui/atoms/Button';

export default function NavigationScreen() {
  const [navBarTitle, setNavBarTitle] = React.useState('GalioModern');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Typography h3 bold center color="#2E86AB">
          Navigation Components
        </Typography>
        <Typography p muted center>
          Navigation bars and navigation-related components
        </Typography>
      </View>

      {/* NavBar Section */}
      <View style={styles.section}>
        <Typography h4 bold color="#2E86AB">
          🧭 NavBar Components
        </Typography>

        {/* Basic NavBar */}
        <View style={styles.subsection}>
          <Typography h4 bold>Basic NavBar</Typography>
          <NavBar
            title="Basic Navigation"
            onLeftPress={() => alert('Back button pressed!')}
            back
            style={styles.navBar}
          />
          <Typography p muted>
            Simple navigation bar with back button and title
          </Typography>
        </View>

        {/* NavBar with Custom Left Icon */}
        <View style={styles.subsection}>
          <Typography h3 bold>NavBar with Custom Left Icon</Typography>
          <NavBar
            title="Custom Left Icon"
            leftIconName="home"
            leftIconFamily="antdesign"
            leftIconColor="#FF6B6B"
            leftIconSize={24}
            onLeftPress={() => alert('Home button pressed!')}
            style={styles.navBar}
          />
          <Typography p muted>
            Navigation bar with custom home icon and color
          </Typography>
        </View>

        {/* NavBar with Right Content */}
        <View style={styles.subsection}>
          <Typography h3 bold>NavBar with Right Content</Typography>
          <NavBar
            title="With Right Content"
            back
            onLeftPress={() => alert('Back pressed!')}
            right={
              <Button 
                color="primary" 
                size="small"
                onPress={() => alert('Right button pressed!')}
              >
                <Typography color="white" small>Action</Typography>
              </Button>
            }
            style={styles.navBar}
          />
          <Typography p muted>
            Navigation bar with back button and action button on the right
          </Typography>
        </View>

        {/* NavBar with Multiple Right Icons */}
        <View style={styles.subsection}>
          <Typography h3 bold>NavBar with Multiple Right Icons</Typography>
          <NavBar
            title="Multiple Icons"
            back
            onLeftPress={() => alert('Back pressed!')}
            right={
              <>
                <Button 
                  color="transparent" 
                  onlyIcon
                  icon="search1"
                  iconFamily="antdesign"
                  iconColor="#4ECDC4"
                  onPress={() => alert('Search pressed!')}
                  style={styles.navBarIcon}
                />
                <Button 
                  color="transparent" 
                  onlyIcon
                  icon="hearto"
                  iconFamily="antdesign"
                  iconColor="#FF6B6B"
                  onPress={() => alert('Favorite pressed!')}
                  style={styles.navBarIcon}
                />
                <Button 
                  color="transparent" 
                  onlyIcon
                  icon="setting"
                  iconFamily="antdesign"
                  iconColor="#45B7D1"
                  onPress={() => alert('Settings pressed!')}
                  style={styles.navBarIcon}
                />
              </>
            }
            style={styles.navBar}
          />
          <Typography p muted>
            Navigation bar with multiple action icons on the right
          </Typography>
        </View>

        {/* Transparent NavBar */}
        <View style={styles.subsection}>
          <Typography h3 bold>Transparent NavBar</Typography>
          <View style={styles.transparentNavBarContainer}>
            <NavBar
              title="Transparent Nav"
              transparent
              back
              onLeftPress={() => alert('Back pressed!')}
              right={
                <Button 
                  color="transparent" 
                  onlyIcon
                  icon="more"
                  iconFamily="antdesign"
                  iconColor="#2E86AB"
                  onPress={() => alert('More pressed!')}
                  style={styles.navBarIcon}
                />
              }
              style={styles.transparentNavBar}
            />
          </View>
          <Typography p muted>
            Transparent navigation bar with overlay effect
          </Typography>
        </View>

        {/* Interactive NavBar */}
        <View style={styles.subsection}>
          <Typography h3 bold>Interactive NavBar</Typography>
          <NavBar
            title={navBarTitle}
            back
            onLeftPress={() => setNavBarTitle('Back Pressed!')}
            right={
              <Button 
                color="primary" 
                size="small"
                onPress={() => setNavBarTitle('GalioModern')}
              >
                <Typography color="white" small>Reset</Typography>
              </Button>
            }
            style={styles.navBar}
          />
          <Typography p muted>
            Interactive navigation bar - press back to change title, reset to restore
          </Typography>
        </View>

        {/* NavBar with Custom Styling */}
        <View style={styles.subsection}>
          <Typography h3 bold>NavBar with Custom Styling</Typography>
          <NavBar
            title="Custom Styled"
            back
            onLeftPress={() => alert('Back pressed!')}
            leftIconColor="#E74C3C"
            titleStyle={{ color: '#2E86AB', fontWeight: 'bold' }}
            style={{ ...styles.navBar, backgroundColor: '#F8F9FA' }}
            right={
              <Button 
                color="success" 
                size="small"
                onPress={() => alert('Success button!')}
              >
                <Typography color="white" small>Success</Typography>
              </Button>
            }
          />
          <Typography p muted>
            Navigation bar with custom colors and styling
          </Typography>
        </View>

        {/* NavBar without Left Button */}
        <View style={styles.subsection}>
          <Typography h3 bold>NavBar without Left Button</Typography>
          <NavBar
            title="No Left Button"
            hideLeft
            right={
              <Button 
                color="danger" 
                size="small"
                onPress={() => alert('Close pressed!')}
              >
                <Typography color="white" small>Close</Typography>
              </Button>
            }
            style={styles.navBar}
          />
          <Typography p muted>
            Navigation bar with hidden left button
          </Typography>
        </View>

        {/* NavBar with Custom Left Content */}
        <View style={styles.subsection}>
          <Typography h3 bold>NavBar with Custom Left Content</Typography>
          <NavBar
            title="Custom Left"
            left={
              <View style={styles.customLeftContent}>
                <Typography small color="#2E86AB" style={{ marginLeft: 8 }}>
                  Profile
                </Typography>
              </View>
            }
            onLeftPress={() => alert('Profile pressed!')}
            right={
              <Button 
                color="info" 
                size="small"
                onPress={() => alert('Info pressed!')}
              >
                <Typography color="white" small>Info</Typography>
              </Button>
            }
            style={styles.navBar}
          />
          <Typography p muted>
            Navigation bar with custom left content instead of icon
          </Typography>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Typography p center muted>
          Navigation Component Library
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
  navBar: {
    marginVertical: 12,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    minHeight: 56,
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      } as any,
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  navBarIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 1,
    backgroundColor: 'transparent',
  },
  transparentNavBarContainer: {
    backgroundColor: 'transparent',
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  transparentNavBar: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  customLeftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  footer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    marginTop: 20,
  },
}); 