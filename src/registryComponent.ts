import type { App } from 'vue';
import BlankDiv from './comp/BlankDiv.vue';
import TitleComp from './comp/TitleComp/index.vue';

export default {
	install(app: App) {
		app.component('BlankDiv', BlankDiv);
		app.component('TitleComp', TitleComp);
	}
};
