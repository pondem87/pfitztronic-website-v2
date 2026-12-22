// Reviewed from catalogue/hardware at architecture commit 466846288ff63003825b1a5ed7dd0425bcc4193e.
export const hardwareCataloguePath = '/projects/iot-hub/hardware/';

export interface HardwarePhoto {
  file: string;
  alt: string;
  source?: string;
  caption?: string;
}

interface HardwareItem {
  photo: HardwarePhoto;
  name: string;
  description: string;
  specs: [label: string, value: string][];
  models?: string[];
}

interface ProductFamily extends HardwareItem {
  models: string[];
}

type HardwareCategory = {
  id: string;
  title: string;
  description: string;
} & (
  | { products: HardwareItem[]; families?: never }
  | { families: ProductFamily[]; products?: never }
);

export const hardwareCategories: HardwareCategory[] = [
  {
    id: 'gateways',
    title: 'Gateways',
    description: 'Connect field instruments and controllers to IoT Hub. Compact 4G gateways are candidates for monitoring remote Modbus instruments.',
    products: [
      {
        name: 'PUSR USR-M100',
        description: 'Collects readings from field instruments and reports them to a central system. Useful for borehole, tank and utility monitoring cabinets with a mix of serial instruments and analogue sensors.',
        specs: [
          ['Field inputs', 'Modbus RTU over RS-485, two 4–20 mA inputs and digital inputs'],
          ['Reporting', 'MQTT and JSON telemetry, with Modbus RTU/TCP conversion'],
          ['Network options', 'Ethernet or cellular, depending on model'],
        ],
        photo: {
          file: 'pusr-usr-m100',
          alt: 'PUSR USR-M100 with expansion modules',
          source: 'https://www.pusr.com/uploads/20240418/54323c58578f0ba494ce367b7a4caa9d.pdf#page=1',
        },
      },
      {
        name: 'PUSR USR-M100S',
        description: 'Connects field instruments at sites where connectivity can drop, such as remote pumping stations. Supported configurations use an external SD card to cache readings during outages.',
        specs: [
          ['Field inputs', 'Modbus RTU over RS-485, two 4–20 mA inputs and digital inputs'],
          ['Reporting', 'MQTT and JSON telemetry'],
          ['Offline storage', 'External SD card on supported configurations'],
        ],
        photo: {
          file: 'pusr-usr-m100s',
          alt: 'PUSR USR-M100S industrial gateway with labelled connections',
          source: 'https://www.pusr.com/uploads/20250730/b27c1de74bb50bdaf9840ed83a14f269.pdf#page=8',
        },
      },
      {
        name: 'IOTRouter EM300 GL',
        description: 'A programmable gateway for sites that need local data processing alongside cloud reporting. Useful in multi-equipment pump stations and industrial sites with PLCs and expansion I/O.',
        specs: [
          ['Field integration', 'Modbus RTU/TCP, supported PLC protocols and expandable I/O'],
          ['Connectivity', 'Ethernet, Wi-Fi 6 and LTE Cat.1 on the GL radio'],
          ['Edge functions', 'Local logic and store-and-forward telemetry'],
        ],
        photo: {
          file: 'iotrouter-em300',
          alt: 'IOTRouter EM300 chassis with network ports and antenna connectors',
          source: 'https://en.iotrouter.com/wp-content/uploads/pdf-down/EM300_Product_Specification.pdf#page=3',
          caption: 'EM300 chassis shown.',
        },
      },
      // Compact 4G gateway candidates from architecture commit 97816fec9177ba5e1fcd50859b7ecf223e825b22.
      {
        name: 'Acrel AWT100-4G',
        description: 'A compact data transfer unit (DTU) for reading Modbus instruments over RS-485 and reporting readings at set intervals over 4G. A candidate for remote metering sites with DIN-rail cabinets.',
        specs: [
          ['Field connection', 'Modbus RTU over RS-485, up to 30 devices'],
          ['Installation', 'DIN rail, 24 V DC'],
          ['Site fit', 'Confirm local carrier coverage and compatibility with the telemetry receiver'],
        ],
        photo: {
          file: 'acrel-awt100-4g',
          alt: 'Acrel AWT100 wireless terminal with an external antenna',
          source: 'https://www.acrel-global.com/Content/upload/PDF/2021805736/329-AWT100-Manual.pdf#page=4',
          caption: 'AWT100 series shown.',
        },
      },
      {
        name: 'ZLAN ZLAN8308',
        description: 'A compact data transfer unit (DTU) that reads Modbus registers and formats readings as JSON for MQTT reporting over 4G. A candidate for remote sites with serial meters or sensors.',
        specs: [
          ['Field connection', 'Modbus RTU over RS-232 or RS-485'],
          ['Connectivity and power', '4G LTE Cat 1, 9–24 V DC'],
          ['Site fit', 'Confirm local carrier coverage and secure MQTT compatibility with the telemetry receiver'],
        ],
        photo: {
          file: 'zlan-zlan8308',
          alt: 'ZLAN8308 data transfer unit showing its labelled serial connections and 4G indicators',
          source: 'https://www.zlan-iot.com/products_ZLAN8308.htm',
        },
      },
    ],
  },
  {
    id: 'level-sensors',
    title: 'Level sensors',
    description: 'Measure water levels in tanks and boreholes.',
    products: [
      {
        name: 'GAMICOS GLT500',
        description: 'A submerged pressure probe that measures the water column above it. Useful for tracking tank levels and borehole drawdown where a probe can stay immersed.',
        specs: [
          ['Measurement', 'Hydrostatic pressure, with selectable ranges by model'],
          ['Output options', '4–20 mA or RS-485, depending on configuration'],
          ['Probe', 'Stainless-steel housing rated IP68'],
        ],
        photo: {
          file: 'gamicos-glt500',
          alt: 'GAMICOS GLT500 submersible level probe',
          source: 'https://www.gamicos.com/Products/GLT500-Water-Tank-Level-Sensor',
        },
      },
      {
        name: 'Honde ultrasonic level sensor',
        description: 'Measures distance to the water from above the surface. Useful in accessible tanks and sumps where contact with the liquid is undesirable.',
        specs: [
          ['Measurement', 'Non-contact ultrasonic distance'],
          ['Wireless option', 'LoRaWAN, with regional band and coverage to check'],
          ['Installation factors', 'Clear beam path, dead band and measuring range'],
        ],
        photo: {
          file: 'honde-ultrasonic-probe',
          alt: 'Black Honde ultrasonic water level sensor with its cable and connector',
          source: 'https://hondetechco.en.made-in-china.com/product/BJTUoKblgmaZ/China-High-Precision-Non-Contact-Ultrasonic-Level-Sensor-with-Lorawan-for-Waste-Bin-Monitoring.html',
        },
      },
    ],
  },
  {
    id: 'electrical-acquisition-modules',
    title: 'Electrical acquisition modules',
    description: 'Track current draw from pumps, motors and other equipment using multi-channel AC modules, split-core AC sensors and Hall-effect transducers.',
    // Electrical acquisition records reviewed at architecture commit 38b79ca81628826b693654c0991db8770ecd5806.
    products: [
      {
        name: 'Taihua TD-34XXC AC current acquisition module',
        description: 'Measures true RMS AC current on several circuits from one module. The 3404C reads four channels and the 3408C reads eight.',
        specs: [
          ['Current ranges', '0–5 A, 0–10 A, 0–20 A or 0–50 A, depending on the ordered configuration'],
          ['Sensing', 'Integrated transformers with 9.5 mm apertures, 45–65 Hz'],
          ['Readout', 'Modbus RTU over RS-485'],
          ['Power supply', '9–30 V DC, nominal 24 V DC'],
        ],
        photo: {
          file: 'taihua-td-34xxc',
          alt: 'Taihua TD-34XXC current acquisition module with four sensor apertures',
          caption: 'Four-channel model shown.',
        },
      },
      {
        name: 'Qineng QNDBK3 split-core AC current transducer',
        description: 'Measures single-phase AC current on an individual conductor. The split-core design suits retrofits on existing motors and circuits.',
        specs: [
          ['Measurement', 'Single-phase AC current at 50 Hz'],
          ['Model options', '10–50 mm apertures, with rated inputs from 5 A to 2,000 A across the series'],
          ['Readout', 'Modbus over RS-485'],
          ['Power supply', '12 V DC'],
        ],
        photo: {
          file: 'qineng-qndbk3',
          alt: 'Qineng QNDBK3 split-core current transducers in several aperture sizes',
          source: 'https://njqineng.en.made-in-china.com/product/WrbUqNyArVhe/China-Qndbk3-10-AC-5A-10A-20A-50A-100A-200A-300A-Output-RS485-Modbus-Open-Type-Transformer-CT-Clamp-Transducer-Transmitter-Split-Core-Current-Sensor.html',
          caption: 'QNDBK3 series shown.',
        },
      },
      {
        name: 'KEHAO KTC8 Hall-effect current transducer',
        description: 'Hall-effect current sensing for AC motors and DC equipment such as solar-powered pumps and battery systems.',
        specs: [
          ['Measurement', 'AC or DC current, depending on the variant'],
          ['Output options', '4–20 mA, 0–10 V or RS-485, depending on the variant'],
        ],
        photo: {
          file: 'kehao-ktc8',
          alt: 'Three KEHAO current transducers in different enclosure styles',
          source: 'https://www.machineryoffers.com/offer/49764-Hall-Sensor-Current-Sensor-AC-DC-Current-Sensor-0-1000A-AC-Current-Transformer-Hall-Effect-Current-Transmitter.html',
          caption: 'Representative KEHAO transducers shown.',
        },
      },
    ],
  },
  {
    id: 'household-water-meters',
    title: 'Household water meters',
    description: 'Track consumption on individual buildings, residential connections and small service lines.',
    products: [
      {
        name: 'Kaifeng Xintai Kent-type water meter',
        description: 'A rotary piston meter for tracking household or small service-line consumption. Pulse counting can add remote totals to the mechanical meter reading.',
        specs: [
          ['Measuring principle', 'Positive-displacement rotary piston'],
          ['Readout', 'Volume pulses with a compatible pickup'],
          ['Selection points', 'Nominal size, low-flow rating and litres per pulse'],
        ],
        photo: {
          file: 'kent-rotary-piston',
          alt: 'Elster Kent V100 rotary piston water meter',
          source: 'https://www.heatcombustion.co.uk/elster-kent-v100-water-meters',
          caption: 'Elster Kent V100 shown.',
        },
      },
      {
        name: 'Shengda household water meter',
        description: 'A compact meter for individual buildings, residential connections or smaller branch lines. Pairing it with a compatible counter makes it possible to compare consumption across points.',
        specs: [
          ['Nominal sizes', 'DN15–DN20 options'],
          ['Readout', 'Pulse output'],
          ['Selection points', 'Flow range, connection and litres per pulse'],
        ],
        photo: {
          file: 'shengda-household',
          alt: 'Shengda brass volumetric water meter',
          source: 'https://www.shengdawatermeter.com/volumetric-water-meter.html',
          caption: 'Shengda volumetric meter shown.',
        },
      },
      {
        name: 'BMAG brass multi-jet water meter',
        description: 'A dry-dial meter for homes and small commercial service connections. Pair its pulse output with a compatible counter to track cumulative water use remotely.',
        specs: [
          ['Measuring principle', 'Multi-jet impeller with a dry dial'],
          ['Nominal sizes', 'DN15 and DN20 household options'],
          ['Connection', 'BSP or NPT threads, depending on the model'],
          ['Readout', 'Mechanical register and pulse output'],
        ],
        photo: {
          file: 'bmag-mtw-multijet',
          alt: 'BMAG brass multi-jet water meter with an open dial cover and pulse cable',
          source: 'https://www.bmagmeter.com/product/mtw-brass-multi-jet-water-meter-with-pulse-output/',
          caption: 'BMAG MTW series shown.',
        },
      },
    ],
  },
  {
    id: 'bulk-water-meters',
    title: 'Bulk water meters',
    description: 'Track consumption on main supply lines, irrigation feeds and facility inlets with sustained flow.',
    products: [
      {
        name: 'Shengda Woltmann bulk water meter',
        description: 'A bulk turbine meter for main supply lines, irrigation feeds and facility inlets with sustained flow. A compatible pickup can add remote consumption totals.',
        specs: [
          ['Measuring principle', 'Woltmann turbine in a cast-iron body'],
          ['Connection', 'Flanged, with size and pressure class by model'],
          ['Readout', 'Optional pulse pickup'],
        ],
        photo: {
          file: 'shengda-woltmann',
          alt: 'Shengda blue flanged Woltmann water meter',
          source: 'https://www.shengdawatermeter.com/woltman-type-water-meter.html',
          caption: 'Shengda Woltmann family shown.',
        },
      },
    ],
  },
  {
    id: 'pulse-counters',
    title: 'Pulse counters',
    description: 'Count pulses from compatible meters and expose the totals over Modbus RTU.',
    products: [
      {
        name: 'WAYJUN WJ150-485',
        description: 'Accumulates pulses from compatible water meters so a gateway or PLC can read running totals. Useful for adding remote readings to existing pulse-output meters.',
        specs: [
          ['Counting mode', 'Two independent digital inputs in dual-counter mode'],
          ['Readout', 'Modbus RTU over RS-485'],
          ['Count retention', 'Automatic save option for power loss'],
        ],
        photo: {
          file: 'wayjun-wj150',
          alt: 'WAYJUN WJ150 pulse counter module',
          source: 'https://www.wayjun.net/index.php?main_page=product_info&products_id=118',
        },
      },
    ],
  },
  {
    id: 'solenoid-valves',
    title: 'Solenoid valves',
    description: 'Open and close water lines for irrigation and distribution.',
    products: [
      {
        name: 'Xingfeng PSV-63',
        description: 'A latching irrigation valve for zone switching in battery or solar-powered installations. It holds its selected position between switching pulses.',
        specs: [
          ['Connection', 'DN50 with G2 BSPP female ports'],
          ['Actuation', 'Latching solenoid'],
          ['Feedback options', 'Position or measured flow and pressure, depending on controller'],
        ],
        photo: {
          file: 'xingfeng-psv-63',
          alt: 'Xingfeng PSV-63 irrigation valve with blue actuator',
          source: 'https://www.solenoidvalve-factory.com/product/2-inch-irrigation-solenoid-valve/psv63-2-inch-female-thread-irrigation-solenoid-valve.html',
        },
      },
      {
        name: 'Small water solenoid valve',
        description: 'A normally closed valve for on-off control of smaller water lines, such as tank filling or a branch supply. It closes when its coil is de-energised.',
        specs: [
          ['Valve body options', 'Plastic or brass, depending on the model'],
          ['Nominal sizes', 'Options include DN15, DN20, DN25, DN32 and DN40'],
          ['Default position', 'Normally closed'],
          ['Selection points', 'Port thread, coil voltage and operating pressure'],
        ],
        photo: {
          file: 'vpc-2w',
          alt: 'VPC Pneumatic 2W series brass solenoid valve',
          source: 'https://www.vpc-pneumatic.com/2w-series-2-way-direct-acting-solenoid-valve.html',
          caption: 'VPC 2W brass valve shown.',
        },
      },
      {
        name: 'Shaanxi Beyond DN50 irrigation valve',
        description: 'A two-inch valve for switching irrigation zones and controlling water delivery. Controller options can provide valve-state feedback or flow and pressure signals.',
        specs: [
          ['Nominal size', 'DN50 (2 in)'],
          ['Feedback options', 'Valve state, or flow and pressure, depending on controller'],
          ['Selection points', 'Port standard and minimum operating pressure'],
        ],
        photo: {
          file: 'xingfeng-psv-63',
          alt: 'Xingfeng PSV-63 irrigation valve with blue actuator',
          source: 'https://www.solenoidvalve-factory.com/product/2-inch-irrigation-solenoid-valve/psv63-2-inch-female-thread-irrigation-solenoid-valve.html',
          caption: 'Xingfeng PSV-63 shown.',
        },
      },
    ],
  },
  {
    id: 'contactors',
    title: 'Contactors',
    description: 'Switch pumps and other AC loads within a suitably specified control assembly.',
    families: [
      {
        name: 'CNC Electric CJX2s',
        photo: {
          file: 'cnc-cjx2s',
          alt: 'CNC Electric CJX2s three-pole contactor',
          source: 'https://cnc-official.com/products/cnc-cjx2s-ac-contactor-3phase-3pole-no-nc-coil-voltage',
          caption: 'Representative family photo.',
        },
        description: 'Three-pole AC contactors for motor starters, including borehole, booster and transfer pumps. Auxiliary contacts can signal the contactor position to a controller.',
        specs: [
          ['Main contacts', 'Three poles'],
          ['AC-3 frame sizes', '9–95 A across the listed family at 380/400 V'],
          ['Selection points', 'Motor duty and exact coil voltage'],
        ],
        models: ['CJX2s-09', 'CJX2s-12', 'CJX2s-18', 'CJX2s-25', 'CJX2s-32', 'CJX2s-38', 'CJX2s-40', 'CJX2s-50', 'CJX2s-65', 'CJX2s-80', 'CJX2s-95'],
      },
      {
        name: 'CNC Electric YCC7',
        photo: {
          file: 'cnc-ycc7',
          alt: 'CNC Electric YCC7 three-pole contactor',
          source: 'https://www.cncele.com/uploads/YCC7.pdf#page=1',
          caption: 'Representative family photo.',
        },
        description: 'Three-pole AC contactors for motor starter panels and pump control. Select the frame and coil to suit the starter and the controller output.',
        specs: [
          ['Main contacts', 'Three poles'],
          ['Listed frames', '12, 18, 32 and 95'],
          ['Selection points', 'Model-specific AC-3 rating and coil voltage'],
        ],
        models: ['YCC7-12', 'YCC7-18', 'YCC7-32', 'YCC7-95'],
      },
    ],
  },
  {
    id: 'current-monitoring-relays',
    title: 'Current-monitoring relays',
    description: 'Use current thresholds to indicate when a pump or other load is drawing current.',
    products: [
      {
        name: 'GEYA GRI8-06A',
        description: 'Detects when an AC load crosses a current threshold. Useful for indicating pump operation or unexpected undercurrent at a control cabinet.',
        specs: [
          ['Sensing', '50 Hz AC'],
          ['Threshold modes', 'Overcurrent or undercurrent'],
          ['Output', 'Relay changeover contacts'],
        ],
        photo: {
          file: 'geya-gri8-06a',
          alt: 'GEYA GRI8-06A current monitoring relay',
          source: 'https://www.geya.net/product/current-monitoring-relay-gri8-06a/',
        },
      },
      {
        name: 'GEYA GRI8-06B',
        description: 'Detects when an AC or DC load crosses a current threshold. Useful for signalling equipment state in systems that include DC pumps or other DC loads.',
        specs: [
          ['Sensing', '50 Hz AC or DC'],
          ['Threshold modes', 'Overcurrent or undercurrent'],
          ['Output', 'Relay changeover contacts'],
        ],
        photo: {
          file: 'geya-gri8-06b',
          alt: 'GEYA GRI8-06B current monitoring relay',
          source: 'https://www.geya.net/product/current-monitoring-relay-gri8-06b/',
        },
      },
    ],
  },
  {
    id: 'power-supplies',
    title: 'Power supplies',
    description: 'Supply DC power to equipment in control cabinets.',
    families: [
      {
        name: 'Hyrite HDR',
        photo: {
          file: 'hyrite-hdr',
          alt: 'Hyrite HDR 20 W DIN rail supply',
          source: 'https://www.hyrite.com/indoor-power-supply/led-power-supply-hdr-5e-12e-24e-48e-20.html',
          caption: '20 W example.',
        },
        description: 'Compact DIN-rail supplies for small instrumentation cabinets with gateways, sensors or relay circuits.',
        specs: [
          ['Nominal output options', '5, 12, 24 or 48 V DC'],
          ['Power classes', '20, 45 or 75 W'],
          ['Selection points', 'Model-specific output current and enclosure temperature'],
        ],
        models: [
          'HDR-5U20', 'HDR-12U20', 'HDR-24U20', 'HDR-48U20',
          'HDR-5U45', 'HDR-12U45', 'HDR-24U45', 'HDR-48U45',
          'HDR-5U75', 'HDR-12U75', 'HDR-24U75', 'HDR-48U75',
        ],
      },
      {
        name: 'Hyrite NDR',
        photo: {
          file: 'hyrite-ndr',
          alt: 'Hyrite NDR 100 W DIN rail supply',
          source: 'https://www.hyrite.com/indoor-power-supply/din-rail-power-supply/led-power-supply-ndr-12e-24e-48e-100.html',
          caption: '100 W example.',
        },
        description: 'DIN-rail supplies for industrial cabinets with several DC loads, such as I/O modules, gateways and control relays.',
        specs: [
          ['Nominal output options', '12, 24 or 48 V DC'],
          ['Power classes', '100, 150, 250 or 500 W'],
          ['Selection points', 'Model-specific output current and startup demand'],
        ],
        models: [
          'NDR-12U100', 'NDR-24U100', 'NDR-48U100',
          'NDR-12U150', 'NDR-24U150', 'NDR-48U150',
          'NDR-12U250', 'NDR-24U250', 'NDR-48U250',
          'NDR-12U500', 'NDR-24U500', 'NDR-48U500',
        ],
      },
      {
        name: 'Hyrite NDR-E',
        photo: {
          file: 'hyrite-ndr-e',
          alt: 'Hyrite NDR-E 150 W DIN rail supply',
          source: 'https://www.hyrite.com/ndr-150e-150w-din-rail-led-power-supply.html',
          caption: '150 W example.',
        },
        description: 'DIN-rail supplies for cabinets that need a higher-capacity DC rail for groups of controllers, modules or other compatible equipment.',
        specs: [
          ['Nominal output options', '12, 24, 36 or 48 V DC, depending on power class'],
          ['Power classes', '75, 150, 240 or 480 W'],
          ['Selection points', 'Output current and ambient-temperature derating'],
        ],
        models: [
          'NDR-12U75E', 'NDR-24U75E', 'NDR-48U75E',
          'NDR-12U150E', 'NDR-24U150E', 'NDR-48U150E',
          'NDR-24U240E', 'NDR-36U240E', 'NDR-48U240E',
          'NDR-24U480E', 'NDR-36U480E', 'NDR-48U480E',
        ],
      },
    ],
  },
];
