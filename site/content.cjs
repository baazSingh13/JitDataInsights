// Public copy only. Keep unpublished project details and implementation files off the site.
const company = {
  name: 'JitDataInsights Lab Inc.',
  short: 'JDI Lab',
  tagline: ['Where', 'Neuroscience', 'Meets Silicon.'],
  base: 'https://jitdatainsights.com/',
  email: 'contact@jitdatainsights.com',
  linkedin: 'https://www.linkedin.com/company/jitdatainsights/',
  harpreetLinkedin: 'https://www.linkedin.com/in/harpreet-singh-b42942213/',
  simulator: 'https://baazsingh13.github.io/QuantumSimulator/',
  source: 'https://github.com/baazSingh13/QuantumSimulator',
  registry: 'https://www.bclaws.gov.bc.ca/civix/document/id/corpreg/corpreg/crpn0417fin1125'
};

// Page title, search description. Keys are also the published filenames.
const pages = {
  index: ['Neurotechnology, FPGA & ASIC Research', 'JDI Lab builds neural interfaces and FPGA accelerators, models spiking networks and studies the physical design of learning circuits in Sky130.'],
  technologies: ['Technologies', 'Explore neurotechnology, neuromorphic computing, hardware acceleration and ASIC physical design. Simulate a neuron or inspect a routed Sky130 circuit.'],
  fpga: ['FPGA IP & Research Prototypes', 'Compare ANN, SNN and quantum-inspired FPGA research designs. Explore the Artix-7 board prototype and ask about demonstrations and licensing availability.'],
  research: ['Research & Publications', 'Find Harpreet Singh’s conference papers on EEG and network security and his University of Regina MSc thesis, with publisher and university records.'],
  projects: ['Engineering Projects', 'Explore engineering case studies in chip design, EEG game control, optical sensing, FPGA inference, circuit simulation and STM32 electronics.'],
  'chip-design': ['Neuromorphic Chip Design', 'Inspect Harpreet Singh’s routed Sky130 controller in KLayout and OpenROAD. Trace a weight update in a separate post-route simulation.'],
  services: ['Engineering Services', 'Discuss FPGA engineering, embedded AI, scientific data acquisition and research collaboration on ASIC design with JDI Lab.'],
  about: ['About the Lab', 'Learn how JitDataInsights Lab Inc. in Surrey, British Columbia connects neural recording, spiking networks, FPGA acceleration and chip design research.'],
  leadership: ['Leadership', 'Meet Harpreet Singh and Gurjit Singh, who lead engineering and operations at JDI Lab, from neural interfaces to Sky130 chip design research.'],
  contact: ['Discuss a Project', 'Contact Harpreet Singh to discuss neural recording, FPGA support, chip design research, a technical demonstration or an academic collaboration.'],
  thanks: ['Message submitted', 'Confirmation of your project inquiry to JDI Lab.'],
  '404': ['Page not found', 'Find your way back to the JDI Lab website.']
};

const neuronRule = 'A leaky integrate-and-fire neuron tracks a membrane voltage that decays over time. Incoming signals add to that voltage. When the voltage reaches the threshold, the neuron fires and resets.';

const pillars = [
  {
    id: 'neural', icon: 'signal', title: 'Neurotechnology', status: 'Research prototypes',
    description: 'Electroencephalography (EEG) records electrical activity. Functional near-infrared spectroscopy (fNIRS) uses light to track changes in blood oxygenation. We align these recordings with events in an experiment.',
    use: 'One prototype records eight EEG and eight fNIRS channels together. In a separate brain–computer interface, an EEG classifier sends one of five commands to a game.',
    link: 'projects.html#bci', label: 'See the EEG game',
    related: ['projects.html#recording', 'Explore EEG and fNIRS']
  },
  {
    id: 'neuromorphic', icon: 'nodes', title: 'Neuromorphic Computing', status: 'Model and digital design research',
    description: 'In a spiking network, the timing of events carries information. We study how neurons accumulate inputs, when they fire and how a connection changes as the network learns.',
    use: 'Try the interactive model to see how a neuron responds to different inputs. Then explore a digital circuit that uses spike timing to adjust the strength of a connection.',
    link: '#experiment', label: 'Try the neuron model',
    related: ['chip-design.html', 'Explore the learning circuit']
  },
  {
    id: 'fpga', icon: 'chip', title: 'Hardware Acceleration', status: 'FPGA prototypes and engineering previews',
    description: 'We adapt trained models to the memory and timing constraints of a field-programmable gate array (FPGA). We use fixed-point arithmetic and compare the hardware output with a software reference.',
    use: 'On an Artix-7 board, a MicroBlaze processor coordinates a spiking classifier. The board returns a score for each possible digit in a handwritten image.',
    link: 'fpga.html', label: 'Compare FPGA designs',
    related: ['projects.html#inference', 'See the board test']
  },
  {
    id: 'asic', icon: 'layers', title: 'ASIC & Physical Design Research', status: 'Routed layouts and simulation',
    description: 'An application-specific integrated circuit (ASIC) implements a particular task in hardware. Our Sky130 case study follows a learning rule from Verilog logic to the placement and routing of standard cells with LibreLane.',
    use: 'KLayout shows the metal layers of a controller for a six-layer network. OpenROAD traces the connections between cells. A separate simulation tests how a smaller circuit updates one weight.',
    link: 'chip-design.html', label: 'Inspect the Sky130 layouts',
    related: ['services.html#asic', 'Explore research collaboration']
  }
];

