export type LetterCase = 'lower' | 'upper';

export type ObjectId =
  | 'cat'
  | 'dog'
  | 'cow'
  | 'pig'
  | 'sun'
  | 'cup'
  | 'cake'
  | 'milk'
  | 'pear'
  | 'bowl'
  | 'fish'
  | 'crab'
  | 'ship'
  | 'star'
  | 'wave'
  | 'tree'
  | 'tent'
  | 'frog'
  | 'bird'
  | 'fire'
  | 'ball'
  | 'kite'
  | 'bear'
  | 'drum'
  | 'train'
  | 'moon'
  | 'mars'
  | 'earth'
  | 'rocket'
  | 'planet'
  // 20 new scenes (100 objects & verbs)
  | 'run'
  | 'jump'
  | 'swim'
  | 'spin'
  | 'clap'
  | 'sing'
  | 'dance'
  | 'bell'
  | 'horn'
  | 'hum'
  | 'rain'
  | 'wind'
  | 'drip'
  | 'coat'
  | 'boot'
  | 'draw'
  | 'paint'
  | 'cut'
  | 'glue'
  | 'fold'
  | 'ant'
  | 'bee'
  | 'fly'
  | 'dig'
  | 'grow'
  | 'snow'
  | 'sled'
  | 'ski'
  | 'hat'
  | 'melt'
  | 'bake'
  | 'mix'
  | 'roll'
  | 'bun'
  | 'pie'
  | 'duck'
  | 'dive'
  | 'hop'
  | 'lily'
  | 'reed'
  | 'wake'
  | 'wash'
  | 'eat'
  | 'read'
  | 'walk'
  | 'kick'
  | 'pass'
  | 'goal'
  | 'bat'
  | 'win'
  | 'lion'
  | 'zebra'
  | 'roar'
  | 'leap'
  | 'nap'
  | 'bus'
  | 'bike'
  | 'ride'
  | 'stop'
  | 'zoom'
  | 'sand'
  | 'shell'
  | 'surf'
  | 'sit'
  | 'grin'
  | 'hug'
  | 'feed'
  | 'pet'
  | 'bark'
  | 'wag'
  | 'bed'
  | 'lamp'
  | 'yawn'
  | 'sleep'
  | 'dream'
  | 'map'
  | 'gold'
  | 'find'
  | 'row'
  | 'sail'
  | 'rose'
  | 'seed'
  | 'bloom'
  | 'pick'
  | 'smell'
  | 'nail'
  | 'saw'
  | 'lift'
  | 'push'
  | 'build'
  | 'hill'
  | 'climb'
  | 'look'
  | 'rest'
  | 'peak'
  | 'apple'
  | 'corn'
  | 'pour'
  | 'peel'
  | 'share'
  | 'desk'
  | 'book'
  | 'pen'
  | 'write'
  | 'learn'
  | 'car'
  | 'van'
  | 'plane'
  | 'truck'
  | 'drive'
  | 'shoe'
  | 'sock'
  | 'shirt'
  | 'zip'
  | 'wear'
  | 'egg'
  | 'rice'
  | 'soup'
  | 'chop'
  | 'taste';

export type VectorBackdropId =
  | 'art'
  | 'garden'
  | 'pond'
  | 'morning'
  | 'sports'
  | 'city'
  | 'beach'
  | 'pet'
  | 'bedtime'
  | 'treasure'
  | 'meadow'
  | 'builder'
  | 'mountain'
  | 'orchard';

export interface WordObject {
  id: ObjectId;
  word: string;
  hint: string;
}

export interface SceneData {
  id: string;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  backdropImage?: string;
  vectorBackdrop?: VectorBackdropId;
  isDarkScene?: boolean;
  objects: WordObject[];
}

