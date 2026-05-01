import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

const setCharacter = (
  _renderer: THREE.WebGLRenderer,
  _scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>((resolve, reject) => {
      const modelUrl = "/models/nexbot_robot_character_concept (1).gltf";

      loader.load(
        modelUrl,
        (gltf) => {
          // TS2454 fix: assign character immediately from gltf.scene
          const character: THREE.Object3D = gltf.scene;

          character.traverse((child: THREE.Object3D) => {
            const mesh = child as THREE.Mesh;
            if (mesh.isMesh) {
              if (mesh.material) {
                const mat = mesh.material as THREE.MeshStandardMaterial;
                if (mesh.name === "BODY.SHIRT") {
                  const newMat = mat.clone();
                  newMat.color = new THREE.Color("#8B7355");
                  mesh.material = newMat;
                } else if (mesh.name === "Pant") {
                  const newMat = mat.clone();
                  newMat.color = new THREE.Color("#2C2A28");
                  mesh.material = newMat;
                }
              }
              mesh.castShadow = true;
              mesh.receiveShadow = true;
              mesh.frustumCulled = true;
            }
          });

          resolve(gltf);
          setCharTimeline(character, camera);
          setAllTimeline();
          dracoLoader.dispose();
        },
        undefined,
        (error) => {
          console.error("Error loading GLTF model:", error);
          reject(error);
        }
      );
    });
  };

  return { loadCharacter };
};

export default setCharacter;
