import { Composition, staticFile } from 'remotion';
import { MainSchema as Composition2Schema } from './Composition/Composition';
import Composition2 from './Composition/Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Composition2"
        component={Composition2}
        schema={Composition2Schema}
        fps={30}
        width={1920}
        height={1080}
        durationInFrames={900}
        defaultProps={{
          audioVolume: 0.5,
          // music: staticFile('composition-2/audio/music/music.mp3'),
          colors: {
            background: '#FFFFFF',
            backgroundText: '#FFFFFF',
            black: '#000000',
            white: '#FFFFFF',
            primary: '#f00',
            primaryText: '#F02C58',
            secondary: '#5118DB',
            secondaryText: '#52ABD7',
            accent: '#FFFF08',
            accentText: '#f00',
          },
          background: {
            type: 'crosses',
            background: 'background',
            stroke: 'backgroundText',
          },
          fonts: {
            primary: 'Montserrat',
            secondary: 'Abel',
          },
          transitionDuration: 1,
          scene1Duration: 149,
          scene1Props: {
            title: 'DFYNE',
          },
          scene2Duration: 150,
          scene2Props: {
            title: 'YOUR\nTITLE',
          },
          scene3Duration: 150,
          scene3Props: {
            title: 'SECOND\nTITLE',
          },
          scene4Duration: 150,
          scene4Props: {
            title: 'THIRD\nTITLE',
          },
          scene5Duration: 150,
          scene5Props: {
            title: 'FOURTH\nTITLE',
          },
          scene6Duration: 150,
          scene6Props: {
            title: 'JOIN THE\nMOVEMENT',
          },
        }}
      />
    </>
  );
};
