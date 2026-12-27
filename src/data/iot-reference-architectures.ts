// Public summary of water-management RA-001, RA-002 and RA-003, revision 1,
// from the Pfitztronic architecture repository. These are proposed reference
// compositions, not a catalogue of verified deployments or selected products.
export const referenceArchitecturesPath = '/projects/iot-hub/reference-architectures/';

export type Signal = {
  title: string;
  detail: string;
  icon: string;
  tone: 'water' | 'flow' | 'electrical' | 'storage';
  acquisition?: string;
};

export type WaterArchitecture = {
  id: 'ra-001' | 'ra-002' | 'ra-003';
  code: string;
  shortName: string;
  title: string;
  tone: 'source' | 'enhanced' | 'control';
  description: string;
  outcomes: string[];
  scope: string;
  signals: Signal[];
  control: boolean;
};

const sourceSignals: Signal[] = [
  { title: 'Groundwater level', detail: 'Hydrostatic borehole probe', icon: 'water', tone: 'water' },
  { title: 'Discharge volume & flow', detail: 'Woltmann pulse-output meter', icon: 'gauge-high', tone: 'flow', acquisition: 'Modbus pulse counter' },
];

const enhancedSignals: Signal[] = [
  ...sourceSignals,
  { title: 'Pump current', detail: 'Quantitative current transducer', icon: 'bolt', tone: 'electrical' },
  { title: 'Tank water level', detail: 'Level transmitter', icon: 'fill-drip', tone: 'storage' },
];

export const waterArchitectures: WaterArchitecture[] = [
  {
    id: 'ra-001',
    code: 'RA-001',
    shortName: 'Borehole yield',
    title: 'Borehole Yield and Sustainability Monitoring',
    tone: 'source',
    description: 'Understand how much water your borehole produces, how the groundwater level responds to pumping and how reliably it recovers.',
    outcomes: [
      'Track daily withdrawal and pumping flow.',
      'Assess drawdown, recovery and borehole productivity trends.',
      'Estimate prudent extraction targets and future capacity when sufficient evidence is available.',
    ],
    scope: 'Monitoring only. Water delivery is inferred from discharge flow; motor energization and end-use consumption are not measured. Estimates are advisory and do not establish sustainable aquifer yield.',
    signals: sourceSignals,
    control: false,
  },
  {
    id: 'ra-002',
    code: 'RA-002',
    shortName: 'Pump & storage',
    title: 'Enhanced Borehole and Water Storage Monitoring',
    tone: 'enhanced',
    description: 'Build on RA-001 by comparing pump electrical behaviour, groundwater response, discharge and available water storage in one view.',
    outcomes: [
      'Observe actual current and infer pump operating state.',
      'Identify abnormal load or current without confirmed water delivery for investigation.',
      'Estimate usable tank reserves and potential shortfalls when sufficient data are available.',
    ],
    scope: 'Adds pump current and tank level monitoring. No remote control or new protective trip function. Current alone does not measure pump efficiency; tank balance is not independently measured consumption.',
    signals: enhancedSignals,
    control: false,
  },
  {
    id: 'ra-003',
    code: 'RA-003',
    shortName: 'Monitoring & control',
    title: 'Borehole and Water Storage Monitoring and Control',
    tone: 'control',
    description: 'Build on RA-002 with authorized remote pump start and stop, subject to local protection and operating permission.',
    outcomes: [
      'Request a pump start or stop remotely.',
      'Verify the electrical and hydraulic response using independent feedback, current and flow.',
      'Record accepted, rejected, unconfirmed or inconsistent command outcomes.',
    ],
    scope: 'Operator-directed on/off control, not automatic refill or remote fault reset. A compatible motor starter, site-specific safety design, verified control interface and independent protection are required; a drive or solar controller may need its designated run/stop interface instead.',
    signals: enhancedSignals,
    control: true,
  },
];

type Availability = 'Included' | 'Not included' | 'Evidence dependent' | 'Operator-directed refill';
type ComparisonRow = { label: string; values: [Availability, Availability, Availability] };

const all: ComparisonRow['values'] = ['Included', 'Included', 'Included'];
const estimateAll: ComparisonRow['values'] = ['Evidence dependent', 'Evidence dependent', 'Evidence dependent'];
const enhanced: ComparisonRow['values'] = ['Not included', 'Included', 'Included'];
const estimateEnhanced: ComparisonRow['values'] = ['Not included', 'Evidence dependent', 'Evidence dependent'];
const last: ComparisonRow['values'] = ['Not included', 'Not included', 'Included'];
const none: ComparisonRow['values'] = ['Not included', 'Not included', 'Not included'];

export const comparisonGroups: { title: string; rows: ComparisonRow[] }[] = [
  {
    title: 'Business capabilities',
    rows: [
      { label: 'Water source monitoring', values: all },
      { label: 'Water storage monitoring', values: enhanced },
      { label: 'Water source control', values: last },
      { label: 'Water storage control', values: ['Not included', 'Not included', 'Operator-directed refill'] },
      { label: 'Data acquisition, communication, processing, storage & presentation', values: all },
      { label: 'Messaging / advisory notification', values: all },
      { label: 'Operating rule & configuration change management', values: all },
      { label: 'Direct water usage monitoring / control', values: none },
    ],
  },
  {
    title: 'Monitoring and analytics',
    rows: [
      { label: 'Groundwater level', values: all },
      { label: 'Borehole withdrawal volume & flow rate', values: all },
      { label: 'Drawdown & recovery awareness', values: all },
      { label: 'Water delivery state inferred from flow', values: all },
      { label: 'Historical trends & dashboard', values: all },
      { label: 'Estimated daily extraction target & source forecasts', values: estimateAll },
      { label: 'Advisory alerts & data-quality status', values: all },
      { label: 'Quantitative pump current', values: enhanced },
      { label: 'Pump electrical operating state & condition indicators', values: enhanced },
      { label: 'Tank level & estimated usable volume', values: enhanced },
      { label: 'Storage shortfall forecast', values: estimateEnhanced },
    ],
  },
  {
    title: 'Operational control',
    rows: [
      { label: 'Authorized remote pump start / stop', values: last },
      { label: 'Independent command-outcome feedback', values: last },
      { label: 'Command history & audit trail', values: last },
      { label: 'Automatic tank refill / remote fault reset', values: none },
    ],
  },
];
