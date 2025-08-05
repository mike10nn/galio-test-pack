import React, { useState, useRef, useEffect, JSX } from 'react';
import { View, Animated, StyleSheet, PanResponder, ViewStyle } from 'react-native';
import { useGalioTheme } from './theme';

interface SliderProps {
    value?: number;
    minimumValue?: number;
    maximumValue?: number;
    step?: number;
    disabled?: boolean;
    trackStyle?: ViewStyle;
    thumbStyle?: ViewStyle;
    activeColor?: string;
    containerStyle?: ViewStyle;
    onSlidingStart?: (value: number) => void;
    onSlidingComplete?: (value: number) => void;
    onValueChange?: (value: number) => void;
    accessibilityLabel?: string;
    accessibilityHint?: string;
}

function Slider({
    value = 0,
    minimumValue = 0,
    maximumValue = 100,
    step = 0,
    disabled = false,
    trackStyle,
    thumbStyle,
    activeColor,
    containerStyle,
    onSlidingStart,
    onSlidingComplete,
    onValueChange,
    accessibilityLabel,
    accessibilityHint,
}: SliderProps): JSX.Element {
    const theme = useGalioTheme();
    
    // State for measurements (exactly like original)
    const [state, setState] = useState({
        containerSize: { width: 0, height: 0 },
        trackSize: { width: 0, height: 0 },
        thumbSize: { width: 0, height: 0 },
        measured: false, // hide the UI until we measure the View
    });
    
    // Refs for measurements (like original's instance variables)
    const containerSizeRef = useRef<{ width: number; height: number } | null>(null);
    const trackSizeRef = useRef<{ width: number; height: number } | null>(null);
    const thumbSizeRef = useRef<{ width: number; height: number } | null>(null);
    const previousLeftRef = useRef(0);
    
    // Animated value for position (exactly like original)
    const position = useRef(new Animated.Value(value)).current;
    
    // Helper functions (exactly like original)
    const getRatio = (val: number) => {
        return (val - minimumValue) / (maximumValue - minimumValue);
    };
    
    const getThumbLeft = (val: number) => {
        return getRatio(val) * (state.containerSize.width - state.thumbSize.width);
    };
    
    const getCurrentVal = () => {
        // @ts-ignore - __getValue exists in React Native Animated.Value
        return position.__getValue();
    };
    
    const setCurrentValue = (val: number) => {
        position.setValue(val);
    };
    
    const getValue = (gestureState: any) => {
        const length = state.containerSize.width - state.thumbSize.width;
        const thumbLeft = previousLeftRef.current + gestureState.dx;
        const ratio = thumbLeft / length;
        
        if (step) {
            return Math.max(
                minimumValue,
                Math.min(
                    maximumValue,
                    minimumValue +
                        Math.round(
                            (ratio * (maximumValue - minimumValue)) / step
                        ) * step
                )
            );
        }
        return Math.max(
            minimumValue,
            Math.min(
                maximumValue,
                ratio * (maximumValue - minimumValue) + minimumValue
            )
        );
    };
    
    // Measurement handlers (exactly like original)
    const handleMeasure = (name: string, event: any) => {
        const { width, height } = event.nativeEvent.layout;
        const size = { width, height };
        
        const storeName = `_${name}`;
        let currentSize: { width: number; height: number } | null = null;
        
        if (name === 'containerSize') {
            currentSize = containerSizeRef.current;
            containerSizeRef.current = size;
        } else if (name === 'trackSize') {
            currentSize = trackSizeRef.current;
            trackSizeRef.current = size;
        } else if (name === 'thumbSize') {
            currentSize = thumbSizeRef.current;
            thumbSizeRef.current = size;
        }
        
        if (currentSize && width === currentSize.width && height === currentSize.height) {
            return;
        }
        
        if (containerSizeRef.current && trackSizeRef.current && thumbSizeRef.current) {
            setState({
                containerSize: containerSizeRef.current,
                trackSize: trackSizeRef.current,
                thumbSize: thumbSizeRef.current,
                measured: true,
            });
        }
    };
    
    const measureContainer = (event: any) => {
        handleMeasure('containerSize', event);
    };
    
    const measureTrack = (event: any) => {
        handleMeasure('trackSize', event);
    };
    
    const measureThumb = (event: any) => {
        handleMeasure('thumbSize', event);
    };
    
    const fireChangeEvent = (eventName: string) => {
        if (eventName === 'onSlidingStart' && onSlidingStart) {
            onSlidingStart(getCurrentVal());
        } else if (eventName === 'onSlidingComplete' && onSlidingComplete) {
            onSlidingComplete(getCurrentVal());
        } else if (eventName === 'onValueChange' && onValueChange) {
            onValueChange(getCurrentVal());
        }
    };
    
    // Pan responder (exactly like original)
    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponderCapture: () => true,
            onPanResponderGrant: () => {
                previousLeftRef.current = getThumbLeft(getCurrentVal());
                fireChangeEvent('onSlidingStart');
            },
            onPanResponderMove: (_, gestureState) => {
                if (disabled) {
                    return;
                }
                setCurrentValue(getValue(gestureState));
                fireChangeEvent('onValueChange');
            },
            onPanResponderRelease: (_, gestureState) => {
                if (disabled) {
                    return;
                }
                setCurrentValue(getValue(gestureState));
                fireChangeEvent('onSlidingComplete');
            },
        })
    ).current;
    
    // Update position when value prop changes
    useEffect(() => {
        position.setValue(value);
    }, [value, position]);
    
    // Render (exactly like original)
    const { containerSize, thumbSize, measured } = state;
    
    const thumbLeft = position.interpolate({
        inputRange: [minimumValue, maximumValue],
        outputRange: [0, containerSize.width - thumbSize.width],
    });
    
    const minimumTrackWidth = position.interpolate({
        inputRange: [minimumValue, maximumValue],
        outputRange: [0, containerSize.width - thumbSize.width],
    });
    
    const visibleStyle: ViewStyle = {};
    if (!measured) visibleStyle.opacity = 0;
    
    const minimumTrackStyle: ViewStyle = {
        position: 'absolute',
        width: Animated.add(minimumTrackWidth, thumbSize.width / 2),
        backgroundColor: activeColor || theme?.COLORS?.LIGHT_MODE?.primary || '#007AFF',
        ...visibleStyle,
    };
    
    const accessibilityProps = {
        accessibilityRole: 'adjustable' as const,
        accessibilityLabel: accessibilityLabel || 'Slider',
        accessibilityHint: accessibilityHint || 'Drag to adjust value',
    };
    
    return (
        <View 
            style={[styles(theme).container, containerStyle]} 
            onLayout={measureContainer}
            {...accessibilityProps}
        >
            <View
                renderToHardwareTextureAndroid
                style={[styles(theme).track, trackStyle]}
                onLayout={measureTrack}
            />
            <Animated.View 
                renderToHardwareTextureAndroid 
                style={[styles(theme).track, minimumTrackStyle]} 
            />
            <Animated.View
                renderToHardwareTextureAndroid
                style={[
                    styles(theme).thumb,
                    thumbStyle,
                    disabled && styles(theme).disabled,
                    {
                        transform: [{ translateX: thumbLeft }, { translateY: 0 }],
                        ...visibleStyle,
                    },
                ]}
                {...panResponder.panHandlers}
                onLayout={measureThumb}
            />
        </View>
    );
}

const styles = (theme: ReturnType<typeof useGalioTheme>) =>
    StyleSheet.create({
        container: {
            height: 40,
            justifyContent: 'center',
        },
        track: {
            height: theme?.SIZES?.TRACK_SIZE || 4,
            width: '100%',
            borderRadius: (theme?.SIZES?.TRACK_SIZE || 4) / 2,
            position: 'absolute',
            backgroundColor: theme?.COLORS?.LIGHT_MODE?.grey || '#E0E0E0',
        },
        thumb: {
            width: theme?.SIZES?.THUMB_SIZE || 25,
            height: theme?.SIZES?.THUMB_SIZE || 25,
            borderRadius: (theme?.SIZES?.THUMB_SIZE || 25) / 2,
            borderWidth: 2,
            borderColor: theme?.COLORS?.LIGHT_MODE?.primary || '#007AFF',
            backgroundColor: theme?.COLORS?.LIGHT_MODE?.white || '#FFFFFF',
        },
        disabled: {
            backgroundColor: theme?.COLORS?.LIGHT_MODE?.muted || '#999999',
        },
    });

export default Slider;