export const SCENES: SceneData[] = [
  {
    id: 'sunny-farm',
    title: 'Sunny Farm',
    subtitle: 'Friendly farm animals and bright morning sky',
    difficultyLabel: 'Starter · 3-letter words',
    backdropImage: '/src/assets/images/scene_sunny_farm_1796939825298.jpg',
    objects: [
      { id: 'cat', word: 'cat', hint: 'A furry friend that says meow' },
      { id: 'dog', word: 'dog', hint: 'A playful pup that wags its tail' },
      { id: 'cow', word: 'cow', hint: 'Gives us fresh milk on the farm' },
      { id: 'pig', word: 'pig', hint: 'A rosy piglet in the meadow' },
      { id: 'sun', word: 'sun', hint: 'Shines bright in the morning sky' },
    ],
  },
  {
    id: 'cozy-kitchen',
    title: 'Cozy Kitchen',
    subtitle: 'Tasty treats and everyday things at the table',
    difficultyLabel: 'Growing · 3–4 letter words',
    backdropImage: '/src/assets/images/scene_cozy_kitchen_1796939825864.jpg',
    objects: [
      { id: 'cup', word: 'cup', hint: 'Holds warm cocoa or tea' },
      { id: 'cake', word: 'cake', hint: 'Sweet birthday treat with a candle' },
      { id: 'milk', word: 'milk', hint: 'Cool white drink in a glass bottle' },
      { id: 'pear', word: 'pear', hint: 'Juicy green fruit from the garden' },
      { id: 'bowl', word: 'bowl', hint: 'Deep dish for soup or cereal' },
    ],
  },
  {
    id: 'ocean-reef',
    title: 'Ocean Reef',
    subtitle: 'Splashy sea creatures and coastal adventures',
    difficultyLabel: 'Explorer · 4-letter words',
    backdropImage: '/src/assets/images/scene_ocean_reef_1796939824740.jpg',
    objects: [
      { id: 'fish', word: 'fish', hint: 'Swims through the clear blue water' },
      { id: 'crab', word: 'crab', hint: 'Scuttles sideways on the sand' },
      { id: 'ship', word: 'ship', hint: 'Sails across the sunny bay' },
      { id: 'star', word: 'star', hint: 'Five-armed sea star on the reef' },
      { id: 'wave', word: 'wave', hint: 'Rolling splash of ocean water' },
    ],
  },
  {
    id: 'woodland-camp',
    title: 'Woodland Camp',
    subtitle: 'Forest wildlife and cozy outdoor camping',
    difficultyLabel: 'Explorer · 4-letter words',
    backdropImage: '/src/assets/images/scene_woodland_camp_1796939827449.jpg',
    objects: [
      { id: 'tree', word: 'tree', hint: 'Tall leafy shelter in the woods' },
      { id: 'tent', word: 'tent', hint: 'Cozy shelter for sleeping outside' },
      { id: 'frog', word: 'frog', hint: 'Hops by the mossy pond' },
      { id: 'bird', word: 'bird', hint: 'Sings high in the branches' },
      { id: 'fire', word: 'fire', hint: 'Warm crackling campfire glow' },
    ],
  },
  {
    id: 'toy-box',
    title: 'Toy Box',
    subtitle: 'Playroom favorites and rolling adventures',
    difficultyLabel: 'Builder · 4–5 letter words',
    backdropImage: '/src/assets/images/scene_toy_box_1796939827640.jpg',
    objects: [
      { id: 'ball', word: 'ball', hint: 'Round striped toy that bounces' },
      { id: 'kite', word: 'kite', hint: 'Soars high on a windy afternoon' },
      { id: 'bear', word: 'bear', hint: 'Soft plush friend to hug' },
      { id: 'drum', word: 'drum', hint: 'Tap to play a lively rhythm' },
      { id: 'train', word: 'train', hint: 'Chugs along wooden tracks' },
    ],
  },
  {
    id: 'starry-space',
    title: 'Starry Space',
    subtitle: 'Planets, rockets, and glowing cosmic wonders',
    difficultyLabel: 'Voyager · 4–6 letter words',
    backdropImage: '/src/assets/images/scene_starry_space_1796939827600.jpg',
    isDarkScene: true,
    objects: [
      { id: 'moon', word: 'moon', hint: 'Glows softly in the night sky' },
      { id: 'mars', word: 'mars', hint: 'The dusty red neighbor planet' },
      { id: 'earth', word: 'earth', hint: 'Our blue-and-green home world' },
      { id: 'rocket', word: 'rocket', hint: 'Blasts off among the stars' },
      { id: 'planet', word: 'planet', hint: 'Surrounded by golden rings' },
    ],
  },
  // 20 New Scenes with integrated action verbs
  {
    id: 'playground-fun',
    title: 'Playground Fun',
    subtitle: 'Active play verbs in the sunny park',
    difficultyLabel: 'Action Verbs · 3–4 letters',
    backdropImage: '/src/assets/images/scene_playground_1796940960497.jpg',
    objects: [
      { id: 'run', word: 'run', hint: 'Move fast on your feet' },
      { id: 'jump', word: 'jump', hint: 'Spring high into the air' },
      { id: 'swim', word: 'swim', hint: 'Splash and glide in water' },
      { id: 'spin', word: 'spin', hint: 'Twirl around in a circle' },
      { id: 'clap', word: 'clap', hint: 'Tap both hands together' },
    ],
  },
  {
    id: 'music-stage',
    title: 'Music & Dance',
    subtitle: 'Making joyful music and moving to the beat',
    difficultyLabel: 'Verbs & Sounds · 3–5 letters',
    backdropImage: '/src/assets/images/scene_music_stage_1796940959298.jpg',
    isDarkScene: true,
    objects: [
      { id: 'sing', word: 'sing', hint: 'Make a cheerful tune with your voice' },
      { id: 'dance', word: 'dance', hint: 'Move happily to the music' },
      { id: 'bell', word: 'bell', hint: 'Rings with a bright chime' },
      { id: 'horn', word: 'horn', hint: 'Golden brass instrument to blow' },
      { id: 'hum', word: 'hum', hint: 'Buzz a soft musical tune' },
    ],
  },
  {
    id: 'rainy-day',
    title: 'Rainy Day',
    subtitle: 'Puddles, breezes, and cozy rain gear',
    difficultyLabel: 'Weather & Verbs · 4 letters',
    backdropImage: '/src/assets/images/scene_rainy_day_1796940960819.jpg',
    objects: [
      { id: 'rain', word: 'rain', hint: 'Water falling from soft clouds' },
      { id: 'wind', word: 'wind', hint: 'Breezy air blowing leaves' },
      { id: 'drip', word: 'drip', hint: 'Tiny water drop splashing down' },
      { id: 'coat', word: 'coat', hint: 'Bright yellow raincoat' },
      { id: 'boot', word: 'boot', hint: 'Keeps feet dry in puddles' },
    ],
  },
  {
    id: 'art-studio',
    title: 'Art Studio',
    subtitle: 'Creative craft verbs and studio supplies',
    difficultyLabel: 'Action Verbs · 3–5 letters',
    vectorBackdrop: 'art',
    objects: [
      { id: 'draw', word: 'draw', hint: 'Sketch pictures with a pencil' },
      { id: 'paint', word: 'paint', hint: 'Brush bright colors onto paper' },
      { id: 'cut', word: 'cut', hint: 'Snip shapes with craft scissors' },
      { id: 'glue', word: 'glue', hint: 'Stick paper pieces together' },
      { id: 'fold', word: 'fold', hint: 'Crease paper into new shapes' },
    ],
  },
  {
    id: 'garden-bugs',
    title: 'Garden Bugs',
    subtitle: 'Tiny backyard helpers and growing sprouts',
    difficultyLabel: 'Starter · 3–4 letter words',
    vectorBackdrop: 'garden',
    objects: [
      { id: 'ant', word: 'ant', hint: 'Busy little garden crawler' },
      { id: 'bee', word: 'bee', hint: 'Fuzzy friend visiting flowers' },
      { id: 'fly', word: 'fly', hint: 'Flap wings high in the air' },
      { id: 'dig', word: 'dig', hint: 'Scoop soft soil with a trowel' },
      { id: 'grow', word: 'grow', hint: 'Sprout up tall toward the sun' },
    ],
  },
  {
    id: 'winter-snow',
    title: 'Winter Snow',
    subtitle: 'Frosty slopes and chilly outdoor fun',
    difficultyLabel: 'Explorer · 3–4 letter words',
    backdropImage: '/src/assets/images/scene_winter_snow_1796940959869.jpg',
    objects: [
      { id: 'snow', word: 'snow', hint: 'Soft white flakes from the sky' },
      { id: 'sled', word: 'sled', hint: 'Glides down a snowy hill' },
      { id: 'ski', word: 'ski', hint: 'Slide over snow on twin skis' },
      { id: 'hat', word: 'hat', hint: 'Warm knit cap for cold days' },
      { id: 'melt', word: 'melt', hint: 'Turn from ice into water drops' },
    ],
  },
  {
    id: 'bakery-shop',
    title: 'Bakery Shop',
    subtitle: 'Kitchen baking verbs and warm pastries',
    difficultyLabel: 'Action Verbs · 3–4 letters',
    backdropImage: '/src/assets/images/scene_bakery_1796940961099.jpg',
    objects: [
      { id: 'bake', word: 'bake', hint: 'Cook warm treats in the oven' },
      { id: 'mix', word: 'mix', hint: 'Stir batter round in a bowl' },
      { id: 'roll', word: 'roll', hint: 'Flatten dough with a pin' },
      { id: 'bun', word: 'bun', hint: 'Sweet glazed breakfast roll' },
      { id: 'pie', word: 'pie', hint: 'Golden crust filled with fruit' },
    ],
  },
  {
    id: 'pond-life',
    title: 'Pond Life',
    subtitle: 'Splashy water verbs and peaceful reeds',
    difficultyLabel: 'Explorer · 3–4 letter words',
    vectorBackdrop: 'pond',
    objects: [
      { id: 'duck', word: 'duck', hint: 'Paddles across the calm pond' },
      { id: 'dive', word: 'dive', hint: 'Plunge headfirst into water' },
      { id: 'hop', word: 'hop', hint: 'Spring forward in little leaps' },
      { id: 'lily', word: 'lily', hint: 'Pink flower floating on a pad' },
      { id: 'reed', word: 'reed', hint: 'Tall water grass along the bank' },
    ],
  },
  {
    id: 'morning-routine',
    title: 'Morning Routine',
    subtitle: 'Everyday action verbs to start the day',
    difficultyLabel: 'Action Verbs · 3–4 letters',
    vectorBackdrop: 'morning',
    objects: [
      { id: 'wake', word: 'wake', hint: 'Stretch and open sleepy eyes' },
      { id: 'wash', word: 'wash', hint: 'Scrub hands with soapy bubbles' },
      { id: 'eat', word: 'eat', hint: 'Enjoy a tasty breakfast meal' },
      { id: 'read', word: 'read', hint: 'Look at words in a storybook' },
      { id: 'walk', word: 'walk', hint: 'Step steadily down the path' },
    ],
  },
  {
    id: 'sports-field',
    title: 'Sports Field',
    subtitle: 'Team play verbs and winning cheers',
    difficultyLabel: 'Action Verbs · 3–4 letters',
    vectorBackdrop: 'sports',
    objects: [
      { id: 'kick', word: 'kick', hint: 'Strike the soccer ball with a foot' },
      { id: 'pass', word: 'pass', hint: 'Send the ball to a teammate' },
      { id: 'goal', word: 'goal', hint: 'Ball landing inside the net' },
      { id: 'bat', word: 'bat', hint: 'Swing at a pitched baseball' },
      { id: 'win', word: 'win', hint: 'Celebrate with a shiny trophy' },
    ],
  },
  {
    id: 'savanna-safari',
    title: 'Savanna Safari',
    subtitle: 'Wild grassland animals and lively motion',
    difficultyLabel: 'Explorer · 3–5 letter words',
    backdropImage: '/src/assets/images/scene_savanna_safari_1796940961443.jpg',
    objects: [
      { id: 'lion', word: 'lion', hint: 'Big cat with a golden mane' },
      { id: 'zebra', word: 'zebra', hint: 'Striped runner of the plains' },
      { id: 'roar', word: 'roar', hint: 'Let out a mighty lion sound' },
      { id: 'leap', word: 'leap', hint: 'Bound gracefully over tall grass' },
      { id: 'nap', word: 'nap', hint: 'Curl up for a quiet rest' },
    ],
  },
  {
    id: 'busy-city',
    title: 'Busy City',
    subtitle: 'Wheels, street signs, and moving fast',
    difficultyLabel: 'Vehicles & Verbs · 3–4 letters',
    vectorBackdrop: 'city',
    objects: [
      { id: 'bus', word: 'bus', hint: 'Yellow bus carrying students' },
      { id: 'bike', word: 'bike', hint: 'Two-wheeled bicycle to pedal' },
      { id: 'ride', word: 'ride', hint: 'Cruise smoothly down the lane' },
      { id: 'stop', word: 'stop', hint: 'Pause at the bright red sign' },
      { id: 'zoom', word: 'zoom', hint: 'Speed swiftly down the track' },
    ],
  },
  {
    id: 'beach-picnic',
    title: 'Beach Picnic',
    subtitle: 'Sunny coastline treasures and summer verbs',
    difficultyLabel: 'Summer & Verbs · 3–5 letters',
    vectorBackdrop: 'beach',
    objects: [
      { id: 'sand', word: 'sand', hint: 'Build castles on the warm shore' },
      { id: 'shell', word: 'shell', hint: 'Spiral seashell by the tide' },
      { id: 'surf', word: 'surf', hint: 'Ride a board across a wave' },
      { id: 'sit', word: 'sit', hint: 'Relax in a striped beach chair' },
      { id: 'grin', word: 'grin', hint: 'Share a big sunny smile' },
    ],
  },
  {
    id: 'pet-care',
    title: 'Pet Care',
    subtitle: 'Gentle ways to love and care for pets',
    difficultyLabel: 'Action Verbs · 3–4 letters',
    vectorBackdrop: 'pet',
    objects: [
      { id: 'hug', word: 'hug', hint: 'Wrap arms in a warm squeeze' },
      { id: 'feed', word: 'feed', hint: 'Pour crunchy food in a bowl' },
      { id: 'pet', word: 'pet', hint: 'Stroke soft fur gently' },
      { id: 'bark', word: 'bark', hint: 'Happy puppy calling woof' },
      { id: 'wag', word: 'wag', hint: 'Swish a happy tail back and forth' },
    ],
  },
  {
    id: 'night-bedtime',
    title: 'Night & Bedtime',
    subtitle: 'Peaceful evening routine and sleepy verbs',
    difficultyLabel: 'Verbs & Cozy · 3–5 letters',
    vectorBackdrop: 'bedtime',
    isDarkScene: true,
    objects: [
      { id: 'bed', word: 'bed', hint: 'Soft quilt and fluffy pillow' },
      { id: 'lamp', word: 'lamp', hint: 'Warm bedside reading glow' },
      { id: 'yawn', word: 'yawn', hint: 'Stretch wide when feeling sleepy' },
      { id: 'sleep', word: 'sleep', hint: 'Rest peacefully with closed eyes' },
      { id: 'dream', word: 'dream', hint: 'Imagine stories under the stars' },
    ],
  },
  {
    id: 'treasure-island',
    title: 'Treasure Island',
    subtitle: 'Maps, boats, and exciting discovery verbs',
    difficultyLabel: 'Adventure & Verbs · 3–4 letters',
    vectorBackdrop: 'treasure',
    objects: [
      { id: 'map', word: 'map', hint: 'Follow the dotted trail to X' },
      { id: 'gold', word: 'gold', hint: 'Shiny coins inside a chest' },
      { id: 'find', word: 'find', hint: 'Spot a hidden gem up close' },
      { id: 'row', word: 'row', hint: 'Pull wooden oars across water' },
      { id: 'sail', word: 'sail', hint: 'Catch the breeze on open sea' },
    ],
  },
  {
    id: 'flower-meadow',
    title: 'Flower Meadow',
    subtitle: 'Blooming petals and gentle nature verbs',
    difficultyLabel: 'Builder · 4–5 letter words',
    vectorBackdrop: 'meadow',
    objects: [
      { id: 'rose', word: 'rose', hint: 'Bright red flower in the sun' },
      { id: 'seed', word: 'seed', hint: 'Tiny kernel planted in earth' },
      { id: 'bloom', word: 'bloom', hint: 'Open bright petals to the sky' },
      { id: 'pick', word: 'pick', hint: 'Pluck a fresh meadow daisy' },
      { id: 'smell', word: 'smell', hint: 'Breathe in a sweet flower scent' },
    ],
  },
  {
    id: 'construction-site',
    title: 'Workshop Builders',
    subtitle: 'Hands-on building verbs and workshop tools',
    difficultyLabel: 'Action Verbs · 3–5 letters',
    vectorBackdrop: 'builder',
    objects: [
      { id: 'nail', word: 'nail', hint: 'Tap a nail cleanly with a hammer' },
      { id: 'saw', word: 'saw', hint: 'Slice a wooden board straight' },
      { id: 'lift', word: 'lift', hint: 'Raise a heavy beam up high' },
      { id: 'push', word: 'push', hint: 'Roll a loaded cart forward' },
      { id: 'build', word: 'build', hint: 'Stack colorful blocks into a tower' },
    ],
  },
  {
    id: 'mountain-hike',
    title: 'Mountain Hike',
    subtitle: 'Trail exploration and high scenic views',
    difficultyLabel: 'Explorer & Verbs · 4–5 letters',
    vectorBackdrop: 'mountain',
    objects: [
      { id: 'hill', word: 'hill', hint: 'Rolling green slope to climb' },
      { id: 'climb', word: 'climb', hint: 'Step upward along rocky stairs' },
      { id: 'look', word: 'look', hint: 'Peer far away through binoculars' },
      { id: 'rest', word: 'rest', hint: 'Sit calmly on a wooden bench' },
      { id: 'peak', word: 'peak', hint: 'Snowy summit high in the clouds' },
    ],
  },
  {
    id: 'harvest-orchard',
    title: 'Harvest Orchard',
    subtitle: 'Crisp autumn crops and sharing verbs',
    difficultyLabel: 'Builder · 4–5 letter words',
    vectorBackdrop: 'orchard',
    objects: [
      { id: 'apple', word: 'apple', hint: 'Crunchy red orchard fruit' },
      { id: 'corn', word: 'corn', hint: 'Golden cob with green husks' },
      { id: 'pour', word: 'pour', hint: 'Fill a cup with sweet cider' },
      { id: 'peel', word: 'peel', hint: 'Unwrap bright citrus skin' },
      { id: 'share', word: 'share', hint: 'Split yummy snacks with a friend' },
    ],
  },
  {
    id: 'school-days',
    title: 'School Days',
    subtitle: 'Classroom supplies and joyful learning verbs',
    difficultyLabel: 'School & Verbs · 3–5 letters',
    backdropImage: '/src/assets/images/scene_school_1796941990066.jpg',
    objects: [
      { id: 'desk', word: 'desk', hint: 'Wooden table for school work' },
      { id: 'book', word: 'book', hint: 'Storybook waiting on the shelf' },
      { id: 'pen', word: 'pen', hint: 'Smooth blue pen for neat notes' },
      { id: 'write', word: 'write', hint: 'Trace letters onto lined paper' },
      { id: 'learn', word: 'learn', hint: 'Discover bright new ideas' },
    ],
  },
  {
    id: 'transport-move',
    title: 'On the Move',
    subtitle: 'Cars, planes, trucks, and driving adventures',
    difficultyLabel: 'Transport & Verbs · 3–5 letters',
    backdropImage: '/src/assets/images/scene_transport_1796941989928.jpg',
    objects: [
      { id: 'car', word: 'car', hint: 'Bright green car on the road' },
      { id: 'van', word: 'van', hint: 'Roomy family camper van' },
      { id: 'plane', word: 'plane', hint: 'Soars high above fluffy clouds' },
      { id: 'truck', word: 'truck', hint: 'Sturdy orange cargo truck' },
      { id: 'drive', word: 'drive', hint: 'Steer smoothly down the highway' },
    ],
  },
  {
    id: 'cozy-closet',
    title: 'Cozy Closet',
    subtitle: 'Everyday clothes and getting-dressed verbs',
    difficultyLabel: 'Closet & Verbs · 3–5 letters',
    backdropImage: '/src/assets/images/scene_closet_1796941988471.jpg',
    objects: [
      { id: 'shoe', word: 'shoe', hint: 'Comfy sneaker for running outside' },
      { id: 'sock', word: 'sock', hint: 'Warm striped sock for toes' },
      { id: 'shirt', word: 'shirt', hint: 'Soft bright T-shirt' },
      { id: 'zip', word: 'zip', hint: 'Pull the zipper smoothly up' },
      { id: 'wear', word: 'wear', hint: 'Dress up warm in a cozy scarf' },
    ],
  },
  {
    id: 'yummy-food',
    title: 'Yummy Food',
    subtitle: 'Savory dishes and kitchen prep verbs',
    difficultyLabel: 'Food & Verbs · 3–5 letters',
    backdropImage: '/src/assets/images/scene_food_1796941989352.jpg',
    objects: [
      { id: 'egg', word: 'egg', hint: 'Sunny breakfast egg on a plate' },
      { id: 'rice', word: 'rice', hint: 'Steaming bowl of fluffy white rice' },
      { id: 'soup', word: 'soup', hint: 'Warm veggie soup with a spoon' },
      { id: 'chop', word: 'chop', hint: 'Slice crunchy carrots on a board' },
      { id: 'taste', word: 'taste', hint: 'Try a yummy bite off a spoon' },
    ],
  },
];
