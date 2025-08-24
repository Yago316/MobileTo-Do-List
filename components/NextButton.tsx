import { View, StyleSheet, TouchableOpacity, Animated} from 'react-native'
import Svg, {G,Circle} from 'react-native-svg';
import { AntDesign } from '@expo/vector-icons';
import React, { useState, useRef, useEffect } from 'react'

interface NextButtonProps {
  percentage: number;
  scrollTo: () => void; // AQUI! Diga ao TypeScript que scrollTo é uma função que não retorna nada
}

const NextButton = ({ percentage, scrollTo } : NextButtonProps) => {
    const size = 128;
    const strokeWidth = 2;
    const center = size / 2;
    const radius = size / 2 - strokeWidth / 2;
    const circumference = 2 * Math.PI * radius;

    const progressAnimation = useRef(new Animated.Value(0)).current;
    const progressRef = useRef<Circle | null>(null);

  const animation = (toValue: number) => {
      return Animated.timing(progressAnimation, {
        toValue,
        duration: 250,
        useNativeDriver: true
      }).start()
    };

  useEffect(() => {
    // O addListener precisa ser configurado uma única vez
    progressAnimation.addListener((value) => {
      const strokeDashoffset = circumference - (circumference * value.value) / 100;
      if (progressRef?.current) {
        progressRef.current.setNativeProps({
          strokeDashoffset,
        });
      }
    });

  return () => {
    progressAnimation.removeAllListeners();
  };
  }, []); 

  useEffect(() => {
    animation(percentage);
  }, [percentage]);

  return (
      <View style={styles.container}>
        <Svg width={size} height={size}>
          <G rotation={-90} origin={`${center}, ${center}`}>
              <Circle 
                stroke="#E6E7E8" 
                cx={center} 
                cy={center} 
                r={radius} 
                strokeWidth={strokeWidth} 
                fill="none"
              />
                <Circle 
                ref={progressRef}
                stroke={"#F4338F"}
                cx={center}
                cy={center}
                r={radius}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                fill="none"
            />
          </G>
        </Svg>
            <TouchableOpacity  onPress={scrollTo} style={styles.button} activeOpacity={0.6}>
              <AntDesign name='arrowright' size={32} color={"#fff"}/>
            </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    },
  button: {
    position: 'absolute',
    backgroundColor: '#f4338f',
    borderRadius: 100,
    padding: 20
  }
})
    

export default NextButton