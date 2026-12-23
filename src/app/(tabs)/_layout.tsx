
import { indexStyle } from "@/utils/headerStyles"
import { Ionicons } from "@expo/vector-icons"
import { Tabs } from "expo-router"

export default function TabsLayout () {

    return (
        <Tabs>
            <Tabs.Screen name="home"  options={{...indexStyle, tabBarIcon : ({focused}) => <Ionicons name={focused ? "home" : "home-outline"} size={20}/> }} />
            <Tabs.Screen name="memories" options={{ ...indexStyle, tabBarIcon : ({focused}) => <Ionicons name={focused ? "calendar" : "calendar-outline" } size={20}/>}} />
            <Tabs.Screen name="capsules"  options={{...indexStyle, tabBarIcon : ({focused}) => <Ionicons name={focused ? "hourglass" : "hourglass-outline"} size={20}/> }} />
            <Tabs.Screen name="profile"  options={{...indexStyle, tabBarIcon : ({focused}) => <Ionicons name={focused ? "person" : "person-outline"} size={20}/> }} />

        </Tabs>

    )
}