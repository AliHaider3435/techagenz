function SoftwareStudioVisual() {
  return (
    <svg
      className="software-studio-visual h-auto w-full"
      viewBox="0 0 640 440"
      role="img"
      aria-label="Illustration of source code beside a finished software interface"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="studio-window-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#15171b" floodOpacity=".14" />
        </filter>
      </defs>

      <path d="M289 359h62l13 51h-88z" fill="#242830" />
      <rect x="223" y="406" width="194" height="9" rx="4.5" fill="#353941" />

      <g filter="url(#studio-window-shadow)">
        <rect x="32" y="28" width="576" height="334" rx="18" fill="#171a1f" />
        <path d="M50 28h540a18 18 0 0 1 18 18v27H32V46a18 18 0 0 1 18-18z" fill="#22262d" />
        <path d="M32 73h576" stroke="#343942" />
        <rect x="49" y="43" width="17" height="17" rx="4" fill="#4338ca" />
        <path d="M54 55v-7l3.5 3.5L61 48v7" fill="none" stroke="#f8f8ff" strokeWidth="1.5" />
        <path d="M82 46h72m-72 7h47" stroke="#858b96" strokeLinecap="round" strokeWidth="3" />

        <rect x="32" y="74" width="60" height="288" fill="#20242a" />
        <path
          d="M48 98h27m-27 21h19m-19 21h31m-31 21h21m-21 21h29m-29 21h18m-18 21h27"
          stroke="#626974"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <path
          d="M48 258h11m-11 21h26m-26 21h18"
          stroke="#8882e8"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <path d="M92 74v288" stroke="#343942" />

        <path
          d="M116 101h42m11 0h66m-119 23h21m10 0h91m-122 23h58m10 0h42m-110 23h30m10 0h75m-115 23h51m10 0h44m-105 23h26m10 0h72m-108 23h47m10 0h63m-120 23h32m10 0h83m-125 23h53m10 0h50m-113 23h24m10 0h83"
          stroke="#737b87"
          strokeLinecap="round"
          strokeWidth="4"
        />
        <path
          d="M116 101h22m-9 46h29m-17 46h31m-38 46h19m-22 46h27"
          stroke="#a69cff"
          strokeLinecap="round"
          strokeWidth="4"
        />
        <path
          d="M174 101h28m-11 23h31m-42 46h37m-13 46h23m-17 46h31m-35 46h19"
          stroke="#83cdbb"
          strokeLinecap="round"
          strokeWidth="4"
        />

        <path
          className="studio-connector"
          d="M296 243c34 0 27-66 63-66"
          fill="none"
          pathLength="1"
          stroke="#8178e7"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <circle cx="296" cy="243" r="4" fill="#8178e7" />

        <g filter="url(#studio-window-shadow)">
          <rect x="347" y="159" width="244" height="214" rx="12" fill="#fcfcfd" />
          <path d="M359 159h220a12 12 0 0 1 12 12v23H347v-23a12 12 0 0 1 12-12z" fill="#f1f2f5" />
          <path d="M347 194h244" stroke="#e1e3e8" />
          <rect x="363" y="171" width="19" height="10" rx="3" fill="#d2d5dc" />
          <path d="M397 176h67m-67 7h42" stroke="#a7acb6" strokeLinecap="round" strokeWidth="2.5" />
          <rect x="550" y="169" width="26" height="14" rx="4" fill="#4338ca" />

          <rect x="363" y="209" width="47" height="148" rx="5" fill="#f1f2f5" />
          <path
            d="M372 223h27m-27 13h20m-20 13h25m-25 13h18m-18 13h24m-24 13h19m-19 13h23m-23 13h17"
            stroke="#c5c8d0"
            strokeLinecap="round"
            strokeWidth="3"
          />

          <path d="M424 213h93m-93 10h59" stroke="#545a65" strokeLinecap="round" strokeWidth="4" />
          <rect x="546" y="210" width="29" height="15" rx="4" fill="#e8e7f8" />
          <rect x="553" y="216" width="15" height="3" rx="1.5" fill="#6259cf" />
          <path d="M424 241h151" stroke="#e3e5e9" />
          <rect x="424" y="254" width="151" height="27" rx="4" fill="#f5f5f7" />
          <rect x="432" y="263" width="57" height="4" rx="2" fill="#858b96" />
          <rect x="530" y="260" width="36" height="11" rx="3" fill="#e8e7f8" />
          <rect x="424" y="286" width="151" height="27" rx="4" fill="#fcfcfd" />
          <rect x="432" y="297" width="75" height="4" rx="2" fill="#a2a7b0" />
          <rect x="530" y="294" width="36" height="11" rx="3" fill="#eef0f3" />
          <rect x="424" y="318" width="151" height="27" rx="4" fill="#fcfcfd" />
          <rect x="432" y="329" width="63" height="4" rx="2" fill="#a2a7b0" />
          <rect x="530" y="326" width="36" height="11" rx="3" fill="#eef0f3" />
        </g>
      </g>
    </svg>
  );
}

export default SoftwareStudioVisual;
