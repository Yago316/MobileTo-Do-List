import React, {useState, useRef} from 'react'
import { View, Text, StyleSheet, FlatList, Animated } from 'react-native'
import Slides from '../Slides'
import OnboardingItems from '../components/OnboardingItems'
import Paginator from '../components/Paginator'
import NextButton from '../components/NextButton'

const Onboarding = () => {
    const [currentIndex, setcurrentIndex] = useState(0);
    const scrollx = useRef(new Animated.Value(0)).current;
    const SlidesRef = useRef(null)

    const viewableItemsChanged = useRef(({ viewableItems}) => {
        setcurrentIndex(viewableItems[0].index);
    }).current;

    const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

    const scrollTo = () => {
      if (currentIndex < Slides.length - 1){
        SlidesRef.current.scrollToIndex({ index: currentIndex + 1})
      }else {
        console.log('Não e possível mais avançar!')
      }
    }

  return (
      <View style={styles.container}>
        <View style={{ flex: 3}}>
          <FlatList data={Slides} renderItem={({ item }) => <OnboardingItems item={item} />} 
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            bounces={false}
            keyExtractor={(item) => item.id}
            onScroll={Animated.event([{nativeEvent: {contentOffset: { x: scrollx } } }],{
                useNativeDriver: false
            })}
            scrollEventThrottle={32}
            onViewableItemsChanged={viewableItemsChanged}
            viewabilityConfig={viewConfig}
            ref={SlidesRef}
            />
          </View> 
          <Paginator data={Slides} scrollx={scrollx}/>
          <NextButton scrollTo={scrollTo} percentage={(currentIndex + 1) * (100 / Slides.length)} />
    </View>
  )
}
const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',

    }
})

export default Onboarding