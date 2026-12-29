// Each media entry is [filename, caption]. The first image is the cover.
const projects = [
  {
    folder: 'airframe',
    title: 'Airframe & GPS mount',
    summary: 'A carbon-fiber fuselage, a curing fixture and a 3D-printed GPS clamp for WatArrow.',
    category: 'WatArrow - Structures',
    spec: 'Carbon fiber',
    description: 'I worked with several WatArrow subteams to design the fuselage. In SolidWorks, I designed a fixture to hold the carbon-fiber frame while the adhesive cured and a clamp to keep the GPS secure in flight. I 3D printed both parts.',
    media: [
      ['runway.webp', 'The assembled WatArrow aircraft on the runway'],
      ['ribs.webp', 'Wing ribs and spars laid out on the assembly table'],
      ['cad.webp', 'CAD view of the forward electronics assembly and its mounting brackets'],
      ['plate-sketch.png', 'Dimensioned SolidWorks sketch showing the plate outline, center cutout, and mounting holes'],
      ['assembly.webp', 'Printed brackets and electronics installed on the aircraft'],
      ['team.webp', 'The WatArrow team with the aircraft']
    ]
  },
  {
    folder: 'gauges',
    title: 'Custom gauge cluster',
    summary: 'Three pillar-mounted gauges for temperature, pressure and voltage.',
    category: 'Automotive - Electrical',
    spec: 'Three gauges',
    description: 'I added three gauges along the windshield pillar to monitor temperature, pressure, and voltage. The wiring sketch shows how each gauge connects to the fuse boxes and where the two sensors feed into the cluster.',
    media: [
      ['installed.webp', 'The illuminated gauge cluster at night'],
      ['demo.mp4', 'The three gauges in operation'],
      ['diagram.webp', 'Wiring diagram for the gauges, sensors, and fuse taps'],
      ['bench.webp', 'Wire and tools on the workbench'],
      ['wires.webp', 'Joining the color-coded wires'],
      ['interior.webp', 'Preparing the wiring in the cabin'],
      ['routing.webp', 'Routing the wires alongside the dashboard']
    ]
  },
  {
    folder: 'fea',
    title: 'Rear motor mount FEA',
    summary: 'Predicting where a motor mount flexes under load, down to 0.34 mm.',
    category: 'WatArrow - Simulation',
    spec: 'Ansys Mechanical',
    description: 'I used finite element analysis (FEA) in Ansys Mechanical to see how the rear motor mount would flex under load. The simulation predicted a maximum displacement of 0.34 mm near the top of the mount.',
    media: [
      ['deformation.png', 'Total deformation of the rear motor mount, with the greatest movement shown in red'],
      ['rear-motor.png', 'CAD view of the motor mount clamped to the carbon-fiber tail boom']
    ]
  }
];
