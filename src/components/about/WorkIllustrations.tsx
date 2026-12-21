function Booking() {
  return (
    <>
      <g transform="rotate(-6 80 41)">
        <path
          d="M36 15H94a5 5 0 0 0 10 0h20a7 7 0 0 1 7 7v37a7 7 0 0 1-7 7h-20a5 5 0 0 0-10 0H36a7 7 0 0 1-7-7V22a7 7 0 0 1 7-7Z"
          fill="#343434" stroke="#bcbcbc"
        />
        <path d="M99 25v31" stroke="#949494" strokeDasharray="2 4" />
        <path d="M108 28v25m8-25v25m6-25v25" stroke="#ddd" strokeWidth="2.5" strokeLinecap="butt" />
        <path d="M112 28v25m7-25v25" stroke="#aaa" strokeWidth="1" strokeLinecap="butt" />
        <path d="M41 46q4-5 10-8m27-1 9 4" stroke="#aaa" strokeDasharray="2 4" />
        <circle cx="41" cy="46" r="2.5" fill="#343434" stroke="white" />
        <circle cx="87" cy="41" r="2.5" fill="white" />
        <path d="M51 30h3l5 4h4l-6-11h4l10 11h5q7 2 0 4h-5L61 49h-4l6-11h-4l-5 4h-3l3-6Z" fill="white" />
        <path d="M40 56h15m6 0h6" stroke="#949494" strokeWidth="2.5" />
      </g>
      <path d="M72 46l5 25 6-7 7 11 5-3-7-11 9-2Z" fill="white" stroke="#1b1b1b" strokeWidth="2.5" />
    </>
  );
}

function Frontend() {
  return (
    <>
      <rect x="29" y="11" width="102" height="62" rx="8" fill="#262626" stroke="#aaa" />
      <path d="M30 26v-7q0-7 7-7h86q7 0 7 7v7Z" fill="#414141" />
      <circle cx="39" cy="19" r="2" fill="white" />
      <circle cx="46" cy="19" r="2" fill="#aaa" />
      <circle cx="53" cy="19" r="2" fill="#777" />
      <path d="M110 19h10" stroke="#aaa" />
      <g strokeWidth="3">
        <path d="M39 35h10m1 14h6m-6 7h14m-25 7h7" stroke="#ddd" />
        <path d="M55 35h14m-24 7h8m8 7h16m-7 7h6m-24 7h7" stroke="#777" />
        <path d="M59 42h11" stroke="#aaa" />
      </g>
      <path d="M94 42l-8 7 8 7m18-14 8 7-8 7m-6-18-6 22" stroke="white" strokeWidth="3" />
    </>
  );
}

function Email() {
  return (
    <>
      <path d="M36 33 76 9q4-2.4 8 0l40 24v32q0 8-8 8H44q-8 0-8-8Z" fill="#343434" stroke="#aaa" />
      <rect x="50" y="13" width="60" height="50" rx="5" fill="#262626" stroke="#ddd" />
      <circle cx="80" cy="31" r="11" fill="white" />
      <path d="m75 31 3.5 3.5L85 27" stroke="#262626" strokeWidth="2.7" />
      <path d="M67 46h26" stroke="#949494" strokeWidth="2.5" />
      <path d="M36 33l44 27 44-27v32q0 8-8 8H44q-8 0-8-8Z" fill="#4f4f4f" stroke="#bcbcbc" />
      <path d="M39 71 75 51q5-3 10 0l36 20q-2 2-5 2H44q-3 0-5-2Z" fill="#343434" stroke="#bcbcbc" />
      <path d="m33 15 7 7m-12 2 7 3m92-12-7 7m12 2-7 3" stroke="#aaa" strokeWidth="2" />
    </>
  );
}

export function WorkIllustration({ step }: { step: "booking" | "frontend" | "email" }) {
  return (
    <svg
      aria-hidden="true" focusable="false" viewBox="0 0 160 84" width="100%" height="100%"
      fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
    >
      {step === "booking" ? <Booking /> : step === "frontend" ? <Frontend /> : <Email />}
    </svg>
  );
}
