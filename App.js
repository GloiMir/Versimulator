// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });


import 'react-native-gesture-handler'

import { StyleSheet, Text, View } from 'react-native';
import Navigation from './utilitaires/Navigation';
import Home from './composants/Home'
// import Add from './composants/Add';
// import Edit from './composants/Edit';
import { store } from './utilitaires/Redux';
import { Provider } from 'react-redux'
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider,initialWindowMetrics,SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <SafeAreaView style={{ flex: 1, backgroundColor: "#1A2902" }}
            edges={['top','bottom']}  >
          <NavigationContainer>
            <StatusBar
              style='light'
              translucent={true}
            />
            <Navigation />
          </NavigationContainer> 
        </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


// import React, { useRef } from "react";
// import { View, Text, Button } from "react-native";
// import ViewShot from "react-native-view-shot";
// import * as Sharing from "expo-sharing";
// import { FileSystem } from "expo-file-system";

// export default function App() {
//   const viewShotRef = useRef(null);

//   const captureAndShare = async () => {
//     try {
//       // 1️⃣ Capture d’écran avec react-native-view-shot
//       const uri = await viewShotRef.current.capture({
//         format: "png",
//         quality: 1,
//       });

//       console.log("Image capturée :", uri);

//       // 2️⃣ Conversion de l’URI en instance de File
//       const capturedFile = FileSystem.getFileForUri(uri);

//       // 3️⃣ Préparation d’un fichier temporaire partageable
//       const dir = await FileSystem.cache();
//       const sharedPath = dir.path("capture.png");

//       // Copie du fichier dans le répertoire cache
//       await capturedFile.copyToAsync(sharedPath);

//       // 4️⃣ Vérification de la disponibilité du partage
//       if (!(await Sharing.isAvailableAsync())) {
//         alert("Le partage n'est pas disponible sur cet appareil");
//         return;
//       }

//       // 5️⃣ Partage via expo-sharing
//       await Sharing.shareAsync(sharedPath.uri);
//     } catch (err) {
//       console.error("❌ Erreur lors de la capture/partage :", err);
//     }
//   };

//   return (
//     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//       <ViewShot ref={viewShotRef} options={{ format: "png", quality: 1 }}>
//         <View
//           style={{
//             backgroundColor: "#673AB7",
//             padding: 20,
//             borderRadius: 12,
//             alignItems: "center",
//           }}
//         >
//           <Text style={{ color: "white", fontSize: 20, fontWeight: "600" }}>
//             ✨ Capture et partage (SDK 54)
//           </Text>
//         </View>
//       </ViewShot>

//       <Button title="📸 Capturer et partager" onPress={captureAndShare} />
//     </View>
//   );
// }