const supportingAreas = [
  {
    id: 'edge', icon: 'board', title: 'Embedded AI', status: 'Engineering services',
    description: 'We design sensor electronics, circuit boards and firmware together. We use quantization to fit artificial neural networks into the memory available on the device and test how quickly a new sample reaches the application.',
    use: 'Examples include a custom STM32 board and a Raspberry Pi recording system with live plots and synchronized data capture.',
    link: 'projects.html#stm32', label: 'See the board project'
  },
  {
    id: 'tools', icon: 'layers', title: 'Scientific data workflows', status: 'Research automation',
    description: 'For sensor studies, we connect raw recordings, event markers and metadata so researchers can trace a result back to the original session.',
    use: 'Our EEG workflow aligns signals and stimulus markers in XDF recordings and exports labelled windows to CSV for training and replay.',
    link: 'services.html#automation', label: 'Discuss research tools'
  }
];

const products = [
  {
    id: 'ann', name: 'Artificial neural network', short: 'ANN', state: 'Engineering preview',
    intro: 'An artificial neural network can classify images or sensor samples on a device. We translate trained layers into fixed-point operations and compare the output with a software model.',
    stages: ['Input features', 'Fixed-point layers', 'Class scores'],
    platform: 'AMD FPGA targets with Vitis HLS and Vivado. Device fit depends on layer sizes, precision and memory.',
    use: 'Image classification and embedded sensor inference.'
  },
  {
    id: 'snn', name: 'Spiking neural network', short: 'SNN', state: 'Research prototype',
    intro: neuronRule,
    stages: ['Timed events', 'Neuron state', 'Spike readout'],
    platform: 'AMD FPGA research designs with on-chip state. Buffer depth and timing require a board-specific review.',
    use: 'Event-based vision and time-windowed signal classification.'
  },
  {
    id: 'qsnn', name: 'Quantum-inspired spiking network', short: 'QiSNN', state: 'Experimental research',
    intro: 'We explore alternative rules for updating neuron state and compare them with conventional spiking models. These experiments run on classical digital hardware.',
    stages: ['Time bins', 'State update', 'Decision scores'],
    platform: 'Artix-7 research baseline. Device fit and timing depend on the target board.',
    use: 'Comparing temporal classifiers and studying when a model can make an early decision.'
  }
];

const publications = [
  {
    id: 'speech', year: 2026, topic: 'Neuroscience',
    title: 'Characterizing Neural Mechanisms of Speech Modalities with EEG Functional Connectivity',
    authors: 'Harpreet Singh, Brendon Penner, Kartik Iyer and Hardeep Ryait',
    venue: 'ICICT 2026 · Springer, Lecture Notes in Networks and Systems · Published online 6 October 2026',
    summary: 'The authors compared EEG connectivity during inner speech and speech aloud. They also explored whether a generative model could use EEG features from imagined commands to produce directional arrows.',
    doi: '10.1007/978-3-032-34564-6_7', url: 'https://link.springer.com/chapter/10.1007/978-3-032-34564-6_7', label: 'View on Springer',
    abstract: 'https://11thinternationalcongresson.sched.com/event/2Hggu/characterizing-neural-mechanisms-of-speech-modalities-with-eeg-functional-connectivity'
  },
  {
    id: 'intrusion', year: 2024, topic: 'Machine learning',
    title: 'An Uncertain Reasoning-Based Intrusion Detection System for DoS/DDoS Detection',
    authors: 'Harpreet Singh, Habib Louafi and Yiyu Yao',
    venue: 'SECRYPT 2024 · SCITEPRESS · pp. 771–776',
    summary: 'Network traffic rarely provides complete evidence of an attack. This study evaluates how Bayesian and Markov networks combine observations to identify denial-of-service traffic.',
    doi: '10.5220/0012794400003767', url: 'https://www.scitepress.org/PublishedPapers/2024/127944/', label: 'View on SCITEPRESS'
  },
  {
    id: 'thesis', year: 2024, topic: 'Machine learning',
    title: 'A robust intrusion detection system utilizing uncertain reasoning techniques in artificial intelligence',
    authors: 'Harpreet Singh', venue: 'MSc thesis · Computer Science · University of Regina',
    summary: 'This master’s research examines how probabilistic reasoning can help intrusion detection systems make decisions from uncertain network observations.',
    url: 'https://www.uregina.ca/convocation/oct-17-2024-program.html', label: 'University thesis listing'
  }
];

