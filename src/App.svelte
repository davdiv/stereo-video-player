<script lang="ts">
  import SettingsPanel, { type Settings } from "./SettingsPanel.svelte";
  import VideoPlayer from "./VideoPlayer.svelte";

  let currentFile: File | null = $state(null);
  let showSettings = $state(false);
  let settings: Settings = $state({
    is3D: true,
    screenSize: 1.5,
    fov: 75,
    panoramicSize: "180",
    displayMode: "sbs",
    headsetURL: "http://localhost:4001/events"
  });

  const onkeydown = (event: KeyboardEvent) => {
    switch (event.key) {
      case "s":
        showSettings = !showSettings;
        break;
    }
  };
</script>

<svelte:window
  {onkeydown}
  ondragover={(event) => event.preventDefault()}
  ondrop={(event) => {
    event.preventDefault();
    for (const item of event.dataTransfer!.items) {
      if (item.kind === "file") {
        const file = item.getAsFile();
        if (file) {
          currentFile = file;
          return;
        }
      }
    }
  }}
/>

{#if currentFile}
  {#key currentFile}
    <VideoPlayer {settings}>
      {#snippet video()}
        <source src={URL.createObjectURL(currentFile!)} />
      {/snippet}
    </VideoPlayer>
  {/key}
{/if}

{#if showSettings || !currentFile}
  <SettingsPanel bind:settings>
    <input
      type="file"
      onchange={(event) => {
        currentFile = event.currentTarget.files?.[0] ?? null;
        showSettings = false;
      }}
    />
    {#if currentFile}
      <div>
        <button
          onclick={() => {
            showSettings = false;
          }}>Close</button
        >
      </div>
    {/if}
  </SettingsPanel>
{/if}
