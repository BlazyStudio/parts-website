// [page address, name, group, picture, description, what to send us]
const make = (group, picture, send, list) =>
  list.map(([slug, name, about]) => [slug, name, group, picture, about, send]);

const size = "Number or sizes, brand and quantity.";
const bolt = "Size, length, grade or material, and quantity.";
const pipe = "Diameter, pressure rating and total length.";
const seal = "Inner size, outer size, width and quantity.";
const part = "Model or part number, sizes, quantity and a photo if possible.";

export const items = [
  ...make("Bearings", "bearing", size, [
    ["deep-groove-ball-bearings", "Deep groove ball bearings", "A common bearing for motors, pumps and fans."],
    ["taper-roller-bearings", "Taper roller bearings", "Takes side loads and loads along the shaft."],
    ["spherical-roller-bearings", "Spherical roller bearings", "For heavy loads and slight shaft misalignment."],
    ["needle-roller-bearings", "Needle roller bearings", "Thin rollers for places with little space."],
    ["pillow-block-bearings", "Pillow blocks", "A bearing in a housing that bolts to a frame."],
    ["linear-bearings", "Linear bearings", "Guide smooth straight-line movement on a shaft."],
  ]),
  ...make("Linear motion", "", part, [
    ["linear-guideways", "Linear guideways", "Rails and blocks for accurate straight movement."],
    ["linear-shafts", "Linear shafts", "Ground shafts that linear bearings slide on."],
    ["ball-screws", "Ball screws and support units", "Turn rotation into accurate straight movement."],
    ["rack-and-pinion", "Rack and pinion", "A gear and toothed bar for straight movement."],
  ]),
  ...make("Power transmission", "", part, [
    ["chains", "Chains", "Carry drive between sprockets."],
    ["couplings", "Couplings", "Join two shafts so one drives the other."],
    ["planetary-gearboxes", "Planetary gearbox reducers", "Compact gearboxes that lower speed and raise torque."],
    ["precision-locknuts", "Precision locknuts", "Hold bearings firmly in place on a shaft."],
  ]),
  ...make("Maintenance", "", part, [
    ["bearing-maintenance-products", "Bearing maintenance products", "Tools and supplies for fitting and caring for bearings."],
    ["grease", "Grease", "Lubricant for bearings and moving parts."],
  ]),
  ...make("Fasteners", "fasteners", bolt, [
    ["hex-bolts", "Hex bolts", "Six-sided head bolts for general assembly."],
    ["nuts", "Nuts", "Used with bolts and studs to hold parts together."],
    ["washers", "Washers", "Spread the load or help stop loosening."],
    ["socket-head-screws", "Socket head screws", "Tightened with an Allen key."],
  ]),
  ...make("Pipes", "pipes", pipe, [
    ["upvc-pipes", "UPVC pipes", "Rigid pipes commonly used for cold water."],
    ["cpvc-pipes", "CPVC pipes", "Pipes suited to hot and cold water."],
    ["hdpe-pipes", "HDPE pipes", "Tough, flexible pipes often used for water lines."],
  ]),
  ...make("Oil Seals", "oil-seals", seal, [
    ["single-lip-oil-seals", "Single lip oil seals", "One sealing lip to hold oil inside."],
    ["double-lip-oil-seals", "Double lip oil seals", "An extra lip to help keep dust out."],
  ]),
];
