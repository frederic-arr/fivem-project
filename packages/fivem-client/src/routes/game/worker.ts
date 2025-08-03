import { isNuiBaseEvent, type NuiEvent } from '@rpcore/fivem-shared/nui';

function handleMessage(data: NuiEvent) {
	console.log('WORKER', data);
}

addEventListener('message', (ev) => {
	if (!isNuiBaseEvent(ev)) return;
	handleMessage(ev.data);
});
