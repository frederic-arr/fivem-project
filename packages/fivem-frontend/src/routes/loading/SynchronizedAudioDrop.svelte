<script lang="ts">
	interface Props {
		path: string;
		introDuration: number;
		dropAt: number;
		sequenceStartedAt: number;
	}

	let { path, introDuration, dropAt, sequenceStartedAt }: Props = $props();
</script>

<audio
	src={path}
  loop
	{@attach (audio) => {
		(async () => {
      audio.volume = 1;
			await audio.play();
			audio.pause();

			const delta = (Date.now() - sequenceStartedAt) / 1000;
			audio.currentTime = dropAt - delta - introDuration;
			audio.play();
		})();
	}}
></audio>