const projects = [
  {
    id: 'chip-design', title: 'Routing a neural learning circuit in Sky130', area: 'ASIC physical design', state: 'Routed layout and simulation',
    question: 'How can a circuit use spike timing to adjust the strength of a neural connection?',
    approach: 'Harpreet designed a controller that calculates weight updates across six network layers. He mapped the logic to Sky130 standard cells and routed the connections between them.',
    outcome: 'A separate test circuit passed seven functional checks in post-route simulation. In one check, it read 89, added 1 and stored 90. Electrical checks remain open.',
    stack: ['Verilog', 'LibreLane', 'Sky130', 'KLayout', 'OpenROAD'], flow: ['Spike timing', 'Weight update', 'Memory write'],
    links: [['chip-design.html', 'Explore the chip layouts']]
  },
  {
    id: 'bci', title: 'Controlling a game with EEG', area: 'Brain–computer interface', state: 'Research prototype',
    question: 'Can a continuous EEG recording drive a game that expects discrete commands?',
    approach: 'Harpreet paired visual cues with EEG samples, trained a classifier on labelled trials and connected the live output to a browser game.',
    outcome: 'The prototype sends five possible states to the game. It can hold the player still or move in one of four directions.',
    stack: ['EEG', 'Python', 'XDF', 'UDP'], flow: ['EEG window', 'Classifier', 'Game control']
  },
  {
    id: 'recording', title: 'Electrical and optical brain recording', area: 'Neuroengineering', state: 'Research prototype',
    question: 'How can a researcher inspect two kinds of brain signal during the same recording session?',
    approach: 'Harpreet integrated electrical and optical sensor interfaces with Raspberry Pi software for timed sampling, plotting and recording.',
    outcome: 'The research platform brings eight EEG channels and eight fNIRS channels into a shared interface with CSV export for offline analysis.',
    stack: ['Raspberry Pi', 'EEG', 'fNIRS', 'SPI'], flow: ['Sensors', 'Sampling', 'Live plots']
  },
  {
    id: 'inference', title: 'Running a spiking network on an Artix-7 FPGA', area: 'Hardware acceleration', state: 'Board prototype',
    question: 'Does a classifier still give the intended output after its arithmetic and memory layout change?',
    approach: 'Harpreet built a fixed-point reference and integrated a spiking classifier with a MicroBlaze processor on an Artix-7 board.',
    outcome: 'The board runs tests on handwritten digits and reports class scores over a serial connection. The scores make it possible to compare hardware and software one sample at a time.',
    stack: ['Artix-7', 'MicroBlaze', 'Vitis HLS', 'Vivado'], flow: ['Digit image', 'FPGA inference', 'Score check']
  },
  {
    id: 'simulator', title: 'Quantum Simulator', area: 'Interactive computing', state: 'Public demo',
    question: 'What happens to a quantum circuit’s output when you change a single gate?',
    approach: 'Build a circuit in the browser, sample its measurements and inspect the probabilities. Switch to Brain Network Mode to explore a connected-node view of the circuit.',
    outcome: 'The simulator runs locally in a modern browser and exports Qiskit code for further exploration. Its sparse model has a limit on the number of active amplitudes.',
    stack: ['JavaScript', 'State vectors', 'Qiskit export'], flow: ['Circuit gates', 'State vector', 'Probabilities'],
    links: [[company.simulator, 'Launch simulator'], [company.source, 'View source']]
  },
  {
    id: 'stm32', title: 'A custom MicroPython board', area: 'Embedded electronics', state: 'Independent prototype',
    question: 'How can one development board support rapid experiments with different sensors and actuators?',
    approach: 'Harpreet designed a multilayer PCB around an STM32F405 microcontroller and brought up the power supply, firmware and peripheral connections.',
    outcome: 'The prototype runs MicroPython and supports hands-on testing of sensor inputs and actuator outputs.',
    stack: ['STM32', 'PCB design', 'MicroPython'], flow: ['Sensor input', 'STM32', 'Actuator']
  },
  {
    id: 'dataset', title: 'From recording sessions to labelled data', area: 'Data engineering', state: 'Research workflow',
    question: 'How can a team reproduce a training dataset from separate signal and stimulus streams?',
    approach: 'The workflow collects visual cues and EEG together in XDF files. Preprocessing aligns event markers with signal samples and exports labelled windows.',
    outcome: 'Researchers can inspect the resulting CSV files and replay recorded sessions before using a classifier in a live interface.',
    stack: ['Python', 'LabRecorder', 'XDF', 'CSV'], flow: ['Signals + cues', 'Alignment', 'Dataset']
  }
];

