<script lang="ts">
  import { Canvas } from "@threlte/core";
  import type { Snippet } from "svelte";
  import { Euler, Quaternion } from "three";
  import HeadRotation from "./HeadRotation.svelte";
  import type { Settings } from "./SettingsPanel.svelte";
  import StereoCamera from "./StereoCamera.svelte";
  import StereoVideo from "./StereoVideo.svelte";

  const {
    settings,
    video: videoSnippet
  }: {
    settings: Settings;
    video?: Snippet;
  } = $props();

  let videoWidth = $state(0);
  let videoHeight = $state(0);

  let video: HTMLVideoElement | undefined = $state();

  let screenLabel: string | null = $state(null);
  let headRotation: Euler = $state(new Euler());
  let resetHeadRef = $state(true);

  const cameraQuaternion = $derived.by(() => {
    const res = new Quaternion();
    res.setFromEuler(headRotation);
    return res;
  });

  const toggleFullScreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    let options: any;
    if (screenLabel && "getScreenDetails" in window) {
      const screenDetails = await (window as any).getScreenDetails?.();
      const screen = screenDetails?.screens?.find((screen: any) => screen?.label === screenLabel);
      if (screen) {
        options = { screen };
      }
    }
    document.body.requestFullscreen(options);
  };

  const onkeydown = (event: KeyboardEvent) => {
    switch (event.key) {
      case " ":
        if (video?.paused) {
          video?.play();
        } else {
          video?.pause();
        }
        break;
      case "f":
        toggleFullScreen();
        break;
      case "r":
        resetHeadRef = true;
        break;
      case "ArrowLeft":
        video!.currentTime -= event.ctrlKey ? 60 : 10;
        break;
      case "ArrowRight":
        video!.currentTime += event.ctrlKey ? 60 : 10;
        break;
    }
  };

  $effect(() => {
    if (screenLabel && !document.fullscreenElement) {
      toggleFullScreen();
    }
  });
</script>

<svelte:window {onkeydown} />

{#if settings.headsetURL}
  {#key settings.headsetURL}
    <HeadRotation url={settings.headsetURL} bind:screenLabel bind:rotation={headRotation} bind:resetRef={resetHeadRef} />
  {/key}
{/if}

<!-- svelte-ignore a11y_media_has_caption -->
<video bind:this={video} bind:videoWidth bind:videoHeight autoplay>
  {@render videoSnippet?.()}
</video>

<Canvas renderMode="always">
  <StereoCamera displayMode={settings.displayMode} {cameraQuaternion} fov={settings.fov} />
  {#if video && videoWidth && videoHeight}
    <StereoVideo
      {video}
      aspectRatio={videoWidth / videoHeight}
      is3D={settings.is3D}
      panoramicSize={settings.panoramicSize}
      screenSize={settings.screenSize}
    />
  {/if}
</Canvas>

<style>
  video {
    display: none;
  }
</style>
