<script lang="ts">
  import { onDestroy } from "svelte";
  import { Euler } from "three";

  let {
    url,
    rotation = $bindable(new Euler()),
    screenLabel = $bindable(),
    resetRef = $bindable(true)
  }: {
    url: string;
    rotation: Euler;
    screenLabel: string | null;
    resetRef: boolean;
  } = $props();
  const ref = [0, 0, 0];

  interface ServerData {
    screenLabel?: string;
    rotation?: {
      heading: number;
      pitch: number;
      roll: number;
    };
  }

  const eventSource = new EventSource(url);

  eventSource.onopen = (event) => {
    screenLabel = null;
  };

  eventSource.onmessage = (event) => {
    const { rotation: newRot, screenLabel: newLabel } = JSON.parse(event.data) as ServerData;
    if (newLabel) {
      screenLabel = newLabel;
    }
    if (newRot) {
      const { heading: y, pitch: z, roll: x } = newRot;
      if (resetRef) {
        resetRef = false;
        ref[0] = x;
        ref[1] = y;
        ref[2] = z;
      }
      rotation = new Euler(x - ref[0], y - ref[1], -(z - ref[2]), "YXZ");
    }
  };

  onDestroy(() => {
    eventSource.close();
  });
</script>