const services = [
  ['hardware', 'chip', 'FPGA engineering', 'Tell us the model, target board and timing budget. We can assess device fit, develop a fixed-point implementation and plan checks against a software reference.'],
  ['asic', 'layers', 'Chip design research', 'Explore the feasibility of a digital learning circuit. Our ASIC research covers Verilog logic, physical layout and simulation after routing.'],
  ['firmware', 'board', 'Electronics and firmware', 'Bring a sensor or device concept. We can design the schematic and PCB, write firmware and test communication between peripherals and the application.'],
  ['ai', 'nodes', 'AI model deployment', 'We can help select a model, train a baseline, compare precision choices and measure how well the implementation runs on your device.'],
  ['sensing', 'signal', 'Scientific data acquisition', 'Plan a recording system around your sensors, sampling schedule and experimental events. We can build capture software, diagnostics and export tools.'],
  ['automation', 'layers', 'Research automation', 'We can develop AI assistants for literature review, organize source material and create repeatable workflows for labelling and checking data.'],
  ['collaboration', 'link', 'Research collaboration', 'For university and industrial teams, we can define a testable question, build an experimental prototype and agree on a validation plan.']
];

// Zoom centres are fractions of each export's width and height, measured from the top left.
const chipFigures = [
  {
    id: 'metal-layers', tool: 'KLayout', title: 'Controller routing', width: 1800, height: 1835, focus: [.5,.5],
    alt: 'Dense vertical cyan lines cross gold horizontal tracks and wider purple and green routes in the controller.',
    caption: 'The colours mark four layers of metal. Wires on different layers can cross without touching.'
  },
  {
    id: 'controller-path', tool: 'OpenROAD', title: 'Six-layer controller', width: 1600, height: 1631, focus: [.48,.055],
    alt: 'OpenROAD controller view with the STDP adjustment and weight output labelled near the upper edge.',
    caption: 'Look along the top edge for the adjustment labelled “STDP delta” and the weight output. The controller sends the updated value to external memory.'
  },
  {
    id: 'demo-routing', tool: 'OpenROAD', title: 'Single-weight demo', width: 1600, height: 1720, focus: [.35,.70],
    alt: 'Rows of cells in the smaller demo surround a highlighted route between local memory and the adder.',
    caption: 'This separate test circuit keeps four weights in local memory. The highlighted path near the centre connects one stored bit to the arithmetic circuit and back.'
  },
  {
    id: 'update-detail', tool: 'OpenROAD', title: 'The complete path', step: 'Overview', width: 1600, height: 1966, focus: [.46,.405],
    alt: 'Close-up of the stored bit, read register, adder result and write register in the demo.',
    caption: 'Start at “Stored bit” and follow the labels up to the adder. The return path carries the result back to the same memory location.'
  },
  {
    id: 'read', tool: 'OpenROAD', title: 'Read the old weight', step: 'Read', width: 1600, height: 1720, focus: [.31,.675],
    alt: 'Green wire running from the read register toward the adder in the demo.',
    caption: 'The circuit reads 89 from memory. Its lowest bit is 1. The green route carries that bit from the read register to the adder.'
  },
  {
    id: 'sum', tool: 'OpenROAD', title: 'Add one', step: 'Add', width: 1600, height: 1720, focus: [.35,.63],
    alt: 'Yellow highlight at the adder output below and to the left of the centre of the demo circuit.',
    caption: 'The yellow highlight marks the sum. Adding 1 to the lowest bit changes it from 1 to 0 and carries 1 into the next bit. The new value is 90.'
  },
  {
    id: 'write', tool: 'OpenROAD', title: 'Store the result', step: 'Write', width: 1600, height: 1720, focus: [.37,.79],
    alt: 'Cyan route descending from the write register toward the memory cells.',
    caption: 'The cyan route carries the updated bit toward memory. The circuit writes 90 to the original address. The next simulated update reads back 90.'
  }
];

module.exports = { company, pages, pillars, supportingAreas, neuronRule, products, publications, projects, services, chipFigures };
