import type { ReactNode } from "react";
import { bileneGuidePath, type BileneGuideSlug } from "@/lib/bilene-guides";

type GuideSection = { id: string; title: string; body: ReactNode };

const sources = {
  bma: "https://www.bma.gov.za/travel-advisory/",
  immigration: "https://evisa.gov.mz/",
  insurance: "https://www.sorca.co.mz/",
  vehicle: "https://aa.co.za/preparing-for-the-holiday-cross-border-carnet-de-passage-2/",
  tolls: "https://tracn4.co.za/toll-plazas-toll-fees/",
  roadUpdates: "https://tracn4.co.za/",
  driving: "https://www.smbc.co.za/directions",
  mbombelaEstimate: "https://www.rome2rio.com/s/Mbombela/San-Martinho-Beach-Club-Vila-Praia-Do-Bilene",
  kosi: "https://parquemaputo.gov.mz/en/explore/how-to-get-there/",
  safety: "https://www.gov.uk/foreign-travel-advice/mozambique/safety-and-security",
  fuel: "https://www.dmpr.gov.za/Branches/Petroleum-Resources/Fuel-Prices",
  market: "https://www.ossanzaialodge.co.mz/attractions-things-to-do-in-bilene/",
  activities: "https://www.ossanzaialodge.co.mz/activities/",
  nhabanga: "https://www.just-in-time.co.za/about-3",
  rooms: "https://nhabangaparadise.net/accommodation/",
  coupleRoom: "https://office.safarinow.com/go/joaos-place-bilene-self-catering/",
  currency: "https://www.bancomoc.mz/media/xg4hscdt/taxas-de-c%C3%A2mbio-de-refer%C3%AAncia-do-mercado-cambial-do-dia-29122026.pdf",
  sim: "https://www.vm.co.mz/artigo/registo-de-cartoes-sim",
  plugs: "https://ggim.un.org/meetings/2025/Maputo/documents/Logistical_and_Information_Note_Maputo_MOZ.pdf",
};

function GuideLink({ slug, children }: { slug: BileneGuideSlug; children: ReactNode }) {
  return <a href={bileneGuidePath(slug)}>{children}</a>;
}

function Place({ query, children }: { query: string; children: ReactNode }) {
  const params = new URLSearchParams({ api: "1", query });
  return <a href={`https://www.google.com/maps/search/?${params}`}>{children}</a>;
}

function RoadMap({ origin, stops, children }: { origin: string; stops: string[]; children: ReactNode }) {
  const params = new URLSearchParams({
    api: "1",
    origin,
    destination: "Praia do Bilene, Mozambique",
    travelmode: "driving",
    waypoints: stops.join("|"),
  });
  return <a href={`https://www.google.com/maps/dir/?${params}`}>{children}</a>;
}

const marketPin = "Mercado de Bilene, Praia do Bilene, Mozambique";
const townPin = "Rua Marginal, Praia do Bilene, Mozambique";
const lagoonPin = "Uembje Lagoon, Praia do Bilene, Mozambique";
const nhabangaPin = "Nhabanga, Bilene, Mozambique";
const lodgePin = "Ossanzaia Bilene Lodge, Praia do Bilene, Mozambique";
const gautengStops = ["Lebombo Border Post, Komatipoort", "Macia, Mozambique"];
const durbanStops = ["Kosi Bay Border Post, South Africa", "Maputo, Mozambique", "Macia, Mozambique"];

const planningRate = 3.58;
const budgets = [
  { group: "Couple (2 adults)", people: 2, beds: "Double room or small unit", stay: 2200, meals: 1050, experiences: 850 },
  { group: "Four friends", people: 4, beds: "Shared self-catering unit", stay: 3600, meals: 2200, experiences: 1100 },
  { group: "Family of four", people: 4, beds: "Two-bedroom or family unit", stay: 4200, meals: 1650, experiences: 1100 },
];
const roadAllowance = 3800;
const wholeNumber = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
const rand = (value: number) => `R${wholeNumber.format(value)}`;
const meticais = (value: number) => `MZN ${wholeNumber.format(Math.round(value * planningRate / 10) * 10)}`;

