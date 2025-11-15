<script lang="ts">
  import { T, useThrelte } from "@threlte/core";
  import { Quaternion } from "three";
  import { injectCameraAutoUpdate } from "./cameraAutoUpdate.svelte";
  import { eyeSep, posY } from "./positions";

  injectCameraAutoUpdate();

  export type DisplayMode = "left" | "right" | "sbs";

  const {
    displayMode = "sbs",
    fov = 75,
    cameraQuaternion = new Quaternion()
  }: {
    displayMode?: DisplayMode;
    fov?: number;
    cameraQuaternion?: Quaternion;
  } = $props();

  const { size } = useThrelte();
  const viewWidth = $derived($size.width * (displayMode === "sbs" ? 0.5 : 1));

  interface Camera {
    position: [number, number, number];
    mask: number;
  }

  const leftCamera: Camera = { position: [-eyeSep / 2, posY, 0], mask: 0b11 };
  const rightCamera: Camera = { position: [eyeSep / 2, posY, 0], mask: 0b101 };

  const cameras = $derived(displayMode === "left" ? [leftCamera] : displayMode === "right" ? [rightCamera] : [leftCamera, rightCamera]);
</script>

{#snippet camera(cam: Camera, index: number)}
  <T.PerspectiveCamera
    manual
    {fov}
    near={0.25}
    far={10}
    position={cam.position}
    {cameraQuaternion}
    attach={`cameras.${index}`}
    aspect={viewWidth / $size.height}
  >
    <T.Layers attach="layers" mask={cam.mask} />
    <T.Vector4 attach="viewport" x={displayMode === "sbs" ? (index * $size.width) / 2 : 0} y={0} width={viewWidth} height={$size.height} />
  </T.PerspectiveCamera>
{/snippet}

{#key displayMode}
  <T.ArrayCamera makeDefault>
    <T.Layers attach="layers" mask={0b111} />
    {#each cameras as cam, index}
      {@render camera(cam, index)}
    {/each}
  </T.ArrayCamera>
{/key}
