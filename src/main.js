import './assets/css/app.min.css'
import './assets/css/icons.min.css'
import './assets/css/bootstrap.min.css'
import VueGtag from 'vue-gtag';
import { library } from '@fortawesome/fontawesome-svg-core'
import { faAsterisk } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Add the asterisk icon to the library
library.add(faAsterisk)


import { createApp } from 'vue'


import App from './App.vue'
import router from './router'




const app = createApp(App)

app.use(VueGtag, {
    config: { id: 'G-8YMZM39GG2' } // Replace with your Google Analytics ID
});

app.use(router)
app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')