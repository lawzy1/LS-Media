import { media } from '../lib/media';
export interface TourHotspot {
  id: string;
  targetSceneId: string;
  title: string;
  yaw: number; // in radians or degrees (yaw)
  pitch: number; // in radians or degrees (pitch)
}

export interface TourScene {
  id: string;
  idx: number;
  title: string;
  category: 'Interior' | 'Exterior';
  image: string;
  thumbnail: string;
  initialYaw: number;
  initialPitch: number;
  hotspots: TourHotspot[];
}

// Map degrees to radians helper
const degToRad = (deg: number) => (deg * Math.PI) / 180;

export const VIRTUAL_TOUR_SCENES: TourScene[] = [
  {
    id: 'scene-7',
    idx: 7,
    title: 'Penthouse Living',
    category: 'Interior',
    image: media('/virtual-tour/6.jpg'),
    thumbnail: media('/virtual-tour/6.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-7-to-3',
        targetSceneId: 'scene-3',
        title: 'Hallway',
        yaw: degToRad(10),
        pitch: degToRad(0),
      },
      {
        id: 'hs-7-to-6',
        targetSceneId: 'scene-6',
        title: 'Kitchen',
        yaw: degToRad(-15),
        pitch: degToRad(0),
      },
      {
        id: 'hs-7-to-9',
        targetSceneId: 'scene-9',
        title: 'Swimming Pool',
        yaw: degToRad(-65),
        pitch: degToRad(-15),
      },
    ],
  },
  {
    id: 'scene-6',
    idx: 6,
    title: 'Kitchen & Dining',
    category: 'Interior',
    image: media('/virtual-tour/5.jpg'),
    thumbnail: media('/virtual-tour/5.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-6-to-3',
        targetSceneId: 'scene-3',
        title: 'Hallway',
        yaw: degToRad(40),
        pitch: degToRad(0),
      },
      {
        id: 'hs-6-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse Living',
        yaw: degToRad(-180),
        pitch: degToRad(0),
      },
    ],
  },
  {
    id: 'scene-3',
    idx: 3,
    title: 'Central Hallway',
    category: 'Interior',
    image: media('/virtual-tour/2.jpg'),
    thumbnail: media('/virtual-tour/2.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-3-to-2',
        targetSceneId: 'scene-2',
        title: 'Bedroom 02',
        yaw: degToRad(-10),
        pitch: degToRad(-20),
      },
      {
        id: 'hs-3-to-4',
        targetSceneId: 'scene-4',
        title: 'Master Bedroom',
        yaw: degToRad(0),
        pitch: degToRad(0),
      },
      {
        id: 'hs-3-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse Living',
        yaw: degToRad(-180),
        pitch: degToRad(0),
      },
      {
        id: 'hs-3-to-6',
        targetSceneId: 'scene-6',
        title: 'Kitchen',
        yaw: degToRad(-165),
        pitch: degToRad(-10),
      },
    ],
  },
  {
    id: 'scene-4',
    idx: 4,
    title: 'Master Bedroom',
    category: 'Interior',
    image: media('/virtual-tour/3.jpg'),
    thumbnail: media('/virtual-tour/3.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-4-to-3',
        targetSceneId: 'scene-3',
        title: 'Hallway',
        yaw: degToRad(-120),
        pitch: degToRad(-15),
      },
    ],
  },
  {
    id: 'scene-2',
    idx: 2,
    title: 'Bedroom 02',
    category: 'Interior',
    image: media('/virtual-tour/1.jpg'),
    thumbnail: media('/virtual-tour/1.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-2-to-3',
        targetSceneId: 'scene-3',
        title: 'Hallway',
        yaw: degToRad(110),
        pitch: degToRad(-20),
      },
    ],
  },
  {
    id: 'scene-9',
    idx: 9,
    title: 'Swimming Pool',
    category: 'Exterior',
    image: media('/virtual-tour/8.jpg'),
    thumbnail: media('/virtual-tour/8.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-9-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse Living',
        yaw: degToRad(180),
        pitch: degToRad(20),
      },
      {
        id: 'hs-9-to-10',
        targetSceneId: 'scene-10',
        title: 'Block A',
        yaw: degToRad(-135),
        pitch: degToRad(-10),
      },
      {
        id: 'hs-9-to-8',
        targetSceneId: 'scene-8',
        title: 'Rear Garden',
        yaw: degToRad(110),
        pitch: degToRad(-10),
      },
    ],
  },
  {
    id: 'scene-5',
    idx: 5,
    title: 'Front Entrance',
    category: 'Exterior',
    image: media('/virtual-tour/4.jpg'),
    thumbnail: media('/virtual-tour/4.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-5-to-8',
        targetSceneId: 'scene-8',
        title: 'Rear Garden',
        yaw: degToRad(-140),
        pitch: degToRad(0),
      },
      {
        id: 'hs-5-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse',
        yaw: degToRad(-180),
        pitch: degToRad(20),
      },
      {
        id: 'hs-5-to-11',
        targetSceneId: 'scene-11',
        title: 'Block B',
        yaw: degToRad(-215),
        pitch: degToRad(0),
      },
    ],
  },
  {
    id: 'scene-8',
    idx: 8,
    title: 'Rear Garden',
    category: 'Exterior',
    image: media('/virtual-tour/7.jpg'),
    thumbnail: media('/virtual-tour/7.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-8-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse',
        yaw: degToRad(60),
        pitch: degToRad(15),
      },
      {
        id: 'hs-8-to-9',
        targetSceneId: 'scene-9',
        title: 'Swimming Pool',
        yaw: degToRad(110),
        pitch: degToRad(0),
      },
      {
        id: 'hs-8-to-5',
        targetSceneId: 'scene-5',
        title: 'Front Entrance',
        yaw: degToRad(0),
        pitch: degToRad(0),
      },
    ],
  },
  {
    id: 'scene-10',
    idx: 10,
    title: 'Block A Facade',
    category: 'Exterior',
    image: media('/virtual-tour/9.jpg'),
    thumbnail: media('/virtual-tour/9.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-10-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse',
        yaw: degToRad(-70),
        pitch: degToRad(20),
      },
      {
        id: 'hs-10-to-9',
        targetSceneId: 'scene-9',
        title: 'Swimming Pool',
        yaw: degToRad(-110),
        pitch: degToRad(-15),
      },
    ],
  },
  {
    id: 'scene-11',
    idx: 11,
    title: 'Block B Overview',
    category: 'Exterior',
    image: media('/virtual-tour/10.jpg'),
    thumbnail: media('/virtual-tour/10.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-11-to-7',
        targetSceneId: 'scene-7',
        title: 'Penthouse',
        yaw: degToRad(25),
        pitch: degToRad(25),
      },
      {
        id: 'hs-11-to-5',
        targetSceneId: 'scene-5',
        title: 'Front Entrance',
        yaw: degToRad(80),
        pitch: degToRad(0),
      },
    ],
  },
  {
    id: 'scene-12',
    idx: 12,
    title: 'Block C Vista',
    category: 'Exterior',
    image: media('/virtual-tour/11.jpg'),
    thumbnail: media('/virtual-tour/11.jpg'),
    initialYaw: 0,
    initialPitch: 0,
    hotspots: [
      {
        id: 'hs-12-to-5',
        targetSceneId: 'scene-5',
        title: 'Front Entrance',
        yaw: degToRad(70),
        pitch: degToRad(0),
      },
      {
        id: 'hs-12-to-11',
        targetSceneId: 'scene-11',
        title: 'Block B',
        yaw: degToRad(-45),
        pitch: degToRad(0),
      },
    ],
  },
];
