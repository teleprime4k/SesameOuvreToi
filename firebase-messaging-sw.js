/*
 * Sésame ouvre-toi — Firebase Cloud Messaging
 * Étape 2B : Service Worker de réception, sans envoi de notifications.
 * À placer à la racine du site : /firebase-messaging-sw.js
 *
 * Ce fichier n'abonne aucun utilisateur à lui seul, ne demande aucune
 * autorisation et ne contient aucune clé privée. L'inscription des appareils
 * sera ajoutée et testée séparément depuis l'interface Sésame.
 */

// Les scripts "compat" sont adaptés aux Service Workers sans bundler.
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.1/firebase-messaging-compat.js');

// Configuration publique de l'application Web Firebase Sésame.
// Aucun identifiant client ni secret serveur n'est conservé dans ce fichier.
firebase.initializeApp({
  apiKey: 'AIzaSyBs4p7kaG0d6GMuMRiThl1W7_ZTncLCBCo',
  authDomain: 'sesameouvretoi-13.firebaseapp.com',
  projectId: 'sesameouvretoi-13',
  messagingSenderId: '167364948430',
  appId: '1:167364948430:web:e1874c21b6d39fd412bb9f'
});

// Active la capacité de réception FCM en arrière-plan.
// Pas de gestionnaire onBackgroundMessage personnalisé à cette étape :
// cela évite d'afficher en double les notifications gérées par Firebase.
const messaging = firebase.messaging();
