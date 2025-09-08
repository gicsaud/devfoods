import { Header } from "../components/header";
import { Banner } from "../components/banner";
import { Search } from "../components/search";
import { Text, View, ScrollView } from "react-native";

import Constants from 'expo-constants'
import { Section } from "../components/section";
import { TrendingFoods } from "../components/trending";
import { Restaurants } from "../components/restaurants";
import { RestaurantVerticalList } from "../components/list";


const statusBarHeight = Constants.statusBarHeight

export default function Index() {
  return (
    <ScrollView style={{ flex: 1 }} className="bg-slate-200" showsVerticalScrollIndicator={false}>
      <View style={{ marginTop: statusBarHeight + 8 }} className="w-full px-4">

        <Header />

        <Banner />

        <Search />

        <Section
          name="Comidas em alta"
          label="Veja mais"
          action={() => console.log("CLICOU NO VEJA TODAS")}
          size="text-2xl"
        />

        <TrendingFoods />

        <Section
          name="Famosos no DevFood"
          label="Veja todas"
          action={() => console.log("CLICOU NO VEJA Famosos")}
          size="text-xl"
        />

        <Restaurants />

        <Section
          name="Restaurantes"
          label="Veja todas"
          action={() => console.log("CLICOU NO Restaurantes")}
          size="text-xl"
        />
        
        <RestaurantVerticalList />

      </View>
    </ScrollView>
  )
}