function BudgetTable() {
  return (
    <div className="editorial-table-scroll" role="region" aria-label="Example trip budgets" tabIndex={0}>
      <table className="editorial-table">
        <caption>Three days, two nights, one private car. Figures are group estimates unless marked per person.</caption>
        <thead><tr><th scope="col">Expense</th>{budgets.map(({ group }) => <th key={group} scope="col">{group}</th>)}</tr></thead>
        <tbody>
          <tr><th scope="row">Accommodation</th>{budgets.map(({ group, stay, beds }) => <td key={group}>{rand(stay)}<small>{beds}</small></td>)}</tr>
          <tr><th scope="row">Meals and groceries</th>{budgets.map(({ group, meals }) => <td key={group}>{rand(meals)}</td>)}</tr>
          <tr><th scope="row">Activities</th>{budgets.map(({ group, experiences }) => <td key={group}>{rand(experiences)}</td>)}</tr>
          <tr><th scope="row">Road costs</th>{budgets.map(({ group }) => <td key={group}>{rand(roadAllowance)}</td>)}</tr>
          <tr><th scope="row">Group total with 10% buffer</th>{budgets.map(({ group, stay, meals, experiences }) => {
            const total = Math.round((stay + meals + experiences + roadAllowance) * 1.1);
            return <td key={group}><strong>{rand(total)}</strong><small>≈ {meticais(total)}</small></td>;
          })}</tr>
          <tr><th scope="row">Per person, equal split</th>{budgets.map(({ group, people, stay, meals, experiences }) => {
            const share = (stay + meals + experiences + roadAllowance) * 1.1 / people;
            return <td key={group}>{rand(share)}<small>≈ {meticais(share)}</small></td>;
          })}</tr>
        </tbody>
      </table>
    </div>
  );
}

