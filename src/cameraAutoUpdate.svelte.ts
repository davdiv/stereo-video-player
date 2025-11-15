import { injectPlugin, isInstanceOf, useThrelte } from "@threlte/core";
import { type Quaternion } from "three";

export const injectCameraAutoUpdate = () => {
  injectPlugin<{
    cameraQuaternion: Quaternion;
    aspect: number;
  }>("cameraAutoUpdate", ({ ref: camera, props }) => {
    if (!isInstanceOf(camera, "PerspectiveCamera")) return;
    const { invalidate } = useThrelte();

    $effect(() => {
      if (props.aspect) {
        camera.aspect = props.aspect;
      }
      const quaternion = props.cameraQuaternion;
      if (quaternion) {
        camera.quaternion.set(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
      }
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      invalidate();
    });

    return {
      pluginProps: ["aspect", "cameraQuaternion"]
    };
  });
};
