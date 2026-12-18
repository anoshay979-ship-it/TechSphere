import React from 'react';

export type DiagramId =
  | 'ergonomic-stand-geometry'
  | 'bed-stand-airflow'
  | 'usbc-hub-vs-dock'
  | 'student-carry-kit'
  | 'wireless-mouse-rf-vs-ble'
  | 'usbc-port-pd-matrix'
  | 'desk-ergonomic-zones'
  | 'earbuds-anc-acoustics';

interface ArticleDiagramProps {
  id: DiagramId;
  variant?: 'hero' | 'inline';
  caption?: string;
}

export const ArticleDiagram: React.FC<ArticleDiagramProps> = ({
  id,
  variant = 'inline',
  caption,
}) => {
  const renderSvg = () => {
    switch (id) {
      case 'ergonomic-stand-geometry':
        return (
          <svg
            viewBox="0 0 800 420"
            className="w-full h-auto"
            role="img"
            aria-label="Ergonomic laptop stand viewing angle and keyboard separation geometry diagram"
          >
            <rect width="800" height="420" fill="#0B1220" rx="12" />
            <g stroke="#1E293B" strokeWidth="1">
              <line x1="60" y1="340" x2="740" y2="340" stroke="#475569" strokeWidth="2" />
              <line x1="180" y1="130" x2="540" y2="130" strokeDasharray="6 6" stroke="#22D3EE" />
              <line x1="180" y1="130" x2="520" y2="185" stroke="#2563EB" strokeWidth="2" />
            </g>
            {/* Eye level marker */}
            <circle cx="165" cy="130" r="14" fill="none" stroke="#22D3EE" strokeWidth="2" />
            <circle cx="165" cy="130" r="4" fill="#22D3EE" />
            <text x="80" y="102" fill="#E2E8F0" fontSize="14" fontWeight="600">
              Seated Eye Line
            </text>
            <text x="245" y="172" fill="#22D3EE" fontSize="13" fontWeight="500">
              10°–20° Comfortable Gaze
            </text>
            {/* Stand + Laptop */}
            <path d="M460 340 L520 230 L595 230 L565 340 Z" fill="#1E293B" stroke="#64748B" strokeWidth="2" />
            <line x1="505" y1="226" x2="625" y2="210" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
            <line x1="590" y1="214" x2="618" y2="112" stroke="#E2E8F0" strokeWidth="7" strokeLinecap="round" />
            {/* Dimension arrow */}
            <line x1="655" y1="226" x2="655" y2="338" stroke="#2563EB" strokeWidth="2" />
            <text x="668" y="286" fill="#93C5FD" fontSize="13" fontWeight="600">
              15–22 cm Lift
            </text>
            {/* External keyboard & mouse */}
            <rect x="270" y="324" width="135" height="14" rx="4" fill="#334155" stroke="#64748B" />
            <rect x="422" y="326" width="32" height="12" rx="6" fill="#334155" stroke="#64748B" />
            <text x="270" y="372" fill="#CBD5E1" fontSize="13">
              External Keyboard &amp; Mouse (90° Elbow Posture)
            </text>
          </svg>
        );

      case 'bed-stand-airflow':
        return (
          <svg
            viewBox="0 0 800 400"
            className="w-full h-auto"
            role="img"
            aria-label="Thermal clearance and sled-leg load distribution of a laptop bed stand over soft bedding"
          >
            <rect width="800" height="400" fill="#0B1220" rx="12" />
            {/* Soft bedding profile */}
            <path
              d="M70 315 Q220 295 400 310 Q580 325 730 308 L730 350 L70 350 Z"
              fill="#1E293B"
              stroke="#475569"
              strokeWidth="1.5"
            />
            <text x="90" y="336" fill="#94A3B8" fontSize="13">
              Soft Mattress / Duvet Surface (Compresses under point feet)
            </text>
            {/* Sled Legs */}
            <path d="M210 305 L245 205 L555 205 L590 305" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinejoin="round" />
            <line x1="185" y1="305" x2="255" y2="305" stroke="#22D3EE" strokeWidth="5" strokeLinecap="round" />
            <line x1="545" y1="305" x2="615" y2="305" stroke="#22D3EE" strokeWidth="5" strokeLinecap="round" />
            {/* Solid Tray */}
            <rect x="200" y="192" width="400" height="14" rx="4" fill="#334155" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Laptop on tray */}
            <rect x="265" y="176" width="180" height="12" rx="3" fill="#E2E8F0" />
            <line x1="440" y1="178" x2="462" y2="95" stroke="#E2E8F0" strokeWidth="6" strokeLinecap="round" />
            {/* Airflow arrows */}
            <path d="M355 255 L355 215" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 4" />
            <text x="275" y="275" fill="#93C5FD" fontSize="13" fontWeight="600">
              Unobstructed Intake Air Gap
            </text>
            <text x="485" y="155" fill="#CBD5E1" fontSize="13">
              Side Mouse Clearance
            </text>
            <text x="150" y="80" fill="#F8FAFC" fontSize="15" fontWeight="600">
              Wide Sled Runners Distribute Load Without Tipping
            </text>
          </svg>
        );

      case 'usbc-hub-vs-dock':
        return (
          <svg
            viewBox="0 0 800 420"
            className="w-full h-auto"
            role="img"
            aria-label="Comparison schematic of a bus-powered USB-C hub versus an AC-powered desktop docking station"
          >
            <rect width="800" height="420" fill="#0B1220" rx="12" />
            <line x1="400" y1="36" x2="400" y2="384" stroke="#1E293B" strokeWidth="2" strokeDasharray="6 6" />
            {/* Left Side: Hub */}
            <text x="56" y="64" fill="#F8FAFC" fontSize="17" fontWeight="700">
              Portable USB-C Hub
            </text>
            <text x="56" y="86" fill="#94A3B8" fontSize="13">
              Bus-Powered · 5–10 Gbps Shared Pipe
            </text>
            <rect x="56" y="120" width="120" height="58" rx="8" fill="#1E293B" stroke="#475569" />
            <text x="82" y="154" fill="#E2E8F0" fontSize="13" fontWeight="600">
              Laptop Port
            </text>
            <line x1="176" y1="149" x2="224" y2="149" stroke="#22D3EE" strokeWidth="3" />
            <rect x="224" y="114" width="130" height="72" rx="8" fill="#2563EB" fillOpacity="0.2" stroke="#2563EB" strokeWidth="2" />
            <text x="246" y="146" fill="#F8FAFC" fontSize="13" fontWeight="600">
              USB-C Hub
            </text>
            <text x="242" y="166" fill="#93C5FD" fontSize="11">
              -10 to -15W Overhead
            </text>
            <rect x="56" y="230" width="298" height="122" rx="8" fill="#111827" stroke="#334155" />
            <text x="76" y="260" fill="#CBD5E1" fontSize="13">
              • 1x 4K HDMI (30Hz or 60Hz)
            </text>
            <text x="76" y="288" fill="#CBD5E1" fontSize="13">
              • 2x USB-A Data + SD Card Reader
            </text>
            <text x="76" y="316" fill="#CBD5E1" fontSize="13">
              • Optional Charger Pass-Through
            </text>

            {/* Right Side: Dock */}
            <text x="444" y="64" fill="#F8FAFC" fontSize="17" fontWeight="700">
              Desktop Docking Station
            </text>
            <text x="444" y="86" fill="#22D3EE" fontSize="13">
              Self-Powered AC · Up to 40 Gbps TB4 / USB4
            </text>
            <rect x="444" y="120" width="120" height="58" rx="8" fill="#1E293B" stroke="#475569" />
            <text x="470" y="154" fill="#E2E8F0" fontSize="13" fontWeight="600">
              Laptop Port
            </text>
            <line x1="564" y1="149" x2="612" y2="149" stroke="#22D3EE" strokeWidth="3" />
            <rect x="612" y="114" width="136" height="72" rx="8" fill="#22D3EE" fillOpacity="0.15" stroke="#22D3EE" strokeWidth="2" />
            <text x="628" y="146" fill="#F8FAFC" fontSize="13" fontWeight="600">
              Desktop Dock
            </text>
            <text x="630" y="166" fill="#22D3EE" fontSize="11">
              85W–100W Host PD
            </text>
            <rect x="444" y="230" width="304" height="122" rx="8" fill="#111827" stroke="#334155" />
            <text x="464" y="260" fill="#CBD5E1" fontSize="13">
              • Dual 4K @ 60Hz Monitors (Dedicated Lanes)
            </text>
            <text x="464" y="288" fill="#CBD5E1" fontSize="13">
              • 2.5Gb Ethernet + NVMe Storage Speeds
            </text>
            <text x="464" y="316" fill="#CBD5E1" fontSize="13">
              • Dedicated 120W–240W External AC Brick
            </text>
          </svg>
        );

      case 'student-carry-kit':
        return (
          <svg
            viewBox="0 0 800 500"
            className="w-full h-auto"
            role="img"
            aria-label="Modular campus carry kit diagram showing laptop sleeve, 65W GaN charger, USB-C hub, wireless mouse, earbuds, and folding stand"
          >
            <rect width="800" height="500" fill="#0B1220" rx="12" />
            <text x="48" y="54" fill="#F8FAFC" fontSize="20" fontWeight="700">
              Essential Student Laptop Kit Architecture
            </text>
            <text x="48" y="78" fill="#94A3B8" fontSize="13">
              Six core travel accessories balanced for backpack weight, outlet sharing, and ergonomics
            </text>
            {/* Grid of 6 equipment cards */}
            {[
              { x: 48, y: 112, title: '01. Padded Sleeve', spec: 'Corner bumpers · Fleece lining', tag: 'Impact Shield' },
              { x: 292, y: 112, title: '02. 65W GaN Charger', spec: 'Dual USB-C PD · Foldable prongs', tag: '1-Outlet Power' },
              { x: 536, y: 112, title: '03. 5-in-1 USB-C Hub', spec: 'HDMI + 2x USB-A + PD Input', tag: 'Projector Ready' },
              { x: 48, y: 292, title: '04. Folding Stand', spec: 'Sub-250g aluminum scissor frame', tag: 'Neck Relief' },
              { x: 292, y: 292, title: '05. Quiet BLE Mouse', spec: 'Dampened switches · No dongle', tag: 'Library Friendly' },
              { x: 536, y: 292, title: '06. Sealed Earbuds', spec: 'Passive tip isolation + USB-C SSD', tag: 'Focus & Backup' },
            ].map((item) => (
              <g key={item.title}>
                <rect
                  x={item.x}
                  y={item.y}
                  width="216"
                  height="152"
                  rx="10"
                  fill="#111C33"
                  stroke="#2563EB"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <text x={item.x + 18} y={item.y + 34} fill="#22D3EE" fontSize="11" fontWeight="600">
                  {item.tag}
                </text>
                <text x={item.x + 18} y={item.y + 68} fill="#F8FAFC" fontSize="16" fontWeight="700">
                  {item.title}
                </text>
                <text x={item.x + 18} y={item.y + 98} fill="#CBD5E1" fontSize="12">
                  {item.spec}
                </text>
                <line
                  x1={item.x + 18}
                  y1={item.y + 124}
                  x2={item.x + 198}
                  y2={item.y + 124}
                  stroke="#1E293B"
                  strokeWidth="2"
                />
              </g>
            ))}
          </svg>
        );

      case 'wireless-mouse-rf-vs-ble':
        return (
          <svg
            viewBox="0 0 800 380"
            className="w-full h-auto"
            role="img"
            aria-label="Wireless mouse protocol comparison between 2.4GHz RF USB receiver and Bluetooth Low Energy"
          >
            <rect width="800" height="380" fill="#0B1220" rx="12" />
            <text x="48" y="50" fill="#F8FAFC" fontSize="18" fontWeight="700">
              2.4 GHz Signal Paths: Proprietary USB Dongle vs Bluetooth LE
            </text>
            {/* Row 1 */}
            <rect x="48" y="88" width="704" height="114" rx="10" fill="#111C33" stroke="#334155" />
            <text x="72" y="120" fill="#22D3EE" fontSize="14" fontWeight="700">
              2.4 GHz Proprietary RF Receiver
            </text>
            <text x="72" y="146" fill="#CBD5E1" fontSize="13">
              Mouse Sensor → Custom RF Packets → USB Nano Dongle → USB HID (125–1000+ Hz Polling)
            </text>
            <text x="72" y="174" fill="#94A3B8" fontSize="12">
              Instant pre-boot BIOS support · Consumes 1 USB port · Lowest click latency
            </text>
            {/* Row 2 */}
            <rect x="48" y="224" width="704" height="114" rx="10" fill="#111C33" stroke="#2563EB" strokeOpacity="0.6" />
            <text x="72" y="256" fill="#93C5FD" fontSize="14" fontWeight="700">
              Bluetooth Low Energy (BLE)
            </text>
            <text x="72" y="282" fill="#CBD5E1" fontSize="13">
              Mouse Sensor → Standard BLE GATT Profile → Internal Laptop Radio → OS Driver (90–133 Hz)
            </text>
            <text x="72" y="310" fill="#94A3B8" fontSize="12">
              Zero USB ports occupied · Multi-host pairing button · Ideal for travel &amp; tablets
            </text>
          </svg>
        );

      case 'usbc-port-pd-matrix':
        return (
          <svg
            viewBox="0 0 800 500"
            className="w-full h-auto"
            role="img"
            aria-label="USB-C hub Power Delivery pass-through wattage budget and DisplayPort Alt Mode lane allocation diagram"
          >
            <rect width="800" height="500" fill="#0B1220" rx="12" />
            <text x="48" y="54" fill="#F8FAFC" fontSize="20" fontWeight="700">
              USB-C Hub Power &amp; Video Allocation Blueprint
            </text>
            <text x="48" y="78" fill="#94A3B8" fontSize="13">
              Understanding why a 100W charger delivers ~85W to your laptop and why HDMI needs DP Alt Mode
            </text>
            {/* Charger */}
            <rect x="48" y="135" width="170" height="110" rx="10" fill="#111C33" stroke="#475569" />
            <text x="72" y="176" fill="#F8FAFC" fontSize="16" fontWeight="700">
              100W Wall Charger
            </text>
            <text x="72" y="204" fill="#94A3B8" fontSize="12">
              USB-C PD 3.0 Input
            </text>
            <line x1="218" y1="190" x2="290" y2="190" stroke="#22D3EE" strokeWidth="3" />
            {/* Hub */}
            <rect x="290" y="115" width="220" height="150" rx="10" fill="#1E293B" stroke="#2563EB" strokeWidth="2" />
            <text x="322" y="154" fill="#F8FAFC" fontSize="17" fontWeight="700">
              USB-C Hub Controller
            </text>
            <text x="322" y="182" fill="#22D3EE" fontSize="13" fontWeight="600">
              Reserves 12W–15W
            </text>
            <text x="322" y="204" fill="#CBD5E1" fontSize="12">
              Drives HDMI bridge + USB-A ports
            </text>
            <text x="322" y="232" fill="#93C5FD" fontSize="12">
              Routes DP 1.4 Alt Mode Lanes
            </text>
            <line x1="510" y1="190" x2="582" y2="190" stroke="#16A34A" strokeWidth="3" />
            {/* Laptop */}
            <rect x="582" y="135" width="170" height="110" rx="10" fill="#111C33" stroke="#16A34A" />
            <text x="606" y="176" fill="#F8FAFC" fontSize="16" fontWeight="700">
              Host Laptop (~85W)
            </text>
            <text x="606" y="204" fill="#86EFAC" fontSize="12">
              Requires DP Alt Mode Port
            </text>
            {/* Bottom Legend Bars */}
            <rect x="48" y="315" width="704" height="130" rx="10" fill="#111C33" stroke="#334155" />
            <text x="72" y="350" fill="#F8FAFC" fontSize="14" fontWeight="700">
              Port Icon Verification Checklist
            </text>
            <text x="72" y="380" fill="#CBD5E1" fontSize="13">
              • Lightning Bolt Icon = Thunderbolt 3/4 (40 Gbps + Dual 4K Capable)
            </text>
            <text x="72" y="406" fill="#CBD5E1" fontSize="13">
              • &quot;D&quot; DisplayPort Symbol = Native USB-C Video Output (Check for 4K @ 60Hz support)
            </text>
            <text x="72" y="432" fill="#CBD5E1" fontSize="13">
              • Plain USB Trident Only = Data Transfer Only (External HDMI hub will show blank screen)
            </text>
          </svg>
        );

      case 'desk-ergonomic-zones':
        return (
          <svg
            viewBox="0 0 800 500"
            className="w-full h-auto"
            role="img"
            aria-label="Top-down architectural diagram of a three-zone clean laptop desk setup"
          >
            <rect width="800" height="500" fill="#0B1220" rx="12" />
            <text x="48" y="52" fill="#F8FAFC" fontSize="20" fontWeight="700">
              Three-Zone Laptop Desk Layout Blueprint
            </text>
            <text x="48" y="76" fill="#94A3B8" fontSize="13">
              Separating input reach from display elevation and under-desk power routing
            </text>
            {/* Desk Outline */}
            <rect x="64" y="106" width="672" height="330" rx="12" fill="#111C33" stroke="#475569" strokeWidth="2" />
            {/* Rear Cable Zone */}
            <rect x="84" y="120" width="632" height="44" rx="6" fill="#1E293B" stroke="#334155" strokeDasharray="5 5" />
            <text x="104" y="147" fill="#22D3EE" fontSize="13" fontWeight="600">
              Zone 3: Rear Power &amp; Under-Desk Cable Tray (Dock + Surge Strip Hidden Below)
            </text>
            {/* Zone 2 Visual */}
            <rect x="240" y="180" width="320" height="104" rx="8" fill="#1E293B" stroke="#2563EB" strokeWidth="1.5" />
            <text x="296" y="226" fill="#F8FAFC" fontSize="15" fontWeight="700">
              Zone 2: Elevated Laptop Stand
            </text>
            <text x="304" y="250" fill="#93C5FD" fontSize="12">
              50–70 cm Viewing Distance + Light Bar
            </text>
            {/* Qi2 Phone Stand */}
            <rect x="590" y="188" width="116" height="90" rx="8" fill="#1E293B" stroke="#64748B" />
            <text x="610" y="228" fill="#E2E8F0" fontSize="13" fontWeight="600">
              Qi2 Phone
            </text>
            <text x="620" y="248" fill="#94A3B8" fontSize="12">
              Stand
            </text>
            {/* Zone 1 Input */}
            <rect x="160" y="306" width="480" height="108" rx="8" fill="#0F172A" stroke="#64748B" />
            <rect x="200" y="324" width="250" height="70" rx="6" fill="#1E293B" stroke="#94A3B8" />
            <text x="256" y="364" fill="#F8FAFC" fontSize="13" fontWeight="600">
              75% Wireless Keyboard
            </text>
            <rect x="476" y="328" width="66" height="62" rx="14" fill="#1E293B" stroke="#94A3B8" />
            <text x="488" y="364" fill="#F8FAFC" fontSize="12" fontWeight="600">
              Mouse
            </text>
            <text x="172" y="426" fill="#CBD5E1" fontSize="12">
              Zone 1: Primary Close-Reach Felt Desk Mat (30–40 cm from front edge)
            </text>
          </svg>
        );

      case 'earbuds-anc-acoustics':
        return (
          <svg
            viewBox="0 0 800 380"
            className="w-full h-auto"
            role="img"
            aria-label="Acoustic architecture of hybrid active noise cancellation with feedforward and feedback microphones"
          >
            <rect width="800" height="380" fill="#0B1220" rx="12" />
            <text x="48" y="50" fill="#F8FAFC" fontSize="18" fontWeight="700">
              Hybrid Active Noise Cancellation &amp; Ear-Tip Seal Architecture
            </text>
            {/* Outer noise wave */}
            <path d="M70 190 Q110 130 150 190 T230 190" fill="none" stroke="#94A3B8" strokeWidth="3" />
            <text x="68" y="246" fill="#CBD5E1" fontSize="13">
              Ambient Low-Freq Noise
            </text>
            {/* Earbud housing */}
            <rect x="275" y="110" width="230" height="160" rx="24" fill="#1E293B" stroke="#2563EB" strokeWidth="2" />
            <text x="320" y="146" fill="#22D3EE" fontSize="13" fontWeight="600">
              Feedforward Mic (Outer)
            </text>
            <text x="320" y="194" fill="#F8FAFC" fontSize="15" fontWeight="700">
              DSP Phase Inverter
            </text>
            <text x="320" y="240" fill="#93C5FD" fontSize="13" fontWeight="600">
              Feedback Mic (Inner)
            </text>
            {/* Ear tip seal */}
            <path d="M505 148 L565 130 L565 250 L505 232 Z" fill="#334155" stroke="#22D3EE" strokeWidth="2" />
            <text x="588" y="176" fill="#F8FAFC" fontSize="14" fontWeight="700">
              Silicone / Foam Seal
            </text>
            <text x="588" y="202" fill="#CBD5E1" fontSize="12">
              Blocks high-frequency speech
            </text>
            <text x="588" y="222" fill="#CBD5E1" fontSize="12">
              &amp; preserves sub-bass seal
            </text>
          </svg>
        );
    }
  };

  return (
    <figure className={variant === 'hero' ? 'w-full' : 'my-8'}>
      <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0B1220]">
        {renderSvg()}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#64748B] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
