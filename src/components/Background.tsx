import '@/styles/Background.css';
const url = withBase('/assets/SheenHighHeel/glTF/SheenHighHeel.gltf');
import ModelViewer from '@/components/ModelViewer';
import { withBase } from '@/utils/functionsTs';

export const Background = () => {
  return (
    <div className='background-effect'>
      <ModelViewer
        url={url}
        // width='500px'
        // height='500px'
        defaultZoom={0.5}
        minZoomDistance={3}
        maxZoomDistance={50}
        enableManualRotation={true}
        enableManualZoom={true}
        ambientIntensity={0.5}
        keyLightIntensity={1}
        fillLightIntensity={0.6}
        rimLightIntensity={0.9}
        environmentPreset='studio'
        autoRotate={true}
        autoRotateSpeed={0.5}
        onModelLoaded={() => console.log('Modelo cargado')}
      />
    </div>
  );
};
