<script lang="ts">
  import type { Snippet } from "svelte";
  import type { DisplayMode } from "./StereoCamera.svelte";
  import type { PanoramicSize } from "./StereoVideo.svelte";

  export interface Settings {
    screenSize?: number;
    is3D?: boolean;
    fov?: number;
    panoramicSize?: PanoramicSize;
    displayMode?: DisplayMode;
    headsetURL?: string;
  }

  const { settings = $bindable(), children }: { settings: Settings; children?: Snippet } = $props();

  const onkeydown = (event: KeyboardEvent) => {
    event.stopPropagation();
  };
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="settings" {onkeydown}>
  <div class="title">Settings</div>
  <div>
    <label>
      <input type="checkbox" bind:checked={settings.is3D} />
      3D
    </label>
  </div>
  <div>
    <label>
      Panoramic:
      <select bind:value={settings.panoramicSize}>
        <option value="flat">Flat</option>
        <option value="180">180°</option>
        <option value="360">360°</option>
      </select>
    </label>
  </div>
  {#if settings.panoramicSize === "flat"}
    <div>
      <label>
        Screen size
        <input type="number" bind:value={settings.screenSize} step="0.1" />
      </label>
    </div>
  {/if}
  <div>
    <label>
      FOV
      <input type="number" bind:value={settings.fov} step="1" />
    </label>
  </div>
  <div>
    <label>
      Mode:
      <select bind:value={settings.displayMode}>
        <option value="sbs">Side-by-side</option>
        <option value="left">Left</option>
        <option value="right">Right</option>
      </select>
    </label>
  </div>
  <div>
    <label>
      Headset URL:
      <input type="url" bind:value={settings.headsetURL} />
    </label>
  </div>
  {@render children?.()}
</div>

<style>
  .title {
    font-weight: bold;
    font-size: larger;
  }
  .settings {
    line-height: 1.5em;
    background-color: black;
    opacity: 0.8;
    padding: 1em;
    color: white;
    position: absolute;
    top: 1em;
    left: 1em;
  }
</style>
