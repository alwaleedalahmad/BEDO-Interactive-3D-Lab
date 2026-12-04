export interface Hotspot {
  id: string;
  x: number; // Percentage from left
  y: number; // Percentage from top
  title: string;
  description: string;
  specs: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  subCategory: string;
  shortDescription: string;
  image: string;
  features: string[];
  model3dUrl: string;
  hotspots: Hotspot[];
  simulationParams: {
    unit: string;
    min: number;
    max: number;
    defaultVal: number;
    label: string;
  };
}

export const products: Product[] = [
  {
    id: "1",
    slug: "6-axis-basic-robot-arm",
    name: "6-Axis Industrial Robot Arm Trainer",
    category: "Mechatronics",
    subCategory: "Robotics",
    shortDescription:
      "A comprehensive training workstation for programming, kinematics, and trajectory control of 6-DOF industrial robotic arms.",
    image: "/images/robot.jpg",
    model3dUrl: "/models/robot_arm.glb",
    features: [
      "6 Degrees of Freedom (6-DOF) with ±0.05mm repeatability",
      "Supports G-Code programming and intuitive graphical teach pendant",
      "Integrated safety sensors with instant Emergency Stop",
      "Complete practical lab manual for engineering students",
    ],
    hotspots: [
      {
        id: "h1",
        x: 48,
        y: 25,
        title: "Smart End-Effector Gripper",
        description:
          "Interchangeable electromechanical gripper for high-precision pick-and-place operations.",
        specs: "Max Payload: 2.5 kg | Pneumatic/Electric",
      },
      {
        id: "h2",
        x: 52,
        y: 50,
        title: "High-Torque Servo Motors",
        description:
          "Closed-loop servo actuators with built-in encoders for real-time angle and velocity feedback.",
        specs: "24V DC | Resolution: 4096 PPR",
      },
      {
        id: "h3",
        x: 45,
        y: 78,
        title: "Main Motion Controller",
        description:
          "Industrial processor executing forward and inverse kinematics algorithms in real time.",
        specs: "Ethernet / Modbus / USB Interface",
      },
    ],
    simulationParams: {
      unit: "°/sec",
      min: 10,
      max: 180,
      defaultVal: 60,
      label: "Primary Joint Angular Velocity",
    },
  },
  {
    id: "2",
    slug: "plc-control-system",
    name: "Advanced PLC Training Kit",
    category: "Mechatronics",
    subCategory: "Control Technologies",
    shortDescription:
      "Industrial automation platform for hands-on training in Programmable Logic Controllers (PLC) and SCADA monitoring.",
    image: "/images/plc.jpg",
    model3dUrl: "/models/plc.glb",
    features: [
      "Authentic Siemens S7-1200 Industrial PLC unit",
      "7-inch color HMI panel for real-time process visualization",
      "4mm shrouded safety sockets with short-circuit protection",
      "Simulates industrial conveyor belts and sorting lines",
    ],
    hotspots: [
      {
        id: "h1",
        x: 40,
        y: 35,
        title: "Industrial PLC Module",
        description:
          "Core logic controller executing Ladder Diagram (LAD) and Function Block (FBD) programs.",
        specs: "14 DI / 10 DO / 2 AI",
      },
      {
        id: "h2",
        x: 65,
        y: 65,
        title: "I/O Fault & Signal Simulator",
        description:
          "Toggle switches and LED indicators for testing control logic prior to live actuation.",
        specs: "24V DC Industrial Standard",
      },
    ],
    simulationParams: {
      unit: "RPM",
      min: 0,
      max: 3000,
      defaultVal: 1500,
      label: "Conveyor Drive Motor Speed",
    },
  },
  {
    id: "3",
    slug: "raspberry-pi-iot-trainer",
    name: "Raspberry Pi & IoT Educational Trainer",
    category: "Computer Science & AI",
    subCategory: "IOT",
    shortDescription:
      "All-in-one modular training kit for developing Internet of Things (IoT) and Edge AI industrial applications.",
    image: "../../images/raspberry.jpg",
    model3dUrl: "https://modelviewer.dev",
    features: [
      "Powered by Raspberry Pi 4 Model B industrial core",
      "Integrated array of industrial sensors (Thermal, Humidity, Ultrasonic, IR)",
      "Built-in 7-inch capacitive touchscreen for live telemetry",
      "Supports MQTT, HTTP, and WebSocket cloud protocols",
    ],
    hotspots: [
      {
        id: "h1",
        x: 35,
        y: 40,
        title: "Raspberry Pi Processing Core",
        description:
          "Central computing unit running Python, Node-RED, and lightweight Edge AI models.",
        specs: "Quad-core Cortex-A72 | 4GB RAM",
      },
      {
        id: "h2",
        x: 68,
        y: 55,
        title: "Industrial Sensor Matrix",
        description:
          "Plug-and-play sensor modules with fault-protected banana jack terminals.",
        specs: "I2C / SPI / GPIO Interfaces",
      },
    ],
    simulationParams: {
      unit: "Hz",
      min: 1,
      max: 100,
      defaultVal: 20,
      label: "Sensor Telemetry Sampling Rate",
    },
  },
];
