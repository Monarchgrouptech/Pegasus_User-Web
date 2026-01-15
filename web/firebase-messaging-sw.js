importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js");

firebase.initializeApp({
    apiKey: "AIzaSyARG58Taa7uiGOJ3P8_PLZHVrZ023bvTiI",
     authDomain: "pegasus-ecommerce-fed19.firebaseapp.com",
     projectId: "pegasus-ecommerce-fed19",
     storageBucket: "pegasus-ecommerce-fed19.firebasestorage.app",
     messagingSenderId: "602599280130",
     appId: "1:602599280130:web:62ef800ef5be7b4e13e11b",
     measurementId: "G-8ZV8M0T3F5"
});

const messaging = firebase.messaging();

messaging.setBackgroundMessageHandler(function (payload) {
    const promiseChain = clients
        .matchAll({
            type: "window",
            includeUncontrolled: true
        })
        .then(windowClients => {
            for (let i = 0; i < windowClients.length; i++) {
                const windowClient = windowClients[i];
                windowClient.postMessage(payload);
            }
        })
        .then(() => {
            const title = payload.notification.title;
            const options = {
                body: payload.notification.score
              };
            return registration.showNotification(title, options);
        });
    return promiseChain;
});
self.addEventListener('notificationclick', function (event) {
    console.log('notification received: ', event)
});