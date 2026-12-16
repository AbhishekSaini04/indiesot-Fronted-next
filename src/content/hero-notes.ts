/**
 * The "before" for each project in the hero carousel: what that work looked like on
 * paper. Shown on the register page beside the phone, and changes with each slide.
 * Each note has a title and six lines so the page keeps the same height.
 * `~~text~~` is drawn struck through.
 */
export interface RegisterNote {
  readonly title: string;
  readonly lines: readonly (readonly [left: string, right?: string])[];
}

export const heroNotes: Readonly<Record<string, RegisterNote>> = {
  dairy360: {
    title: 'दूध हिसाब · 12/11',
    lines: [
      ['Sharma ji (subah)', '32.5 L'],
      ['FAT 4.2 SNF 8.5', 'rate ??'],
      ['Verma ji', '18 L'],
      ['~~Payment diya~~', '?'],
      ['Chokar 2 bori', 'udhaar'],
      ['Total dobara jodo!!'],
    ],
  },
  split360: {
    title: 'Goa trip · hisaab',
    lines: [
      ['Cab — Aman', '₹1,800'],
      ['Dinner · 5 log', '360 each?'],
      ['~~Rohan ne diya~~', 'yaad nahi'],
      ['Hotel advance', 'pool me kitna?'],
      ['UPI screenshot', 'WhatsApp pe kho gaya'],
      ['Total kaun bhejega!!'],
    ],
  },
  gsm360: {
    title: 'Repair register',
    lines: [
      ['Redmi screen — Rohit', '₹1,200 baaki'],
      ['Vivo battery', 'kal tak'],
      ['IMEI likhna bhool gaye', '!!'],
      ['~~Oppo ready~~', 'part nahi aaya'],
      ['Charger stock', '~~23~~ 19'],
      ['Customer ka number?'],
    ],
  },
  print360: {
    title: 'Bill book · 12/11',
    lines: [
      ['Bill #2041 — Gupta store', '₹1,240'],
      ['Bill #2042', 'haath se'],
      ['~~Printer nahi chala~~'],
      ['QR wala bill kaise?'],
      ['Duplicate copy', 'kho gayi!!'],
      ['Aaj ka total', '??'],
    ],
  },
  'rhythm-dcrust': {
    title: "Rhythm '26 entries",
    lines: [
      ['Solo dance', '42 naam'],
      ['Band', '8 teams (?)'],
      ['~~Room 104~~ Main stage'],
      ['Registration list', '3 copies'],
      ['Schedule badla', 'sabko batao!!'],
      ['Result kab?'],
    ],
  },
  'rhythm-25': {
    title: "Rhythm '25 · 15 Nov",
    lines: [
      ['Sponsors', '6 confirm'],
      ['Gallery photos', 'pendrive me'],
      ['Registration', 'form + register'],
      ['Map print karo', 'gate pe'],
      ['~~Countdown banner~~'],
      ['Event list', 'final??'],
    ],
  },
  'technova-26': {
    title: "Technova '26",
    lines: [
      ['Hackathon', '64 teams'],
      ['Contest submissions', 'email pe'],
      ['~~Lab 3~~ Lab 5'],
      ['Login IDs', 'Excel me'],
      ['Registration band', 'kab?'],
      ['Result kaise bhejein??'],
    ],
  },
  paradocent: {
    title: 'Counselling leads',
    lines: [
      ['Riya — B.Tech', 'call back'],
      ['Aman — MBA', 'no reply'],
      ['~~Rahul~~', 'duplicate'],
      ['Leads', 'WhatsApp + diary'],
      ['University list', 'update karo'],
      ['Follow up kal!!'],
    ],
  },
  'college-paao': {
    title: 'College list',
    lines: [
      ['Rank 12,400', 'kaun sa college?'],
      ['NIT ~~IIIT~~', '?'],
      ['Cut-off 2025', 'dhundo'],
      ['Counselling dates', 'miss na ho!!'],
      ['Fees', 'kitni??'],
      ['Hostel?'],
    ],
  },
};
