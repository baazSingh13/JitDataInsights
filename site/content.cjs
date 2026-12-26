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
  index: ['Neurotechnology, Embedded AI & FPGA Engineering', 'JitDataInsights Lab Inc. develops neural interfaces, embedded AI and FPGA accelerators. Explore our research, prototypes and engineering services.'],
  technologies: ['Technologies', 'Explore EEG and fNIRS acquisition, neuromorphic computing, embedded AI and FPGA design. Experiment with a simulated spiking neuron.'],
  fpga: ['Products & FPGA IP', 'Compare artificial, spiking and quantum-inspired neural accelerator designs for AMD FPGAs. Discuss board compatibility, demonstrations and licensing.'],
  research: ['Research & Publications', 'Find publications by Harpreet Singh on EEG functional connectivity, inner speech and probabilistic models for network security.'],
  projects: ['Engineering Projects', 'Explore engineering case studies in EEG game control, optical sensing, FPGA inference, circuit simulation and STM32 electronics.'],
  services: ['Engineering Services', 'Work with JDI Lab on hardware acceleration, embedded firmware, scientific data acquisition, AI models and research collaborations.'],
  about: ['About the Lab', 'Learn about JitDataInsights Lab Inc., our engineering methods, our history in British Columbia and the people guiding the lab.'],
  leadership: ['Leadership', 'Meet Harpreet Singh and Gurjit Singh, the engineering and operations leaders of JitDataInsights Lab Inc.'],
  contact: ['Discuss a Project', 'Contact Harpreet Singh about FPGA support, project feasibility, a technical demonstration or an academic collaboration.'],
  thanks: ['Message submitted', 'Confirmation of your project inquiry to JDI Lab.'],
  '404': ['Page not found', 'Find your way back to the JDI Lab website.']
};

const areas = [
  {
    id: 'neural', icon: 'signal', title: 'Neurotechnology', status: 'Research prototypes',
    brief: 'Neural recording and brain–computer interfaces',
    description: 'A brain–computer interface needs a reliable link between a signal and the event that produced it. We align electrical recordings (EEG) and optical measurements (fNIRS) with experimental cues, then use labelled trials to evaluate classifiers.',
    use: 'In a game prototype, a classifier turns a window of EEG into a direction or an idle state.',
    link: 'projects.html#bci', label: 'See the EEG game'
  },
  {
    id: 'neuromorphic', icon: 'nodes', title: 'Neuromorphic computing', status: 'Model and digital design research',
    brief: 'Spiking networks and temporal models',
    description: 'In a spiking network, timing carries information. We model how a neuron accumulates inputs, loses charge and fires when it crosses a threshold. Digital logic simulations help us check that a hardware implementation follows the same rules.',
    use: 'We study event-based vision and time-varying neural signals. Quantum-inspired variants use mathematical update rules on conventional hardware.',
    link: '#experiment', label: 'Try the neuron model'
  },
  {
    id: 'fpga', icon: 'chip', title: 'FPGA acceleration', status: 'Engineering preview',
    brief: 'Fixed-point inference and digital logic',
    description: 'A model that fits in software can exceed the memory or timing budget of a device. We convert trained models to fixed-point arithmetic, design data paths in Vitis HLS and check outputs against a software reference.',
    use: 'Work on AMD Artix-7 and Zynq platforms informs our approach to memory interfaces, scheduling and board tests.',
    link: 'fpga.html', label: 'Compare FPGA designs'
  },
  {
    id: 'edge', icon: 'board', title: 'Embedded AI', status: 'Engineering services',
    brief: 'Edge inference, electronics and firmware',
    description: 'We design sensor electronics, circuit boards and firmware together. We use quantization to fit artificial neural networks into the memory available on the device and test how quickly a new sample reaches the application.',
    use: 'Examples include a custom STM32 board and a Raspberry Pi recording system with live plots and synchronized data capture.',
    link: 'projects.html#stm32', label: 'See the board project'
  },
  {
    id: 'tools', icon: 'layers', title: 'AI agents and scientific data', status: 'Custom development',
    brief: 'Research automation and data pipelines',
    description: 'We build research tools that organize papers, preserve source references and automate repetitive analysis. For sensor studies, we connect raw recordings, event markers and metadata so a researcher can trace a result back to the original session.',
    use: 'An EEG workflow can convert labelled XDF recordings into CSV datasets for model training and replay.',
    link: 'services.html#automation', label: 'Discuss research tools'
  }
];

const products = [
  {
    id: 'ann', name: 'Artificial neural network', short: 'ANN', state: 'Engineering preview',
    intro: 'For a stream of samples or images that needs a local classification decision. We translate trained layers into fixed-point operations and compare the output with a software model.',
    stages: ['Input features', 'Fixed-point layers', 'Class scores'],
    platform: 'AMD FPGA targets with Vitis HLS and Vivado. Device fit depends on layer sizes, precision and memory.',
    use: 'Image classification and embedded sensor inference.'
  },
  {
    id: 'snn', name: 'Spiking neural network', short: 'SNN', state: 'Research prototype',
    intro: 'For data where the order of events matters. Leaky integrate-and-fire units retain state across time steps, then emit a spike when their input reaches a threshold.',
    stages: ['Timed events', 'Neuron state', 'Spike readout'],
    platform: 'AMD FPGA research designs with on-chip state. Buffer depth and timing require a board-specific review.',
    use: 'Event-based vision and time-windowed signal classification.'
  },
  {
    id: 'qsnn', name: 'Quantum-inspired spiking network', short: 'QiSNN', state: 'Experimental research',
    intro: 'We explore alternative rules for updating neuron state and compare them with conventional spiking models. These experiments run on classical digital hardware.',
    stages: ['Time bins', 'State update', 'Decision scores'],
    platform: 'Artix-7 research baseline. Portability and performance on other devices are still under evaluation.',
    use: 'Comparing temporal classifiers and studying when a model can make an early decision.'
  }
];

const publications = [
  {
    id: 'speech', year: 2026, topic: 'Neuroscience',
    title: 'Characterizing Neural Mechanisms of Speech Modalities with EEG Functional Connectivity',
    authors: 'Harpreet Singh, Brendon Penner, Kartik Iyer and Hardeep Ryait',
    venue: 'ICICT 2026 · Springer, Lecture Notes in Networks and Systems · Published online 6 October 2026',
    summary: 'How do brain signals change when someone speaks aloud or uses inner speech? We compared the relationships between EEG channels during the two tasks and explored whether a generative model could turn features of inner speech into directional images.',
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
    id: 'inference', title: 'Testing spiking networks on an FPGA', area: 'Hardware acceleration', state: 'Board prototype',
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
  ['firmware', 'board', 'Electronics and firmware', 'Bring a sensor or device concept. We can design the schematic and PCB, write firmware and test communication between peripherals and the application.'],
  ['ai', 'nodes', 'AI model deployment', 'We can help select a model, train a baseline, compare precision choices and measure how well the implementation runs on your device.'],
  ['sensing', 'signal', 'Scientific data acquisition', 'Plan a recording system around your sensors, sampling schedule and experimental events. We can build capture software, diagnostics and export tools.'],
  ['automation', 'layers', 'Research automation', 'We can develop AI assistants for literature review, organize source material and create repeatable workflows for labelling and checking data.'],
  ['collaboration', 'link', 'Research collaboration', 'For university and industrial teams, we can define a testable question, build an experimental prototype and agree on a validation plan.']
];

module.exports = { company, pages, areas, products, publications, projects, services };
