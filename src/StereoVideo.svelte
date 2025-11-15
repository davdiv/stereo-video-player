<script lang="ts">
  import { T, useThrelte } from "@threlte/core";
  import { SRGBColorSpace } from "three";
  import { eyeSep, posY } from "./positions";

  export type PanoramicSize = "flat" | "180" | "360";

  const { invalidate } = useThrelte();

  const {
    video,
    is3D = false,
    panoramicSize = "flat",
    aspectRatio,
    screenSize = 1
  }: {
    video: HTMLVideoElement;
    is3D?: boolean;
    panoramicSize?: PanoramicSize;
    aspectRatio: number;
    screenSize?: number;
  } = $props();

  const key = $derived(`${panoramicSize},${is3D}`);
  $effect(() => {
    key && invalidate();
  });
</script>

{#snippet videoTexture(index: number)}
  <T.MeshBasicMaterial attach="material">
    <T.VideoTexture args={[video]} attach="map" colorSpace={SRGBColorSpace} offset={[is3D ? index * 0.5 : 0, 0]} repeat={[is3D ? 0.5 : 1, 1]} />
  </T.MeshBasicMaterial>
{/snippet}

{#snippet display(index: number)}
  <T.Mesh
    position={[(is3D ? eyeSep : 0) * (index - 0.5), posY, panoramicSize === "flat" ? -2 : 0]}
    rotation={panoramicSize === "flat" ? [0, 0, 0] : [-Math.PI, 0, Math.PI]}
  >
    <T.Layers attach="layers" mask={is3D ? 1 << (index + 1) : 1} />
    {#if panoramicSize === "flat"}
      <T.PlaneGeometry args={[screenSize * aspectRatio, screenSize]} attach="geometry" />
    {:else}
      <T.SphereGeometry
        args={panoramicSize === "360" ? [5, 60, 40] : [5, 60, 40, 0, Math.PI, 0, Math.PI]}
        oncreate={(ref) => {
          ref.scale(-1, 1, 1);
        }}
        attach="geometry"
      />
    {/if}
    {@render videoTexture(index)}
  </T.Mesh>
{/snippet}

{#key key}
  {@render display(0)}
  {#if is3D}
    {@render display(1)}
  {/if}
{/key}
