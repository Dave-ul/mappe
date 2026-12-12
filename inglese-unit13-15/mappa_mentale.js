// Mappa di inglese tecnico (A4 verticale, nero + blu, forme miste): Sensing Technologies e The Automotive Industry
// and the Environment. Tutte le parole di contenuto_mappa.js (versione a riquadri, sostituita) e, dal 2026-12-09,
// le parole chiave della spiegazione completa (spiegazione.js) per riempire il foglio. Dalla radice del repo:
// node genera_albero.js inglese-unit13-15 ~/Documenti/Scuola/Mappe/Inglese/Mappa_inglese_unit13-15.pdf

const tab = (intest, righe) => `<table>${intest ? `<tr>${intest.map((c) => `<th>${c}</th>`).join("")}</tr>` : ""}${righe.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;

const facciate = [
  {
    centro: "Sensing Technologies<br><small>words · ideas</small>",
    rami: [
      { n: 1, h: "Key terms", foglie: [
        { t: tab(["EN", "IT · meaning"], [
          ["sensor", "sensore · input → electric or optical signal (<i>to sense</i>)"],
          ["detector", "rilevatore · radio waves (<i>to detect</i>)"],
          ["transducer", "trasduttore · one energy → another; feedback"],
          ["relay", "relè · switch, low-power signal"],
          ["actuator", "attuatore · motion"],
          ["thermistor", "termistore → temperature"],
          ["potentiometer", "potenziometro → position"],
          ["strain gauge", "estensimetro → force"],
          ["buzzer", "cicalino"],
          ["solenoid valve", "valvola solenoide"],
        ]) },
      ] },
      { n: 2, h: "Why sensors matter", forma: "gruppo", foglie: [
        { t: "<b>key technology</b>" }, { t: "environment" }, { t: "medicine" }, { t: "commerce" }, { t: "security" },
        { t: "industry: more control over processes → better products" }, { t: "self-monitoring" },
        { t: "self-correcting" }, { t: "self-modifying" },
      ] },
      { n: 3, h: "Sensors can…", foglie: [
        { t: tab(null, [
          ["see", "photonics"],
          ["feel", "physical measurements"],
          ["smell", "electronic noses"],
          ["hear", "ultrasonics"],
          ["think", "smart electronics, wireless"],
          ["move", "+ actuators"],
        ]) },
      ] },
      { n: 4, h: "Mechatronics", forma: "mentale", centro: "mecha-<br>tronics", foglie: [
        { t: "mechanics + electronics + computer science" },
        { t: "1969, Tetsuro Mori" },
        { t: "key technology: <b>sensors</b>" },
        { t: "car: 25–50 CPUs" },
        { t: "ABS: wheels lock up → electronic braking" },
        { t: "tyre sensors → dashboard icon" },
      ] },
      { n: 5, h: "Control systems", forma: "confronto", colonne: [
        { h: "open-loop", foglie: [{ t: "no feedback" }, { t: "dimmer, knob" }, { t: "only a person corrects" }] },
        { h: "closed-loop", foglie: [{ t: "transducer monitors output → feedback" }, { t: "corrects automatically" },
          { t: "mechatronics: motor, actuator, controller" }] },
      ] },
      { n: 6, h: "PLC · Programmable Logic Controller", da: "relay", foglie: [
        { t: "late 1960s, Richard Morley · replaces relay logic (failures, delays)" },
        { t: "robust: heat, cold, dust, moisture · easy to program" },
        { t: "first PLCs: bad with complex data" },
        { t: "CPU: 16 or 32-bit, logic, maths, self-diagnostics" },
        { t: "ROM = operating system · RAM = I/O status, timers, counters" },
        { t: "programming device: computer or console" },
      ] },
      { n: 7, h: "PLC: inputs → outputs", forma: "catena", foglie: [
        { t: "inputs: switches, keyboards, sensors, robots, visual systems (digital or analogue)" },
        { t: "CPU = brain" },
        { t: "outputs: motors, lights, buzzers, valves" },
      ] },
      { n: 8, h: "Smart sensors", da: "IoT, IIoT", foglie: [
        { t: "RFID tags" },
        { t: "identify · locate · environment" },
        { t: "warehouses: temperature, humidity, alarms" },
        { t: "quality control, <b>big data</b>" },
      ] },
      { n: 9, h: "Industrial electronics", foglie: [
        { t: "automation of industrial processes" },
        { t: "fuses → PLCs, motor drives, robots" },
        { t: "automotive, power, chemical plants, refineries, mines" },
        { t: "<b>controls engineer</b>: PLC, HMI (Human Machine Interface), servo drives, debug, CAD, fault-tolerant" },
      ] },
      { n: 10, h: "Photoelectric sensor", largo: true, forma: "catena", foglie: [
        { t: "pulse generator" }, { t: "emitter: LED, laser" }, { t: "object" },
        { t: "receiver: photodiode, phototransistor" }, { t: "amplifier (sensitivity adjustment)" },
        { t: "sync detector" }, { t: "level sensor" }, { t: "output" },
      ] },
      { n: 11, h: "Photoelectric sensor: how", largo: true, foglie: [
        { t: "factory automation · emitter <b>pulse-modulated</b> (oscillator) · receiver tuned to emitter frequency → ignores ambient light · voltage amplified, demodulated · voltage regulator" },
      ] },
    ],
  },
  {
    centro: "Automotive Industry and Environment<br><small>cars · electronics</small>",
    rami: [
      { n: 1, h: "Engine strokes", forma: "catena", foglie: [
        { t: "intake" }, { t: "compression" }, { t: "combustion" }, { t: "exhaust" },
      ] },
      { n: 2, h: "Engine parts", foglie: [
        { t: tab(null, [
          ["intake / exhaust valves", "valvole di aspirazione / scarico"],
          ["spark plug", "candela"],
          ["piston, cylinder", "pistone, cilindro"],
          ["oil sump", "coppa dell'olio"],
          ["braking system", "sistema frenante"],
        ]) },
      ] },
      { n: 3, h: "BEV", da: "battery electric vehicle", forma: "catena", foglie: [
        { t: "rechargeable batteries" }, { t: "controller" }, { t: "electric motor" }, { t: "wheels" },
      ] },
      { n: 4, h: "Electric vehicles", foglie: [
        { t: tab(["type", "key words"], [
          ["<b>BEV</b>", "all-electric, grid charging, zero emissions, 60–200+ miles"],
          ["<b>plug-in hybrid</b>", "short range on battery, then petrol"],
          ["<b>conventional hybrid</b>", "no plug, recharges while braking"],
          ["<b>solar car · fuel cell</b>", "other energy sources"],
        ]) },
        { t: "hybrid: less fuel, fewer emissions; powertrain: DC-DC converters, kinetic energy of braking" },
      ] },
      { n: 5, h: "Electric cars", forma: "confronto", colonne: [
        { h: "pros", foglie: [{ t: "environmentally friendly, quiet" }, { t: "lower maintenance" },
          { t: "zero tailpipe emissions" }, { t: "renewables (wind, solar) → emission-free" }] },
        { h: "cons", foglie: [{ t: "high cost, limited range" }, { t: "few charging spots" },
          { t: "pollution where power is generated (power station)" }] },
      ] },
      { n: 6, h: "History", forma: "tempo", foglie: [
        { l: "after WWII", t: "semiconductors" },
        { l: "1960s", t: "solid-state diodes, transistor ignition" },
        { l: "1970s", t: "microprocessors" },
        { l: "since 2008", t: "electric cars come back: better batteries, oil expensive, greenhouse gases" },
      ] },
      { n: 7, h: "Batteries", foglie: [
        { t: "chemical energy → electricity → mechanical energy (Volta's battery)" },
        { t: tab(["Li-ion pros", "Li-ion cons"], [
          ["high specific energy", "life span ~5 years"],
          ["saves space, weight", "flammable"],
          ["good charging time", "only −10 → +30 °C"],
        ]) },
        { t: "specific energy = energy/kg · specific power = power/kg · life span = cycles + age" },
        { t: "lead-acid obsolete → lithium-ion, lithium polymer" },
        { t: "goal: 500 km, charge in seconds; charging spots expensive" },
      ] },
      { n: 8, h: "A good battery", forma: "gruppo", foglie: [
        { t: "safety" }, { t: "life span" }, { t: "performance" }, { t: "specific energy" }, { t: "specific power" }, { t: "cost" },
      ] },
      { n: 9, h: "ECU", da: "electronic control unit", foglie: [
        { t: "20–50 sensors → ECU → 20–30 actuators (pneumatic, hydraulic, electrical)" },
        { t: "car ≈ 80% electronics, miniaturization" },
        { t: "40–100 ECUs, embedded computers" },
        { t: "first engine control unit → now any electronic" },
        { t: "controls ignition, emissions, cooling, throttle (farfalla), injectors" },
      ] },
      { n: 10, h: "Energy efficiency", da: "greenhouse gases", forma: "passi", foglie: [
        { t: "temperature + humidity sensor" },
        { t: "ventilation → no fogging of the windscreen" },
        { t: "air-con off → less energy" },
      ] },
      { n: 11, h: "Sensor types", foglie: [
        { t: tab(null, [
          ["engine", "oxygen, throttle, crank position, coolant temperature, air flow"],
          ["speed", "wheel, speedometer, piezoelectric"],
          ["vehicle", "parking, rain, air conditioning, oil, fuel gauge"],
        ]) },
        { t: "transport: only sector with emissions higher than in 1990" },
      ] },
      { n: 12, h: "Lidar", da: "self-driving car", foglie: [
        { t: "light detection and ranging" },
        { t: "laser pulses → reflected → distance → 3-D map" },
        { t: "few cm at more than 100 m" },
        { t: "bulky, expensive → solid-state: cheaper, smaller" },
        { t: "niche: drones, satellites, robots, UAVs" },
      ] },
    ],
  },
];

facciate.legenda = "English · sensing technologies, automotive industry";
module.exports = facciate;