export const bileneGuideContent = {
  "from-south-africa": [
    { id: "routes", title: "Choose your route before you book your first night", body: <>
      <p>These are planning windows for a self-drive trip in daylight, allowing for short stops and a manageable border queue. Holiday congestion can add several hours. Work backwards from sunset and book a stopover if you cannot reach Bilene in daylight.</p>
      <div className="editorial-table-scroll" role="region" aria-label="Driving route comparison" tabIndex={0}><table className="editorial-table">
        <caption>Approximate one-way times. Start and end addresses, stops and border queues will change the total.</caption>
        <thead><tr><th scope="col">Departing from</th><th scope="col">Route</th><th scope="col">Allow</th></tr></thead>
        <tbody>
          <tr><th scope="row">Johannesburg</th><td>Join the N4 toward Mbombela and Komatipoort. Cross at Lebombo / Ressano Garcia, then take the EN4 toward Maputo and the EN1 north to Macia. <RoadMap origin="Johannesburg, South Africa" stops={gautengStops}>Johannesburg driving map</RoadMap></td><td>9–11 hours</td></tr>
          <tr><th scope="row">Pretoria</th><td>Take the N4 east from Tshwane. The remainder follows the same Lebombo, EN4 and Macia corridor. <RoadMap origin="Pretoria, South Africa" stops={gautengStops}>Pretoria driving map</RoadMap></td><td>9–11 hours</td></tr>
          <tr><th scope="row">Mbombela (Nelspruit), Mpumalanga</th><td>Take the N4 east via Malalane to Komatipoort. Cross at Lebombo / Ressano Garcia, then follow the EN4 and EN1 to Macia. <RoadMap origin="Mbombela, Mpumalanga, South Africa" stops={gautengStops}>Mbombela driving map</RoadMap></td><td>6–8 hours</td></tr>
          <tr><th scope="row">Durban</th><td>Take the N2 north, then the R22 toward Manguzi and Kosi Bay. Cross at Kosi Bay / Ponta do Ouro, follow the main paved road via Catembe toward Maputo, then the EN1 to Macia. <RoadMap origin="Durban, South Africa" stops={durbanStops}>Durban driving map</RoadMap></td><td>10–12 hours</td></tr>
        </tbody>
      </table></div>
      <p><strong>Starting in Mpumalanga:</strong> The Mbombela route is about 320 km to the Bilene waterfront. If you are already in Komatipoort, start your route there and top up before the border. Check the Lebombo queue and allow extra time on holiday weekends. <a href={sources.mbombelaEstimate}>Mbombela distance reference</a> · <RoadMap origin="Komatipoort, Mpumalanga, South Africa" stops={gautengStops}>Komatipoort driving map</RoadMap></p>
      <p>At <Place query="Macia, Gaza, Mozambique">Macia</Place>, take the signed turn to Praia do Bilene. The final paved leg into town is about 32 km. A regular car can reach town on the main roads. Check the last turn to your accommodation separately, especially for properties off the main road. <a href={sources.driving}>Bilene approach directions</a> · <a href={sources.kosi}>Kosi Bay approach details</a></p>
    </> },
    { id: "borders", title: "Lebombo, Kosi Bay or via Eswatini?", body: <>
      <p><strong>Lebombo / Ressano Garcia</strong> is the direct N4 corridor from Gauteng. Check holiday passenger-lane arrangements and current hours with the authorities. Use <a href={sources.roadUpdates}>TRAC road updates</a> for N4 traffic, roadworks and delays.</p>
      <p><strong>Kosi Bay / Ponta do Ouro</strong> is a direct option from northern KwaZulu-Natal. Maputo National Park lists usual hours of 08:00–17:00. Confirm on your travel day and allow margin before closing. Stay on the paved corridor toward Catembe unless you are deliberately visiting a signed destination with confirmed access.</p>
      <p><strong>Via Eswatini</strong> is an alternative if you are already heading through the country or have verified delays on your first choice. Check both border pairs, including Golela / Lavumisa and Lomahasha / Namaacha, plus transit permissions and insurance for both countries. Confirm opening hours before committing to a diversion.</p>
    </> },
    { id: "documents", title: "Border document checklist", body: <>
      <ul>
        <li><strong>Each traveller:</strong> a valid passport, booking confirmation or address, and any documents required for their passport and trip purpose. Mozambique lists ordinary South African passports as visa-exempt for tourism up to 30 days. Verify validity and entry conditions before departure. <a href={sources.immigration}>Mozambique immigration portal</a></li>
        <li><strong>Children under 18:</strong> check the current requirements for the specific family situation. Carry the required birth certificate or equivalent and, where applicable, parental consent or court documents. <a href={sources.bma}>South African Border Management Authority guidance</a></li>
        <li><strong>Vehicle:</strong> valid licence, vehicle registration and copies, and written cross-border permission from the owner, finance company or rental company as applicable. Check trailer documentation separately. <a href={sources.vehicle}>AA South Africa checklist</a></li>
        <li><strong>At the border:</strong> have Mozambique third-party cover and complete temporary import clearance for the vehicle or trailer as required. Keep the insurance certificate and customs paperwork for the return crossing. Confirm in writing how your own policy covers damage and recovery across the border. <a href={sources.insurance}>Mozambique third-party insurance information</a></li>
      </ul>
    </> },
    { id: "tolls-fuel", title: "Work out tolls and fuel before you leave", body: <>
      <p>For a Class 1 vehicle passing all four South African N4 mainline plazas, TRAC’s table adds up to <strong>R356 each way</strong>. Moamba and Maputo together add <strong>MZN 270 each way</strong> if your route crosses both. These figures use the tariff table effective 1 March 2026, checked 29 December 2026. Allow separately for other toll roads, including those on the route from Durban. Carry metical notes for Mozambique tolls and check your vehicle class. <a href={sources.tolls}>TRAC tariff and payment table</a></p>
      <p>Top up before crossing, for example at Komatipoort on the Gauteng route or Manguzi on the Durban route. Plan another stop on the Maputo–Macia corridor if your range requires it. Keep enough fuel for a queue or detour. A 1,450 km round trip at 8 L/100 km uses about 116 L. Multiply by the price you actually expect to pay. <a href={sources.fuel}>South Africa’s current fuel prices</a> · <GuideLink slug="trip-budget">See complete trip budgets</GuideLink></p>
    </> },
    { id: "daylight", title: "Make daylight arrival part of the plan", body: <>
      <p>Download offline maps, share your accommodation pin with the group and confirm the latest check-in time and the last stretch of road. If a queue uses up your daylight buffer, choose a staffed stopover on your route and tell your host. Avoid night driving and unsigned shortcuts through sand tracks. Keep water, a phone charger and the insurer’s roadside number handy. <a href={sources.safety}>Mozambique road and safety guidance</a></p>
      <p>For card payments, mobile data, sockets and what to carry on the road, use the <GuideLink slug="practical-guide">Bilene practical checklist</GuideLink>.</p>
    </> },
  ],
  "things-to-do": [
    { id: "market-town", title: "Start with Bilene Market and Rua Marginal", body: <>
      <p><Place query={marketPin}>Find Bilene Market on the map</Place> near the town’s waterfront junction. Give yourself an hour for a look around the craft and food stalls. Fresh fish, bread and crafts are all reported at the market. Stock varies. Bring small metical notes, agree the price before buying and ask before taking photographs of people.</p>
      <p>Continue toward <Place query={townPin}>Rua Marginal</Place> to get oriented along the waterfront. Pick a lunch spot with a menu you can read and a comfortable way back to your stay. Ask what fish is available, whether the price is for a dish or by weight, and whether the kitchen can handle any allergies. <a href={sources.market}>Local market and dining reference</a></p>
    </> },
    { id: "lagoon", title: "Get onto Uembje Lagoon with a local skipper", body: <>
      <p>A short boat ride shows you the lagoon from the water. <Place query={lodgePin}>Ossanzaia Bilene Lodge</Place> is one named lead for lagoon and lagoon-mouth trips. Ask if it takes outside guests on your dates and request the exact launch pin. Confirm a total price or per-person price, passenger limit, fitted life jackets, route, expected duration and weather policy. <a href={sources.activities}>Operator activities and published rates</a></p>
      <p>If the weather is calm and the operator recommends it, enquire about kayaking on <Place query={lagoonPin}>Uembje Lagoon</Place>. If the wind picks up or visibility changes, swap the paddle for time in town.</p>
    </> },
    { id: "mouth-dunes", title: "See the lagoon mouth, dunes and Turtle Cliff", body: <>
      <p>Ask a skipper about landing near the lagoon mouth and whether walking access to <Place query="Turtle Cliff, Praia do Bilene, Mozambique">Turtle Cliff</Place> is suitable that day. The local attraction guide describes a roughly 1.5 km walk from the mouth. Confirm the landing, return pickup, terrain and tide with the skipper. A map pin is useful for orientation and cannot tell you where to land safely.</p>
      <p>Stay on agreed paths near the dunes and give wildlife space. Keep the ocean side and mouth as sightseeing stops unless local conditions and safe access are confirmed. A calm-looking lagoon does not tell you what the currents are doing at the inlet. <a href={sources.market}>Local Turtle Cliff reference</a></p>
    </> },
    { id: "nhabanga", title: "Make time for Nhabanga", body: <>
      <p><Place query={nhabangaPin}>Open the Nhabanga village map</Place>. It makes a separate half-day on the other side of a town-centre trip. Check the exact road surface with your destination, especially after rain. If you are in a standard car and the access road is sandy, ask about a boat pickup or stay on the town side.</p>
      <p>The Coconut Bar &amp; Restaurant is one named possibility near Nhabanga. Confirm opening hours, non-guest access and your return transport before you go. In town, ask for grilled fish or prawns when available, or buy bread and groceries for a self-catering lunch. <a href={sources.nhabanga}>Nhabanga village and dining reference</a></p>
    </> },
    { id: "day-plans", title: "Two days you can put together yourself", body: <>
      <ul>
        <li><strong>Market and waterfront:</strong> visit the market in the morning, have lunch in town, then take a slow walk along the waterfront. Keep it as your windy-day plan.</li>
        <li><strong>Lagoon and dunes:</strong> start with a pre-booked boat, choose the mouth or a shorter lagoon loop with your skipper, and return to town for a meal. Use Nhabanga as an alternative half-day if access and transport are confirmed.</li>
      </ul>
      <p>If you have two nights, use the <GuideLink slug="three-day-itinerary">three-day plan</GuideLink> to decide what fits around your arrival and return drive.</p>
    </> },
  ],
  "trip-budget": [
    { id: "examples", title: "Three example budgets in ZAR and MZN", body: <>
      <p>Planning snapshot checked <strong>29 December 2026</strong>. Models assume a regular weekend, three days, two nights, one car from Gauteng and mostly self-catering with some meals out. Figures are sample allocations, with no availability or price guarantee. Flights, car hire, a stopover and personal travel insurance are extra.</p>
      <BudgetTable />
      <p>Metical equivalents use <strong>R1 ≈ MZN 3.58</strong>, the Banco de Moçambique reference midpoint on 29 December 2026, rounded to the nearest MZN 10. Your card, cash exchange and transfer can give different rates or add fees. <a href={sources.currency}>Dated exchange reference</a></p>
    </> },
    { id: "price-references", title: "Use real price references to replace the allowances", body: <>
      <ul>
        <li><strong>Stays:</strong> João’s Place had a published starting nightly figure around R950. Nhabanga Paradise listed selected chalets from roughly R1,500 to R3,500 per night. These are starting prices. Request your dates and ask about minimum stays, extra beds, cleaning, deposit and taxes. <a href={sources.coupleRoom}>João’s Place listing</a> · <a href={sources.rooms}>Nhabanga prices and capacity</a></li>
        <li><strong>Boat:</strong> Ossanzaia displayed MZN 2,500 for its lagoon-mouth outing and MZN 3,000 for a one-hour lagoon loop. Its published rate is for the boat, with a five-passenger limit. Ask if quotes, guest access and capacity still apply. <a href={sources.activities}>Operator rate card</a></li>
        <li><strong>Road:</strong> the R3,800 allowance combines fuel, corridor tolls and an allowance for insurance or small extras. At 1,450 km, 8 L/100 km and an illustrative R21/L, fuel alone is R2,436. Replace R21/L with a rate for your trip and get a separate insurance quote. <a href={sources.fuel}>Fuel price reference</a> · <a href={sources.tolls}>N4 toll tariffs</a></li>
      </ul>
    </> },
    { id: "stretch-budget", title: "Where the total is most likely to change", body: <>
      <p>A couple pays the same road bill as a car of four and often the same whole-boat rate. Friends typically save most by agreeing on one self-catering unit and sharing groceries before booking extras. For families, compare the whole-unit price, bed setup and any minimum-stay requirement. Skip a premium activity if any of those costs rise.</p>
      <p>Start with the essentials in your group chat: total room cost, total road cost, shared food allowance and one optional activity. Confirm each deposit currency and cancellation rule. Keep emergency cash separate from spending cash. Peak-season and cross-border delays can add a night or extra meals.</p>
      <p>Use the <GuideLink slug="from-south-africa">driving guide</GuideLink> to replace the Gauteng road assumption. <Place query={marketPin}>Save the market pin</Place> for self-catering supplies. <Place query={lodgePin}>Save the published boat-rate reference location</Place> and confirm your actual launch point with the skipper.</p>
    </> },
    { id: "update", title: "When to refresh this budget", body: <>
      <p>Refresh the exchange rate and fuel and toll prices the week you price the trip. Confirm accommodation and activity quotes before paying. Recheck this page’s review date before sharing it as a budget reference, especially for Easter, December and South African school holidays.</p>
    </> },
  ],
  "three-day-itinerary": [
    { id: "day-one", title: "Day 1 · Arrive and get to know the town", body: <>
      <p>Leave the cross-border drive as the day’s main commitment. If you arrive with daylight to spare, check in, buy breakfast supplies around <Place query={marketPin}>Bilene Market</Place> and walk toward <Place query={townPin}>Rua Marginal</Place>. Choose dinner nearby or cook at your stay. A late arrival is a reason to move the market to the next morning.</p>
      <p><strong>With friends:</strong> settle the shared budget and decide who will confirm tomorrow’s meeting point. <strong>As a couple:</strong> leave an hour free for sunset and an unhurried dinner close to your base.</p>
      <p>If you’re driving from Gauteng or Durban, use the <GuideLink slug="from-south-africa">route and border guide</GuideLink> to decide whether to add a stopover.</p>
    </> },
    { id: "day-two", title: "Day 2 · One lagoon plan and time to spare", body: <>
      <p>Start early enough for a skipper to choose the best departure window. Use <Place query={lodgePin}>Ossanzaia</Place> as one possible enquiry point. Confirm your actual launch pin, capacity and life jackets before paying. Pick a short <Place query={lagoonPin}>Uembje Lagoon</Place> loop or ask about the mouth and dunes if conditions and access are suitable.</p>
      <p>Bring water and a dry bag. Leave the afternoon open for lunch, a rest or time back in town. If the boat is cancelled, explore the market and waterfront and make lunch your main outing. The <GuideLink slug="things-to-do">activities guide</GuideLink> has specific stops and a wind-day alternative.</p>
      <p><strong>With friends:</strong> agree on the boat split in advance and check the maximum capacity. <strong>As a couple:</strong> choose a flexible dinner plan so you can adapt to the day.</p>
    </> },
    { id: "day-three", title: "Day 3 · A short morning, then the return drive", body: <>
      <p>Build the morning around daylight and the border. Have breakfast, check out and make one nearby stop if timing allows. If you have a separate journey home the next day, <Place query={nhabangaPin}>Nhabanga</Place> can work as a half-day after checking access. Save it for another trip if it would push the return into darkness.</p>
      <p>Keep customs papers accessible, pack water for the queue and check your fuel range before leaving town. If comparing two nights with an extra night makes sense, use the <GuideLink slug="trip-budget">group budget</GuideLink> to price both.</p>
    </> },
    { id: "book-or-do-yourself", title: "What to arrange in advance", body: <>
      <p>Book the bed setup you need, save the property pin and ask about late arrival. Make one flexible boat reservation and agree on a weather fallback. Keep the market, town walk and most meals flexible. No package booking is needed to follow this itinerary.</p>
      <p>If a boat, dinner or pickup is the one detail you’d like help with, <a href="https://wa.me/258829680120?text=Hello%20Leolindo%2C%20I%20read%20your%20three-day%20Bilene%20guide%20and%20would%20like%20help%20with%20one%20part%20of%20the%20trip.">ask the local Leolindo team on WhatsApp</a>.</p>
    </> },
  ],
  "practical-guide": [
    { id: "money", title: "Meticais, cards and cash", body: <>
      <p>Plan to pay in meticais (MZN). Ask for the currency of the quote, whether the card machine is working, and whether a transfer or deposit is required. Carry a modest amount of cash in small notes for the market, independent operators and unexpected payment outages. Use an ATM in a bank or another staffed location in daylight if available. Do not assume rand or a South African card will be accepted everywhere.</p>
      <p>Save <Place query="banks ATM Praia do Bilene Gaza Mozambique">bank and ATM options around Bilene</Place> before leaving. A map listing cannot confirm that a machine has cash. <a href={sources.safety}>Money and ATM safety guidance</a> · <GuideLink slug="trip-budget">Sample budgets in rand and meticais</GuideLink></p>
    </> },
    { id: "phone-power", title: "Mobile data, sockets and backup power", body: <>
      <p>Check Mozambique roaming prices before you cross. For a local SIM, use an official operator outlet and bring your passport. Ask which network works at your exact stay or launch point. Share offline copies of maps, bookings and pickup pins with a second person. Save local numbers using Mozambique’s +258 country code. <a href={sources.sim}>Vodacom Mozambique SIM registration</a></p>
      <p>Mozambique commonly uses 220 V, 50 Hz and types C, F or M, but sockets vary. Ask your accommodation which type it has, plus whether Wi-Fi, water and refrigeration stay on during an outage. Pack the appropriate adapter, a torch and a charged power bank. <a href={sources.plugs}>Mozambique outlet and voltage reference</a></p>
    </> },
    { id: "language", title: "A little Portuguese helps", body: <>
      <p>Portuguese is useful for directions, shopping and asking what’s included. Ask if English is available, particularly for activity instructions. Save a few phrases offline.</p>
      <ul>
        <li><span lang="pt">Bom dia.</span> Good morning.</li>
        <li><span lang="pt">Quanto custa em meticais?</span> How much is it in meticais?</li>
        <li><span lang="pt">Aceita cartão?</span> Do you take cards?</li>
        <li><span lang="pt">Pode enviar a localização pelo WhatsApp?</span> Can you send the location on WhatsApp?</li>
        <li><span lang="pt">Onde é o ponto de encontro?</span> Where is the meeting point?</li>
      </ul>
    </> },
    { id: "driving-and-water", title: "Check the last kilometre and the day’s water conditions", body: <>
      <p>The main road from <Place query="Macia, Gaza, Mozambique">Macia</Place> reaches Bilene town, but routes around the lagoon can change surface quickly. Send your vehicle type to your host and confirm the last turn, road surface and parking. Download the full route and avoid isolated roads after dark. Use the <GuideLink slug="from-south-africa">driving guide</GuideLink> for the border checklist.</p>
      <p>Ask locally where swimming is suitable that day, especially with children. Stay away from active launch lanes and the lagoon mouth when there are currents or you cannot confirm conditions. Choose a skipper who demonstrates safety procedures and supplies fitted life jackets. If wind, storms or visibility are a concern, postpone the session. Save a <Place query="health centre, Praia do Bilene, Gaza, Mozambique">health facility map search</Place>, then confirm the closest open service with your host.</p>
    </> },
    { id: "packing", title: "Pack for the drive, the town and the water", body: <>
      <ul>
        <li><strong>Road:</strong> passports and vehicle papers, printed copies, spare tyre and tools, water, snacks, a first-aid kit and offline route pins.</li>
        <li><strong>Town and stay:</strong> small metical notes, backup card, confirmed accommodation details, necessary medication, a power bank and plug adapter. Request drinking-water guidance and kitchen inventory before packing supplies.</li>
        <li><strong>Lagoon:</strong> sun protection, insect repellent, hat, shoes for uneven or wet ground and a dry bag. Confirm operator-supplied safety equipment separately.</li>
      </ul>
      <p>Before leaving home, save the pin for your first night, the agreed activity meeting point and the border you intend to use. Share all three with your travelling group.</p>
    </> },
  ],
} satisfies Record<BileneGuideSlug, GuideSection[]>;
