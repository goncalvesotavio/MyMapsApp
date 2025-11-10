// Importa e executa o 'dotenv'.
import 'dotenv/config';

export default {
  expo: {
    name: "my-maps-app",
    slug: "my-maps-app",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "mymapsapp",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    ios: {
      supportsTablet: true,
      config: {
        // Mapeia a variável de ambiente para a chave 'googleMapsApiKey'       
        // É usado pelo componente MapView nativo no iOS.
        googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY
      }
    },

    android: {
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",
        foregroundImage: "./assets/images/android-icon-foreground.png",
        backgroundImage: "./assets/images/android-icon-background.png",
        monochromeImage: "./assets/images/android-icon-monochrome.png"
      },
      config: {
        googleMaps: {
          // Injeta a API key no build nativo do Android.
          // É usado pelo componente MapView nativo no Android.
          apiKey: process.env.GOOGLE_MAPS_API_KEY
        }
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false
    },

    web: {
      output: "static",
      favicon: "./assets/images/favicon.png"
    },

    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
          dark: {
            backgroundColor: "#000000"
          }
        }
      ]
    ],
    experiments: {
      typedRoutes: true,
      reactCompiler: true
    },

    // A seção 'extra' disponibiliza variáveis para o código JavaScript do aplicativo.
    // Para o 'Constants.expoConfig.extra.googleMapsApiKey' no 'index.tsx' conseguir ler a chave para a API de Geocoding.
    extra: {
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY
    }
  }
};